import { dagwaardeIndicatie } from "@/lib/waardemodel";
import { WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";
import { aantalInRegister } from "@/lib/rdw-import";
import { z } from "zod";
import { db } from "@/lib/db";
import { aanmelden } from "@/lib/nieuwsbrief";
import { mailBevestiging, mailDagwaarde, stuurMail } from "@/lib/mail";
import { maakDossier } from "@/lib/opslag";
import { haalTellerstand, zoekKenteken } from "@/lib/rdw";
import { maakRapportLinks } from "@/lib/rapportlinks";

const Aanvraag = z.object({
  product: z.enum(["gratis", "basis", "uitgebreid", "fysiek"]),
  email: z.email(),
  nieuwsbrief: z.boolean(),
  frequentie: z.enum(["week", "maand"]).optional(),
  kilometerstand: z.number().int().min(0).max(2_000_000),
  vehicle: z.object({
    kenteken: z.string().max(10),
    merk: z.string().max(60),
    model: z.string().max(80),
    bouwjaar: z.number().int().min(1885).max(2100).optional(),
    brandstof: z.string().max(40).optional(),
    bron: z.enum(["rdw", "handmatig"]),
  }),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Aanvraag.safeParse(body);
  if (!parsed.success) {
    return Response.json({ status: "ongeldig", melding: "Controleer uw e-mailadres en kilometerstand." }, { status: 400 });
  }

  const d = parsed.data;
  const client = db();
  if (client) {
    const { error } = await client.from("aanvragen").insert({
      product: d.product, email: d.email, nieuwsbrief: d.nieuwsbrief, kilometerstand: d.kilometerstand,
      kenteken: d.vehicle.kenteken, merk: d.vehicle.merk, model: d.vehicle.model, bouwjaar: d.vehicle.bouwjaar, bron: d.vehicle.bron,
    });
    if (d.nieuwsbrief) await aanmelden(client, d.email, `aanvraag_${d.product}`, d.frequentie);
    if (error) {
      console.error("[aanvraag] opslaan mislukt", error.message);
      return Response.json({ status: "fout" }, { status: 500 });
    }
  } else {
    console.info("[aanvraag] geen database", JSON.stringify({ ...d, email: "[afgeschermd]" }));
  }

  const v = { kenteken: d.vehicle.kenteken, merk: d.vehicle.merk, model: d.vehicle.model, bouwjaar: d.vehicle.bouwjaar };

  // Online en uitgebreid rapport: een dossier met vragenlijst en foto's.
  let dossierPad: string | undefined;
  if (d.product === "basis" || d.product === "uitgebreid") {
    try {
      const dossier = await maakDossier({
        product: d.product,
        email: d.email,
        kilometerstand: d.kilometerstand,
        voertuig: { kenteken: d.vehicle.kenteken || undefined, merk: d.vehicle.merk, model: d.vehicle.model, bouwjaar: d.vehicle.bouwjaar, bron: d.vehicle.bron },
      });
      dossierPad = `/dossier/${dossier.token}`;
    } catch {
      return Response.json({ status: "fout" }, { status: 500 });
    }
  }
  const basis = new URL(req.url).origin.includes("localhost") ? new URL(req.url).origin : "https://autowaarderapport.nl";
  const inRegister = d.product === "gratis" ? await aantalInRegister(v.merk, v.model, v.bouwjaar).catch(() => null) : null;
  let m;
  if (d.product === "gratis") {
    // Nieuwprijs en brandstof halen we zelf bij de RDW op, zodat we niet op de browser hoeven te vertrouwen.
    const rdw = d.vehicle.kenteken && d.vehicle.bron === "rdw" ? await zoekKenteken(d.vehicle.kenteken).catch(() => null) : null;
    const rv = rdw?.status === "gevonden" ? rdw.vehicle : null;
    const kort = { ...v, kenteken: rv?.kentekenWeergave ?? v.kenteken, catalogusprijs: rv?.catalogusprijs };
    const indicatie = await dagwaardeIndicatie(
      { kenteken: d.vehicle.kenteken, merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, brandstof: rv?.brandstof ?? d.vehicle.brandstof, km: d.kilometerstand },
      "gratis_rapport",
    ).catch(() => null);
    const teller = d.vehicle.kenteken && d.vehicle.bron === "rdw" ? await haalTellerstand(d.vehicle.kenteken) : null;
    const tokens = await maakRapportLinks({
      email: d.email,
      kenteken: rv?.kentekenWeergave ?? (d.vehicle.kenteken || undefined),
      kilometerstand: d.kilometerstand,
      voertuig: { merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, brandstof: rv?.brandstof ?? d.vehicle.brandstof, bron: d.vehicle.bron },
      indicatie: WAARDEMODEL_ACTIEF && indicatie ? { laag: indicatie.laag, hoog: indicatie.hoog, datum: indicatie.datum } : null,
    }).catch(() => null);
    const links = tokens ? { pdf: `${basis}/rapport/${tokens.pdf}`, bestellen: `${basis}/bestellen/${tokens.bestellen}` } : null;
    m = mailDagwaarde(kort, d.kilometerstand, inRegister, indicatie, teller, links);
  } else {
    m = mailBevestiging(d.product, v, dossierPad ? basis + dossierPad : undefined);
  }
  const mail = await stuurMail(d.email, m.onderwerp, m.html, m.tekst);
  if (!mail.verstuurd) console.warn("[aanvraag] mail niet verstuurd:", mail.reden);

  return Response.json({ status: "ontvangen", dossier: dossierPad });
}

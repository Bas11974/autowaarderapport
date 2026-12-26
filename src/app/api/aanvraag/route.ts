import { herkomstUit } from "@/lib/herkomst";
import { bewaarHerkomst } from "@/lib/herkomst-opslag";
import { basisprijsOpLocatie } from "@/lib/tarieven";
import { bepaalDoelgroep } from "@/lib/doelgroep";
import { dagwaardeIndicatie } from "@/lib/waardemodel";
import { WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";
import { aantalInRegister } from "@/lib/rdw-import";
import { z } from "zod";
import { db } from "@/lib/db";
import { aanmelden } from "@/lib/nieuwsbrief";
import { mailDagwaarde, stuurMail } from "@/lib/mail";
import { mailFysiekAanvraag, mailRapportVragenlijst } from "@/lib/klantmails";
import { maakDossier } from "@/lib/opslag";
import { haalTellerstand, zoekKenteken } from "@/lib/rdw";
import { maakRapportLinks } from "@/lib/rapportlinks";
import { maakAfspraak } from "@/lib/afspraken";
import { MIJL } from "@/lib/tellerstand";
import { binnenLimiet, bezoekerIp } from "@/lib/limiet";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

const Aanvraag = z.object({
  product: z.enum(["gratis", "basis", "uitgebreid", "fysiek"]),
  email: z.email(),
  nieuwsbrief: z.boolean(),
  frequentie: z.enum(["week", "maand"]).optional(),
  // Niet bij een taxatie op locatie: daar vragen we naam, telefoon en woonplaats.
  kilometerstand: z.number().int().min(0).max(2_000_000).optional(),
  // De klant kan de tellerstand in mijlen opgeven; intern rekenen we altijd met kilometers.
  eenheid: z.enum(["km", "mijl"]).default("km"),
  naam: z.string().trim().min(2).max(100).optional(),
  telefoon: z.string().trim().regex(/^[+0-9 ()-]{8,20}$/).optional(),
  woonplaats: z.string().trim().min(2).max(80).optional(),
  herkomst: z.unknown().optional(),
  vehicle: z.object({
    kenteken: z.string().max(10),
    merk: z.string().max(60),
    model: z.string().max(80),
    bouwjaar: z.number().int().min(1885).max(2100).optional(),
    brandstof: z.string().max(40).optional(),
    bron: z.enum(["rdw", "handmatig"]),
  }),
}).refine((d) => (d.product === "fysiek" ? !!(d.naam && d.telefoon && d.woonplaats) : d.kilometerstand !== undefined));

export async function POST(req: Request) {
  if (!binnenLimiet(`aanvraag:${await bezoekerIp(req)}`, 10, 600)) return Response.json({ status: "fout", melding: "Te veel aanvragen achter elkaar. Probeer het over een paar minuten opnieuw." }, { status: 429 });
  const body = await req.json().catch(() => null);
  const parsed = Aanvraag.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { status: "ongeldig", melding: (body as { product?: string } | null)?.product === "fysiek" ? "Controleer uw naam, telefoonnummer, woonplaats en e-mailadres." : "Controleer uw e-mailadres en kilometerstand." },
      { status: 400 },
    );
  }

  const d = parsed.data;
  // Een pagina die nog openstond van vóór het verbergen mag geen nieuwe aanvraag starten.
  if (d.product === "uitgebreid" && !UITGEBREID_TE_KOOP) return Response.json({ status: "niet_beschikbaar" }, { status: 400 });
  const km = d.kilometerstand === undefined ? undefined : d.eenheid === "mijl" ? Math.round(d.kilometerstand * MIJL) : d.kilometerstand;
  const client = db();
  const herkomst = herkomstUit(d.herkomst);
  if (client) {
    const { data: rij, error } = await client.from("aanvragen").insert({
      product: d.product, email: d.email, nieuwsbrief: d.nieuwsbrief, kilometerstand: km,
      kenteken: d.vehicle.kenteken, merk: d.vehicle.merk, model: d.vehicle.model, bouwjaar: d.vehicle.bouwjaar, bron: d.vehicle.bron,
    }).select("id").maybeSingle();
    if (rij?.id) await bewaarHerkomst("aanvragen", rij.id, herkomst);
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
        kilometerstand: km,
        opgave: d.kilometerstand !== undefined ? { waarde: d.kilometerstand, eenheid: d.eenheid } : undefined,
        voertuig: { kenteken: d.vehicle.kenteken || undefined, merk: d.vehicle.merk, model: d.vehicle.model, bouwjaar: d.vehicle.bouwjaar, bron: d.vehicle.bron },
      });
      dossierPad = `/dossier/${dossier.token}`;
      await bewaarHerkomst("dossiers", dossier.id, herkomst);
    } catch {
      return Response.json({ status: "fout" }, { status: 500 });
    }
  }
  const basis = new URL(req.url).origin.includes("localhost") ? new URL(req.url).origin : "https://autowaarderapport.nl";
  // Taxatie op locatie: een afspraak waarvoor de klant via een persoonlijke link een datum kiest.
  let afspraakPad: string | undefined;
  if (d.product === "fysiek") {
    // De prijs voor de planner bepalen we zelf uit de RDW-gegevens, niet uit de browser.
    const rdwF = d.vehicle.kenteken && d.vehicle.bron === "rdw" ? await zoekKenteken(d.vehicle.kenteken).catch(() => null) : null;
    const basisprijs = rdwF?.status === "gevonden" ? basisprijsOpLocatie(rdwF.vehicle, bepaalDoelgroep(rdwF.vehicle)) : null;
    try {
      const afspraak = await maakAfspraak({
        naam: d.naam!,
        email: d.email,
        telefoon: d.telefoon!,
        woonplaats: d.woonplaats!,
        voertuig: { kenteken: d.vehicle.kenteken || undefined, merk: d.vehicle.merk, model: d.vehicle.model, bouwjaar: d.vehicle.bouwjaar, bron: d.vehicle.bron, basisprijs },
      });
      afspraakPad = `/afspraak/${afspraak.token}`;
      await bewaarHerkomst("afspraken", afspraak.id, herkomst);
    } catch {
      return Response.json({ status: "fout" }, { status: 500 });
    }
  }
  const inRegister = d.product === "gratis" ? await aantalInRegister(v.merk, v.model, v.bouwjaar).catch(() => null) : null;
  let m;
  if (d.product === "gratis") {
    // Nieuwprijs en brandstof halen we zelf bij de RDW op, zodat we niet op de browser hoeven te vertrouwen.
    const rdw = d.vehicle.kenteken && d.vehicle.bron === "rdw" ? await zoekKenteken(d.vehicle.kenteken).catch(() => null) : null;
    const rv = rdw?.status === "gevonden" ? rdw.vehicle : null;
    const kort = { ...v, kenteken: rv?.kentekenWeergave ?? v.kenteken, catalogusprijs: rv?.catalogusprijs, brandstof: rv?.brandstof ?? d.vehicle.brandstof };
    const indicatie = await dagwaardeIndicatie(
      { kenteken: d.vehicle.kenteken, merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, brandstof: rv?.brandstof ?? d.vehicle.brandstof, km: km ?? 0 },
      "gratis_rapport",
    ).catch(() => null);
    const teller = d.vehicle.kenteken && d.vehicle.bron === "rdw" ? await haalTellerstand(d.vehicle.kenteken) : null;
    const tokens = await maakRapportLinks({
      email: d.email,
      kenteken: rv?.kentekenWeergave ?? (d.vehicle.kenteken || undefined),
      kilometerstand: km ?? 0,
      voertuig: { merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, brandstof: rv?.brandstof ?? d.vehicle.brandstof, bron: d.vehicle.bron },
      indicatie: WAARDEMODEL_ACTIEF && indicatie ? { laag: indicatie.laag, hoog: indicatie.hoog, datum: indicatie.datum } : null,
    }).catch(() => null);
    const links = tokens ? { pdf: `${basis}/rapport/${tokens.pdf}`, bestellen: `${basis}/bestellen/${tokens.bestellen}` } : null;
    m = mailDagwaarde(kort, km ?? 0, inRegister, indicatie, teller, links);
  } else {
    m =
      d.product === "fysiek" && afspraakPad
        ? await mailFysiekAanvraag(d.naam!, v, basis + afspraakPad)
        : await mailRapportVragenlijst(d.product === "uitgebreid" ? "uitgebreid" : "basis", v, basis + (dossierPad ?? ""));
  }
  const mail = await stuurMail(d.email, m.onderwerp, m.html, m.tekst);
  if (!mail.verstuurd) console.warn("[aanvraag] mail niet verstuurd:", mail.reden);

  return Response.json({ status: "ontvangen", dossier: dossierPad, afspraak: afspraakPad });
}

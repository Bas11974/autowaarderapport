import { db } from "@/lib/db";
import { mailDagwaarde, stuurMail } from "@/lib/mail";
import { dagwaardeIndicatie } from "@/lib/waardemodel";
import { zoekKenteken } from "@/lib/rdw";
import { maakRapportLinks } from "@/lib/rapportlinks";
import { WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";

/**
 * Vercel Cron, elke 15 minuten: verwerkt aanvragen die tijdens een RDW-storing binnenkwamen.
 * Stopt meteen bij de eerste RDW-fout, zodat we de RDW niet belasten zolang hij plat ligt.
 */
export async function GET(req: Request) {
  // Faalt dicht: zonder CRON_SECRET of met een verkeerde sleutel geen toegang.
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Niet toegestaan", { status: 401 });
  }
  const client = db();
  if (!client) return Response.json({ status: "geen database" });
  if (!process.env.RESEND_API_KEY) return Response.json({ status: "geen mailsleutel, overgeslagen" });

  const { data: rijen, error } = await client
    .from("wachtrij_rdw")
    .select("id, kenteken, email, kilometerstand, pogingen")
    .eq("status", "wacht_op_rdw")
    .order("aangemaakt_op")
    .limit(25);
  if (error) return Response.json({ status: "fout", melding: error.message }, { status: 500 });

  let verwerkt = 0;
  for (const r of rijen ?? []) {
    const res = await zoekKenteken(r.kenteken);
    const nu = new Date().toISOString();
    if (res.status === "fout") {
      await client.from("wachtrij_rdw").update({ pogingen: r.pogingen + 1, laatste_poging: nu }).eq("id", r.id);
      return Response.json({ status: "rdw nog onbereikbaar", verwerkt });
    }
    if (res.status === "niet_gevonden") {
      await client.from("wachtrij_rdw").update({ status: "mislukt", laatste_poging: nu }).eq("id", r.id);
      continue;
    }
    const v = res.vehicle;
    const indicatie = await dagwaardeIndicatie(
      { kenteken: v.kenteken, merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, brandstof: v.brandstof, km: r.kilometerstand },
      "wachtrij_rdw",
    ).catch(() => null);
    const tokens = await maakRapportLinks({
      email: r.email,
      kenteken: v.kentekenWeergave,
      kilometerstand: r.kilometerstand,
      voertuig: { merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, brandstof: v.brandstof, bron: "rdw" },
      indicatie: WAARDEMODEL_ACTIEF && indicatie ? { laag: indicatie.laag, hoog: indicatie.hoog, datum: indicatie.datum } : null,
    }).catch(() => null);
    const basis = "https://autowaarderapport.nl";
    const m = mailDagwaarde(
      { kenteken: v.kentekenWeergave, merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, catalogusprijs: v.catalogusprijs, brandstof: v.brandstof },
      r.kilometerstand,
      null,
      indicatie,
      null,
      tokens ? { pdf: `${basis}/rapport/${tokens.pdf}`, bestellen: `${basis}/bestellen/${tokens.bestellen}` } : null,
    );
    const mail = await stuurMail(r.email, m.onderwerp, m.html, m.tekst);
    if (!mail.verstuurd) {
      await client.from("wachtrij_rdw").update({ pogingen: r.pogingen + 1, laatste_poging: nu }).eq("id", r.id);
      return Response.json({ status: "mail mislukt", reden: mail.reden, verwerkt });
    }
    await client.from("wachtrij_rdw").update({ status: "verwerkt", verwerkt_op: nu, laatste_poging: nu }).eq("id", r.id);
    verwerkt++;
  }
  return Response.json({ status: "klaar", verwerkt });
}

"use server";

import { z } from "zod";
import { boekbareDag, MAX_EXTRA, totaalPrijs } from "@/lib/afspraak-kalender";
import { mailAfspraakAangevraagd, mailAfspraakIntern } from "@/lib/klantmails";
import { meldingOntvangers } from "@/lib/gebruikers";
import { afspraakOpToken, werkAfspraakBij, type Afspraak } from "@/lib/afspraken";
import { stuurMail } from "@/lib/mail";
import { basisUrl } from "@/lib/sessie";
import { kentekenMetStreepjes, normaliseerKenteken } from "@/lib/vehicle";
import { binnenLimiet, bezoekerIp } from "@/lib/limiet";

const AdresSchema = z.object({
  straat: z.string().trim().min(3).max(120),
  postcode: z
    .string()
    .trim()
    .transform((p) => p.toUpperCase().replace(/\s/g, ""))
    .refine((p) => /^[1-9][0-9]{3}[A-Z]{2}$/.test(p))
    .transform((p) => `${p.slice(0, 4)} ${p.slice(4)}`),
  plaats: z.string().trim().min(2).max(80),
});

const Invoer = z.object({
  datum: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  dagdeel: z.enum(["ochtend", "middag"]),
  adres: AdresSchema,
  taxatieAdres: AdresSchema.nullable(),
  extra: z
    .array(z.object({ kenteken: z.string().trim().max(10).optional(), omschrijving: z.string().trim().max(80).optional() }))
    .max(MAX_EXTRA)
    .transform((l) => l.filter((x) => x.kenteken || x.omschrijving)),
  toelichting: z.string().trim().max(1500).optional(),
});

export type AfspraakInvoer = z.input<typeof Invoer>;
export type AfspraakUitkomst = { status: "ok" } | { status: "fout"; melding: string };

export async function vraagAfspraakAan(token: string, invoer: AfspraakInvoer): Promise<AfspraakUitkomst> {
  if (!binnenLimiet(`planner:${await bezoekerIp()}`, 10, 600)) return { status: "fout", melding: "Te veel pogingen achter elkaar. Probeer het over een paar minuten opnieuw." };
  const a = await afspraakOpToken(token).catch(() => null);
  if (!a) return { status: "fout", melding: "Deze link is niet (meer) geldig. Neemt u contact met ons op." };
  if (a.status !== "open") return { status: "fout", melding: "U heeft deze afspraak al aangevraagd. Wij nemen contact met u op." };

  const p = Invoer.safeParse(invoer);
  if (!p.success) {
    const veld = String(p.error.issues[0]?.path[0] ?? "");
    const melding =
      veld === "adres" || veld === "taxatieAdres"
        ? "Controleer het adres: straat met huisnummer, een geldige postcode (1234 AB) en plaats."
        : veld === "datum"
          ? "Kies een datum in de kalender."
          : veld === "dagdeel"
            ? "Kies of u de voorkeur geeft aan de ochtend of de middag."
            : "Controleer de ingevulde gegevens.";
    return { status: "fout", melding };
  }
  const d = p.data;
  // De prijs rekenen we hier opnieuw uit; wat de browser toont is alleen ter informatie.
  const dag = boekbareDag(d.datum, a.voertuig.basisprijs);
  if (!dag || dag.prijs === null) return { status: "fout", melding: "Deze datum is niet meer beschikbaar. Kies een andere dag." };
  const prijs = totaalPrijs(dag.prijs, d.extra.length);

  const wijziging: Partial<Afspraak> = {
    status: "aangevraagd",
    voorkeur_datum: d.datum,
    voorkeur_dagdeel: d.dagdeel,
    adres: d.adres,
    taxatie_adres: d.taxatieAdres,
    extra_voertuigen: d.extra.map((x) => ({
      kenteken: x.kenteken ? kentekenMetStreepjes(normaliseerKenteken(x.kenteken)) : undefined,
      omschrijving: x.omschrijving || undefined,
      prijs: prijs.perExtra,
    })),
    toelichting: d.toelichting || null,
    prijs: prijs.hoofd,
    totaal: prijs.totaal,
    aangevraagd_op: new Date().toISOString(),
  };
  try {
    await werkAfspraakBij(a.id, wijziging);
  } catch {
    return { status: "fout", melding: "Opslaan lukte niet. Probeer het over een minuut opnieuw." };
  }

  const bijgewerkt = { ...a, ...wijziging } as Afspraak;
  const klant = await mailAfspraakAangevraagd(bijgewerkt);
  const intern = await mailAfspraakIntern(bijgewerkt, `${await basisUrl()}/beheer/afspraken/${a.id}`);
  await Promise.all([
    stuurMail(a.email, klant.onderwerp, klant.html, klant.tekst),
    ...(await meldingOntvangers()).map((e) => stuurMail(e, intern.onderwerp, intern.html, intern.tekst)),
  ]).catch((e) => console.error("[afspraak] mail mislukt", e));
  return { status: "ok" };
}

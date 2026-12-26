"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { stuurMail } from "@/lib/mail";
import { mailRapportVragenlijst } from "@/lib/klantmails";
import { dossierOpId, maakDossier } from "@/lib/opslag";
import { binnenLimiet, hashToken, koppelDossier, zoekRapportLink } from "@/lib/rapportlinks";
import { basisUrl } from "@/lib/sessie";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

/** Start het uitgebreid waarderapport met de gegevens die bij de link horen. Het e-mailadres komt alleen van de server. */
export async function bestelUitgebreid(token: string): Promise<{ fout: string } | void> {
  if (!(await binnenLimiet("bestellen", 30))) return { fout: "U heeft het te vaak in korte tijd geprobeerd. Probeer het over tien minuten opnieuw." };
  const link = await zoekRapportLink(token, "bestellen");
  if (!link) return { fout: "Deze link is verlopen of niet geldig. Vraag uw gratis autorapport opnieuw aan." };

  if (link.dossier_id) {
    const bestaand = await dossierOpId(link.dossier_id).catch(() => null);
    if (bestaand && !bestaand.verwijderd_op) redirect(`/dossier/${bestaand.token}`);
  }

  if (!UITGEBREID_TE_KOOP) return { fout: "Het uitgebreid waarderapport is tijdelijk niet te bestellen. Een taxatie op locatie kan wel." };

  const v = link.voertuig;
  const c = db();
  if (c) {
    const { error } = await c.from("aanvragen").insert({
      product: "uitgebreid", email: link.email, nieuwsbrief: false, kilometerstand: link.kilometerstand ?? 0,
      kenteken: link.kenteken ?? "", merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, bron: v.bron,
    });
    if (error) console.error("[bestellen] aanvraag opslaan mislukt", error.message);
  }
  let dossierToken: string;
  try {
    const d = await maakDossier({
      product: "uitgebreid",
      email: link.email,
      kilometerstand: link.kilometerstand ?? undefined,
      voertuig: { kenteken: link.kenteken ?? undefined, merk: v.merk, model: v.model, bouwjaar: v.bouwjaar, bron: v.bron },
    });
    dossierToken = d.token;
    await koppelDossier(hashToken(token), d.id);
    const url = `${await basisUrl()}/dossier/${d.token}`;
    const m = await mailRapportVragenlijst("uitgebreid", { kenteken: link.kenteken ?? "", merk: v.merk, model: v.model, bouwjaar: v.bouwjaar }, url);
    const r = await stuurMail(link.email, m.onderwerp, m.html, m.tekst);
    if (!r.verstuurd) console.warn("[bestellen] bevestiging niet verstuurd:", r.reden);
  } catch (e) {
    console.error("[bestellen] dossier maken mislukt", e instanceof Error ? e.message : e);
    return { fout: "Er ging iets mis. Probeer het over een paar minuten opnieuw." };
  }
  redirect(`/dossier/${dossierToken}`);
}

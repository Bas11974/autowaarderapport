import { logDossier } from "@/lib/dossier-log";
import "server-only";
import { stuurMail } from "@/lib/mail";
import { mailWaarde } from "@/lib/klantmails";
import { revalidatePath } from "next/cache";
import { maakFactuur, moneybirdActief, type Betaling } from "@/lib/moneybird";
import { dossiernummer, werkDossierBij, type Dossier } from "@/lib/opslag";
import { basisUrl } from "@/lib/sessie";
import { aanhefVan, PRODUCT_NAAM } from "@/lib/vragenlijst";

/** Stuurt de klant de mail met de waarde en de link naar het ondertekende rapport. */
export async function stuurRapportNaarKlant(d: Dossier, basis: string) {
  if (!d.waarde?.ondertekend) return;
  const m = await mailWaarde({
    aanhef: aanhefVan(d.antwoorden),
    auto: `${d.voertuig.merk} ${d.voertuig.model}`,
    product: PRODUCT_NAAM[d.product].toLowerCase(),
    ...d.waarde,
    taxateur: d.waarde.ondertekend.door,
    url: `${basis}/dossier/${d.token}`,
  });
  const r = await stuurMail(d.email, m.onderwerp, m.html, m.tekst);
  await logDossier(d.id, "rapport_mail", r.verstuurd ? `Mail met het rapport verstuurd naar ${d.email}` : `Mail met het rapport NIET verstuurd naar ${d.email}: ${r.reden}`, { wie: "Systeem", link: `/api/rapport/${d.token}` });
}

/**
 * Zet de betaling op betaald en stuurt het rapport als het al is ondertekend.
 * Kwam de betaling via Mollie, dan maken we daarna de factuur in Moneybird, al op betaald.
 */
export async function verwerkBetaling(d: Dossier, handmatig = false, betaaldOp = new Date().toISOString(), wie = "Klant") {
  if (d.betaling?.status === "betaald") return;
  let betaling: Betaling = { ...(d.betaling ?? {}), status: "betaald", betaaldOp, handmatig };
  await werkDossierBij(d.id, { betaling });
  await logDossier(d.id, "betaald", handmatig ? "Betaling handmatig bevestigd" : `Betaling${betaling.bedrag ? ` van € ${betaling.bedrag}` : ""} ontvangen via ${betaling.via === "mollie" ? "iDEAL" : "Moneybird"}`, { wie });
  if (betaling.via === "mollie" && !betaling.factuurId && moneybirdActief()) {
    try {
      const f = await maakFactuur(d, dossiernummer(d), { betaaldOp, bedrag: betaling.bedrag });
      await logDossier(d.id, "factuur", `Factuur ${f.factuurNummer ?? ""} aangemaakt${f.gemaild ? ` en via Moneybird gemaild naar ${d.email}` : ", maar niet gemaild"}`, { wie: "Systeem" });
      betaling = { ...betaling, gemaild: f.gemaild, factuurId: f.factuurId, factuurNummer: f.factuurNummer, url: f.url };
      await werkDossierBij(d.id, { betaling });
    } catch (e) {
      console.error("[moneybird] factuur na Mollie-betaling mislukt", d.id, e instanceof Error ? e.message : e);
    }
  }
  // Tijdens het tonen van een pagina mag dit niet; dan is de pagina toch al vers.
  try {
    revalidatePath(`/dossier/${d.token}`);
    revalidatePath(`/beheer/dossiers/${d.id}`);
  } catch {}
  if (d.status === "goedgekeurd") await stuurRapportNaarKlant(d, await basisUrl());
}

import { stuurReviewVerzoeken } from "@/lib/reviewverzoek";
import { nederlandseTijd, vandaagInNederland } from "@/lib/afspraak-kalender";
import { bevestigdeAfspraken, werkAfspraakBij } from "@/lib/afspraken";
import { mailAfspraakHerinnering } from "@/lib/klantmails";
import { stuurMail } from "@/lib/mail";

/**
 * Vercel Cron, elke 15 minuten: herinneringen voor bevestigde taxaties op locatie,
 * 24 uur en 3 uur voor het begin van de afspraak. Is de afspraak pas bevestigd binnen dat venster,
 * dan slaan we die herinnering over (de bevestiging is dan net binnen).
 */
const UUR = 3_600_000;

export async function GET(req: Request) {
  // Faalt dicht: zonder CRON_SECRET of met een verkeerde sleutel geen toegang.
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Niet toegestaan", { status: 401 });
  }
  const vandaag = vandaagInNederland();
  const d = new Date(`${vandaag}T00:00:00Z`);
  const datums = [0, 1, 2].map((n) => new Date(d.getTime() + n * 24 * UUR).toISOString().slice(0, 10));
  const afspraken = await bevestigdeAfspraken(datums).catch(() => []);
  const nu = Date.now();
  let verstuurd = 0;

  for (const a of afspraken) {
    if (!a.datum || !a.tijd_van) continue;
    const begin = nederlandseTijd(a.datum, a.tijd_van).getTime();
    const resterend = begin - nu;
    if (resterend <= 0) continue;
    const bevestigd = a.bevestigd_op ? new Date(a.bevestigd_op).getTime() : 0;

    let wanneer: "dag" | "uur" | null = null;
    if (!a.herinnering_uur_op && resterend <= 3 * UUR && begin - bevestigd > 3 * UUR) wanneer = "uur";
    else if (!a.herinnering_dag_op && resterend <= 24 * UUR && resterend > 3 * UUR && begin - bevestigd > 24 * UUR) wanneer = "dag";
    if (!wanneer) continue;

    const m = await mailAfspraakHerinnering(a, wanneer);
    const r = await stuurMail(a.email, m.onderwerp, m.html, m.tekst);
    if (r.verstuurd || !process.env.RESEND_API_KEY) {
      await werkAfspraakBij(a.id, wanneer === "dag" ? { herinnering_dag_op: new Date().toISOString() } : { herinnering_uur_op: new Date().toISOString() });
      verstuurd++;
    }
  }
  const reviews = await stuurReviewVerzoeken().catch((e) => {
    console.error("[review] mislukt", e instanceof Error ? e.message : e);
    return 0;
  });
  return Response.json({ status: "ok", gecontroleerd: afspraken.length, verstuurd, reviews });
}

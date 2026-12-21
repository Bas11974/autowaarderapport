import { db } from "@/lib/db";
import { mailNieuwsbrief, stuurMail } from "@/lib/mail";
import { BERICHTEN, verschenenOp } from "@/lib/nieuws";
import { afmeldUrl } from "@/lib/nieuwsbrief";

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });

/**
 * Vercel Cron. ?periode=week op maandag 08:00, ?periode=maand op de 1e van de maand 08:00.
 * Vult de nieuwsbrief met de berichten die in de afgelopen periode zijn verschenen.
 * Zonder nieuwe berichten gaat er niets uit.
 */
export async function GET(req: Request) {
  // Faalt dicht: zonder CRON_SECRET of met een verkeerde sleutel geen toegang.
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Niet toegestaan", { status: 401 });
  }
  const url = new URL(req.url);
  const periode = url.searchParams.get("periode") === "maand" ? "maand" : "week";
  const proef = url.searchParams.get("proef"); // e-mailadres: alleen naar dit adres, voor een test

  const nu = new Date();
  const vanaf = new Date(nu);
  if (periode === "week") vanaf.setDate(vanaf.getDate() - 7);
  else vanaf.setMonth(vanaf.getMonth() - 1);

  const items = BERICHTEN.filter((b) => {
    const t = verschenenOp(b);
    return t > vanaf && t <= nu;
  })
    .sort((a, b) => verschenenOp(b).getTime() - verschenenOp(a).getTime())
    .map((b) => ({
      titel: b.titel,
      excerpt: b.excerpt,
      url: `https://autowaarderapport.nl/nieuws/${b.slug}?utm_source=nieuwsbrief&utm_medium=email&utm_campaign=${periode}`,
      datum: datum.format(verschenenOp(b)),
    }));
  if (items.length === 0) return Response.json({ status: "geen nieuwe berichten", periode });

  let ontvangers: string[] = [];
  if (proef) ontvangers = [proef];
  else {
    const client = db();
    if (!client) return Response.json({ status: "geen database" });
    const { data, error } = await client.from("nieuwsbrief").select("email").eq("frequentie", periode);
    if (error) {
      // Kolom frequentie bestaat nog niet: iedereen krijgt dan de weekversie.
      if (periode === "maand") return Response.json({ status: "fout", melding: error.message }, { status: 500 });
      const alles = await client.from("nieuwsbrief").select("email");
      if (alles.error) return Response.json({ status: "fout", melding: alles.error.message }, { status: 500 });
      ontvangers = (alles.data ?? []).map((r) => r.email);
    } else ontvangers = (data ?? []).map((r) => r.email);
  }

  let verstuurd = 0;
  for (const email of ontvangers) {
    const link = afmeldUrl(email);
    const m = mailNieuwsbrief(periode, items, link);
    const r = await stuurMail(email, m.onderwerp, m.html, m.tekst, {
      "List-Unsubscribe": `<${link}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    });
    if (r.verstuurd) verstuurd++;
    await new Promise((res) => setTimeout(res, 250)); // binnen de verzendlimiet van Resend blijven
  }
  return Response.json({ status: "klaar", periode, berichten: items.length, ontvangers: ontvangers.length, verstuurd });
}

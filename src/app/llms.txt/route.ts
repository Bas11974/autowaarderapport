import { connection } from "next/server";
import { llmsGroepen, llmsKop, llmsRegel } from "@/lib/llms";
import { MD_HEADERS } from "@/lib/markdown";

/** Inhoudsopgave voor AI-crawlers (llms.txt-conventie), automatisch uit dezelfde gegevens als de sitemap. */
export async function GET() {
  await connection();
  const groepen = await llmsGroepen();
  const tekst = [llmsKop(), ...groepen.map((g) => [`## ${g.kop}`, "", ...g.links.map(llmsRegel)].join("\n")), "## Optioneel", "", "- [Volledige tekst van de belangrijkste pagina's](https://autowaarderapport.nl/llms-full.txt)"].join("\n\n");
  return new Response(`${tekst}\n`, { headers: { ...MD_HEADERS, "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
}

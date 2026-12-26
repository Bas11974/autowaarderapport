import { connection, type NextRequest } from "next/server";
import { llmsGroepen, llmsKop } from "@/lib/llms";
import { haalHtml, htmlNaarMarkdown, MD_HEADERS } from "@/lib/markdown";

/** Groepen waarvan de volledige tekst in llms-full.txt komt. Modelpagina's en nieuws niet: die staan per stuk in llms.txt. */
const VOLLEDIG = ["Rapporten en taxaties", "Fiscaal en uitleg", "Over ons"];

/** Volledige tekst van de kernpagina's in één bestand, voor AI-systemen die alles in één keer willen lezen. */
export async function GET(request: NextRequest) {
  await connection();
  const groepen = (await llmsGroepen()).filter((g) => VOLLEDIG.includes(g.kop));
  const paden = groepen.flatMap((g) => g.links.map((l) => l.pad));
  const delen: string[] = [];
  // Een paar tegelijk, om de eigen site niet te belasten.
  for (let i = 0; i < paden.length; i += 4) {
    const stuk = await Promise.all(
      paden.slice(i, i + 4).map(async (pad) => {
        const res = await haalHtml(request.nextUrl.origin, pad);
        return res.ok ? htmlNaarMarkdown(await res.text(), pad).markdown : "";
      }),
    );
    delen.push(...stuk.filter(Boolean));
  }
  return new Response(`${llmsKop()}\n\n${delen.join("\n\n")}`, { headers: { ...MD_HEADERS, "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
}

import { connection, type NextRequest } from "next/server";
import { BASIS, haalHtml, htmlNaarMarkdown, isPrive, MD_HEADERS } from "@/lib/markdown";
import { publiekePaden } from "@/lib/llms";

/**
 * Markdown-versie van een openbare pagina. Bereikbaar via /pagina.md, of via de gewone URL voor AI-crawlers en
 * clients die om text/markdown vragen (zie src/proxy.ts). Vercel bewaart het antwoord een dag in de cache.
 */
export async function GET(request: NextRequest, { params }: RouteContext<"/md/[[...pad]]">) {
  await connection();
  const { pad: delen } = await params;
  const pad = delen?.length ? `/${delen.join("/")}` : "/";
  const viaNegotiatie = request.headers.get("x-awr-via") === "negotiatie";

  const toegestaan = !isPrive(pad) && (await publiekePaden()).has(pad);
  const html = await haalHtml(request.nextUrl.origin, pad);

  if (!toegestaan || !html.ok) {
    // Een crawler die de gewone URL opvroeg, krijgt dan gewoon de html (of de foutstatus) die een bezoeker ook krijgt.
    if (viaNegotiatie) {
      return new Response(html.body, { status: html.status, headers: { "Content-Type": html.headers.get("content-type") ?? "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" } });
    }
    return new Response("Niet gevonden\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  const { markdown } = htmlNaarMarkdown(await html.text(), pad);
  const canoniek = `${BASIS}${pad === "/" ? "" : pad}`;
  return new Response(markdown, { headers: { ...MD_HEADERS, Link: `<${canoniek}>; rel="canonical"` } });
}

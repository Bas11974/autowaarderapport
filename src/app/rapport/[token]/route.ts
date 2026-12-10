import { maakGratisPdf } from "@/lib/gratis-pdf";
import { LINK_HEADERS, linkVerlopenHtml } from "@/lib/link-verlopen";
import { binnenLimiet, zoekRapportLink } from "@/lib/rapportlinks";

export const maxDuration = 60;

const html = (body: string, status: number) =>
  new Response(body, { status, headers: { ...LINK_HEADERS, "Content-Type": "text/html; charset=utf-8" } });

/** De pdf bij het gratis autorapport. Alleen bereikbaar met een geldig token uit de mail. */
export async function GET(req: Request, ctx: RouteContext<"/rapport/[token]">) {
  if (!(await binnenLimiet("rapport", 20)))
    return html(linkVerlopenHtml("Even geduld", "U heeft deze pagina te vaak in korte tijd geopend. Probeer het over tien minuten opnieuw."), 429);
  const { token } = await ctx.params;
  const link = await zoekRapportLink(token, "gratis_pdf");
  if (!link) return html(linkVerlopenHtml(), 404);
  try {
    const origin = new URL(req.url).origin;
    const pdf = await maakGratisPdf(link, /^http:\/\/localhost(:\d+)?$/.test(origin) ? origin : "https://autowaarderapport.nl");
    const naam = `Gratis autorapport ${(link.kenteken ?? link.voertuig.merk).replace(/[^A-Za-z0-9 -]/g, "")}.pdf`;
    return new Response(new Uint8Array(pdf), {
      headers: { ...LINK_HEADERS, "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${naam}"` },
    });
  } catch (e) {
    console.error("[rapport-link] pdf maken mislukt", e instanceof Error ? e.message : e);
    return html(linkVerlopenHtml("Er ging iets mis", "Het rapport kon nu niet worden gemaakt. Probeer het over een paar minuten opnieuw."), 500);
  }
}

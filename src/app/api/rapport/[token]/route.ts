import { logDossier } from "@/lib/dossier-log";
import { dossierOpToken, fotosVan } from "@/lib/opslag";
import { dossiernummer, maakRapportPdf } from "@/lib/rapport-pdf";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";
import { wachtOpBetaling } from "@/lib/moneybird";
import { rapportNaam } from "@/lib/beoordelaar";

export const maxDuration = 60;

/** Het rapport als pdf. Voor de klant na goedkeuring; voor een beheerder ook als voorbeeld. */
export async function GET(req: Request, ctx: RouteContext<"/api/rapport/[token]">) {
  const { token } = await ctx.params;
  const d = await dossierOpToken(token).catch(() => null);
  if (!d) return new Response("Niet gevonden", { status: 404 });
  const beheerder = (await isBeheerder(await huidigeEmail()));
  const voorbeeld = d.status !== "goedgekeurd";
  if (voorbeeld && !beheerder) return new Response("Het rapport is nog niet klaar.", { status: 409 });
  if (wachtOpBetaling(d) && !beheerder)
    return new Response("Uw rapport is klaar. U kunt het downloaden zodra uw betaling is ontvangen.", { status: 402 });
  try {
    const pdf = await maakRapportPdf(d, await fotosVan(d.id), voorbeeld);
    if (!beheerder) await logDossier(d.id, "rapport_gedownload", "Rapport geopend of gedownload via de klantlink", { wie: "Klant", dubbelNa: 10 });
    const naam = `${rapportNaam(d)} ${dossiernummer(d)}.pdf`;
    const download = new URL(req.url).searchParams.has("download");
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${naam}"`,
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch (e) {
    console.error("[rapport] pdf maken mislukt", e instanceof Error ? e.message : e);
    return new Response("Het rapport kon niet worden gemaakt. Probeer het later opnieuw.", { status: 500 });
  }
}

import { dossierOpId, fotoOpId, leesFotoBestand } from "@/lib/opslag";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";

/** Toont een dossierfoto aan de klant (met zijn token) of aan een beheerder. */
export async function GET(req: Request, ctx: RouteContext<"/api/foto/[id]">) {
  const { id } = await ctx.params;
  const token = new URL(req.url).searchParams.get("t");
  const foto = await fotoOpId(id).catch(() => null);
  if (!foto) return new Response("Niet gevonden", { status: 404 });
  const dossier = await dossierOpId(foto.dossier_id).catch(() => null);
  const magKlant = !!token && dossier?.token === token;
  if (!magKlant && !(await isBeheerder(await huidigeEmail()))) return new Response("Geen toegang", { status: 403 });
  const inhoud = await leesFotoBestand(foto.pad);
  if (!inhoud) return new Response("Niet gevonden", { status: 404 });
  const type = foto.pad.endsWith(".png") ? "image/png" : foto.pad.endsWith(".webp") ? "image/webp" : "image/jpeg";
  return new Response(new Uint8Array(inhoud), { headers: { "Content-Type": type, "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex" } });
}

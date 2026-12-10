import { MODELINFO } from "@/lib/modelinfo";
import { leesBeeld } from "@/lib/modelbeelden";

/** Openbaar: beeld bij een informatiepagina. /api/modelbeeld/{merk}/{model}[/{generatie}]/{slot} */
export async function GET(_req: Request, ctx: RouteContext<"/api/modelbeeld/[...pad]">) {
  const pad = (await ctx.params).pad;
  const slot = pad.at(-1) ?? "";
  const sleutel = pad.slice(0, -1).join("/");
  const info = MODELINFO[sleutel];
  if (!info?.beelden.some((b) => b.slot === slot)) return new Response("Niet gevonden", { status: 404 });
  const data = await leesBeeld(sleutel, slot);
  if (!data) return new Response("Niet gevonden", { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
  });
}

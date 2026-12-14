import sharp from "sharp";
import { revalidatePath, revalidateTag } from "next/cache";
import { MODELINFO } from "@/lib/modelinfo";
import { bewaarBeeld, TAG, verwijderBeeld } from "@/lib/modelbeelden";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";

export const maxDuration = 30;

function controleer(sleutel: string, slot: string) {
  return !!MODELINFO[sleutel]?.beelden.some((b) => b.slot === slot);
}

function ververs(sleutel: string) {
  revalidateTag(TAG, { expire: 0 });
  try {
    revalidatePath(`/dagwaarde/${sleutel}`);
  } catch {
    /* niet tijdens render */
  }
}

/** Beheer: Midjourney-beeld uploaden voor een slot van een informatiepagina. */
export async function POST(req: Request) {
  if (!(await isBeheerder(await huidigeEmail()))) return Response.json({ melding: "Geen toegang." }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const sleutel = String(form?.get("sleutel") ?? "");
  const slot = String(form?.get("slot") ?? "");
  const bestand = form?.get("bestand");
  if (!controleer(sleutel, slot)) return Response.json({ melding: "Onbekend model of beeld." }, { status: 400 });
  if (!(bestand instanceof File) || !bestand.type.startsWith("image/")) return Response.json({ melding: "Kies een afbeelding." }, { status: 400 });
  if (bestand.size > 15 * 1024 * 1024) return Response.json({ melding: "Afbeelding is groter dan 15 MB." }, { status: 400 });
  const jpg = await sharp(Buffer.from(await bestand.arrayBuffer()))
    .rotate()
    .resize(1920, 1920, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await bewaarBeeld(sleutel, slot, jpg);
  ververs(sleutel);
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isBeheerder(await huidigeEmail()))) return Response.json({ melding: "Geen toegang." }, { status: 403 });
  const u = new URL(req.url);
  const sleutel = u.searchParams.get("sleutel") ?? "";
  const slot = u.searchParams.get("slot") ?? "";
  if (!controleer(sleutel, slot)) return Response.json({ melding: "Onbekend model of beeld." }, { status: 400 });
  await verwijderBeeld(sleutel, slot);
  ververs(sleutel);
  return Response.json({ ok: true });
}

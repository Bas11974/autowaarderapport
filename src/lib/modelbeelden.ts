import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";

/** Beelden bij de informatiepagina's (door Bas gemaakt met Midjourney), in dezelfde opslag als de dossierfoto's. */
const BUCKET = "dossierfotos";
export const MAP = "modelinfo";
export const TAG = "modelbeelden";

export const beeldPad = (sleutel: string, slot: string) => `${MAP}/${sleutel}/${slot}.jpg`;

/** Welke slots van dit model een beeld hebben, met tijdstip (voor cache-busting in de url). */
export async function beeldenVan(sleutel: string): Promise<Record<string, string>> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG);
  const c = db();
  if (!c) return {};
  const { data, error } = await c.storage.from(BUCKET).list(`${MAP}/${sleutel}`, { limit: 50 });
  if (error || !data) return {};
  return Object.fromEntries(data.filter((f) => f.name.endsWith(".jpg")).map((f) => [f.name.replace(/\.jpg$/, ""), f.updated_at ?? f.created_at ?? ""]));
}

export async function bewaarBeeld(sleutel: string, slot: string, jpg: Buffer) {
  const c = db();
  if (!c) throw new Error("Geen opslag beschikbaar.");
  const { error } = await c.storage.from(BUCKET).upload(beeldPad(sleutel, slot), jpg, { contentType: "image/jpeg", upsert: true });
  if (error) throw new Error(error.message);
}

export async function verwijderBeeld(sleutel: string, slot: string) {
  const c = db();
  if (!c) return;
  await c.storage.from(BUCKET).remove([beeldPad(sleutel, slot)]);
}

export async function leesBeeld(sleutel: string, slot: string): Promise<Buffer | null> {
  const c = db();
  if (!c) return null;
  const { data, error } = await c.storage.from(BUCKET).download(beeldPad(sleutel, slot));
  if (error || !data) return null;
  return Buffer.from(await data.arrayBuffer());
}

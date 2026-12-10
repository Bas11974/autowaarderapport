import { dossierOpToken, fotoOpId, fotosVan, slaFotoOp, verwijderFoto } from "@/lib/opslag";
import { FOTOS } from "@/lib/vragenlijst";

const MAX_BYTES = 4 * 1024 * 1024; // de browser verkleint foto's vooraf; dit is de bovengrens
const MAX_FOTOS = 40;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

async function bewerkbaarDossier(token: string) {
  const d = await dossierOpToken(token).catch(() => null);
  if (!d) return { fout: Response.json({ melding: "Dit dossier bestaat niet." }, { status: 404 }) };
  if (d.status !== "open" && d.status !== "meer_info")
    return { fout: Response.json({ melding: "Dit dossier is al ingediend. Foto's toevoegen kan niet meer." }, { status: 409 }) };
  return { d };
}

/** Upload van één foto: multipart met velden "soort" en "bestand". */
export async function POST(req: Request, ctx: RouteContext<"/api/dossier/[token]/foto">) {
  const { token } = await ctx.params;
  const r = await bewerkbaarDossier(token);
  if (r.fout) return r.fout;
  const form = await req.formData().catch(() => null);
  const soort = String(form?.get("soort") ?? "");
  const bestand = form?.get("bestand");
  if (!FOTOS.some((f) => f.id === soort)) return Response.json({ melding: "Onbekend soort foto." }, { status: 400 });
  if (!(bestand instanceof File)) return Response.json({ melding: "Geen foto ontvangen." }, { status: 400 });
  if (!TYPES.includes(bestand.type)) return Response.json({ melding: "Alleen foto's (jpg, png of webp)." }, { status: 415 });
  if (bestand.size > MAX_BYTES) return Response.json({ melding: "Deze foto is te groot. Probeer het opnieuw." }, { status: 413 });
  const bestaand = await fotosVan(r.d.id);
  if (bestaand.length >= MAX_FOTOS) return Response.json({ melding: `U kunt maximaal ${MAX_FOTOS} foto's uploaden.` }, { status: 409 });

  // Bij een vaste positie (bijvoorbeeld linksvoor) vervangt een nieuwe foto de oude.
  const def = FOTOS.find((f) => f.id === soort)!;
  if (!def.meerdere) for (const oud of bestaand.filter((f) => f.soort === soort)) await verwijderFoto(oud).catch(() => {});

  try {
    const foto = await slaFotoOp(r.d.id, soort, Buffer.from(await bestand.arrayBuffer()), bestand.type);
    return Response.json({ id: foto.id, soort: foto.soort });
  } catch {
    return Response.json({ melding: "Uploaden is niet gelukt. Probeer het opnieuw." }, { status: 500 });
  }
}

export async function DELETE(req: Request, ctx: RouteContext<"/api/dossier/[token]/foto">) {
  const { token } = await ctx.params;
  const r = await bewerkbaarDossier(token);
  if (r.fout) return r.fout;
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const foto = await fotoOpId(id).catch(() => null);
  if (!foto || foto.dossier_id !== r.d.id || !FOTOS.some((f) => f.id === foto.soort)) return Response.json({ melding: "Foto niet gevonden." }, { status: 404 });
  await verwijderFoto(foto);
  return Response.json({ status: "verwijderd" });
}

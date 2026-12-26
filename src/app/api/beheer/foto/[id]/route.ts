import { logDossier } from "@/lib/dossier-log";
import { FOTOS } from "@/lib/vragenlijst";
import sharp from "sharp";
import { dossierOpId, fotoOpId, leesFotoBestand, slaFotoOp, verwijderFoto, werkDossierBij } from "@/lib/opslag";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";

async function magBeheren() {
  return (await isBeheerder(await huidigeEmail()));
}

/** Beheer: foto een kwartslag draaien. Maakt een nieuwe, gedraaide foto en verwijdert de oude. */
export async function POST(req: Request, ctx: RouteContext<"/api/beheer/foto/[id]">) {
  if (!(await magBeheren())) return Response.json({ melding: "Geen toegang." }, { status: 403 });
  const { id } = await ctx.params;
  const graden = Number(new URL(req.url).searchParams.get("draai"));
  if (![90, 180, 270, -90].includes(graden)) return Response.json({ melding: "Ongeldige draaiing." }, { status: 400 });
  const foto = await fotoOpId(id).catch(() => null);
  if (!foto) return Response.json({ melding: "Foto niet gevonden." }, { status: 404 });
  const data = await leesFotoBestand(foto.pad);
  if (!data) return Response.json({ melding: "Foto niet gevonden." }, { status: 404 });
  try {
    const png = foto.pad.endsWith(".png");
    const beeld = sharp(data).rotate().rotate((graden + 360) % 360);
    const gedraaid = png ? await beeld.png().toBuffer() : await beeld.jpeg({ quality: 88 }).toBuffer();
    // Zelfde tijdstip als de oude foto, zodat hij op dezelfde plek in de rij blijft.
    const nieuw = await slaFotoOp(foto.dossier_id, foto.soort, gedraaid, png ? "image/png" : "image/jpeg", foto.aangemaakt_op);
    await verwijderFoto(foto);
    // Verwijzingen vanuit het marktonderzoek meeverhuizen naar de nieuwe foto.
    const d = await dossierOpId(foto.dossier_id).catch(() => null);
    if (d?.waarde?.vergelijkbaar?.some((v) => v.fotoId === foto.id)) {
      const vergelijkbaar = d.waarde.vergelijkbaar.map((v) => (v.fotoId === foto.id ? { ...v, fotoId: nieuw.id } : v));
      await werkDossierBij(d.id, { waarde: { ...d.waarde, vergelijkbaar } });
    }
    return Response.json({ id: nieuw.id, soort: nieuw.soort });
  } catch (e) {
    console.error("[foto] draaien mislukt", e instanceof Error ? e.message : e);
    return Response.json({ melding: "Draaien is niet gelukt." }, { status: 500 });
  }
}

/** Beheer: foto verwijderen. */
export async function DELETE(_req: Request, ctx: RouteContext<"/api/beheer/foto/[id]">) {
  if (!(await magBeheren())) return Response.json({ melding: "Geen toegang." }, { status: 403 });
  const { id } = await ctx.params;
  const foto = await fotoOpId(id).catch(() => null);
  if (!foto) return Response.json({ melding: "Foto niet gevonden." }, { status: 404 });
  await verwijderFoto(foto);
  await logDossier(foto.dossier_id, "foto", `Afbeelding verwijderd: ${FOTOS.find((f) => f.id === foto.soort)?.label ?? foto.soort}`);
  return Response.json({ status: "verwijderd" });
}

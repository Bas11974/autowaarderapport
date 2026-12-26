import { logDossier } from "@/lib/dossier-log";
import { leesAdvertentie } from "@/lib/advertentie-lezen";
import { dossierOpId, fotosVan, slaFotoOp } from "@/lib/opslag";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";
import { BEHEER_FOTO_SOORTEN, FOTOS } from "@/lib/vragenlijst";

export const maxDuration = 60;

const MAX_BYTES = 4 * 1024 * 1024;
const MAX_FOTOS = 80;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Beheer: foto of schermafbeelding toevoegen aan een dossier, ook na indienen. */
export async function POST(req: Request, ctx: RouteContext<"/api/beheer/dossier/[id]/foto">) {
  if (!(await isBeheerder(await huidigeEmail()))) return Response.json({ melding: "Geen toegang." }, { status: 403 });
  const { id } = await ctx.params;
  const d = await dossierOpId(id).catch(() => null);
  if (!d) return Response.json({ melding: "Dossier niet gevonden." }, { status: 404 });
  const form = await req.formData().catch(() => null);
  const soort = String(form?.get("soort") ?? "");
  const bestand = form?.get("bestand");
  if (!BEHEER_FOTO_SOORTEN.includes(soort)) return Response.json({ melding: "Onbekend soort foto." }, { status: 400 });
  if (!(bestand instanceof File)) return Response.json({ melding: "Geen afbeelding ontvangen." }, { status: 400 });
  if (!TYPES.includes(bestand.type)) return Response.json({ melding: "Alleen jpg, png of webp." }, { status: 415 });
  if (bestand.size > MAX_BYTES) return Response.json({ melding: "Deze afbeelding is te groot." }, { status: 413 });
  if ((await fotosVan(d.id)).length >= MAX_FOTOS) return Response.json({ melding: `Maximaal ${MAX_FOTOS} afbeeldingen per dossier.` }, { status: 409 });
  try {
    const data = Buffer.from(await bestand.arrayBuffer());
    // Schermafbeelding van een advertentie: tegelijk opslaan en (als de sleutel er is) laten uitlezen.
    const [foto, gelezen] = await Promise.all([
      slaFotoOp(d.id, soort, data, bestand.type),
      soort === "advertentie" && form?.get("lezen") === "1" ? leesAdvertentie(data, bestand.type) : Promise.resolve(null),
    ]);
    await logDossier(d.id, "foto", `Afbeelding toegevoegd: ${FOTOS.find((f) => f.id === soort)?.label ?? soort}`);
    return Response.json({ id: foto.id, soort: foto.soort, gelezen });
  } catch {
    return Response.json({ melding: "Uploaden is niet gelukt. Probeer het opnieuw." }, { status: 500 });
  }
}

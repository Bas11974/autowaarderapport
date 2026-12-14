import sharp from "sharp";
import { haalAdvertentieOp, haalAfbeeldingOp } from "@/lib/advertentie-ophalen";
import { dossierOpId, slaFotoOp } from "@/lib/opslag";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";

export const maxDuration = 30;

// Bescheiden gebruik: hooguit zoveel advertenties per dag per serverinstantie.
const PER_DAG = 60;
let teller = { dag: "", aantal: 0 };

/** Beheer: gegevens en foto van één advertentie ophalen nadat de taxateur de link heeft geplakt. */
export async function POST(req: Request, ctx: RouteContext<"/api/beheer/dossier/[id]/advertentie">) {
  if (!(await isBeheerder(await huidigeEmail()))) return Response.json({ melding: "Geen toegang." }, { status: 403 });
  const { id } = await ctx.params;
  const d = await dossierOpId(id).catch(() => null);
  if (!d) return Response.json({ melding: "Dossier niet gevonden." }, { status: 404 });
  const body = (await req.json().catch(() => null)) as { url?: string; foto?: boolean } | null;
  if (!body?.url) return Response.json({ melding: "Geen link ontvangen." }, { status: 400 });

  const vandaag = new Date().toISOString().slice(0, 10);
  if (teller.dag !== vandaag) teller = { dag: vandaag, aantal: 0 };
  if (++teller.aantal > PER_DAG) return Response.json({ melding: "Het maximum aantal opgehaalde advertenties voor vandaag is bereikt. Vul de gegevens zelf in." }, { status: 429 });

  const r = await haalAdvertentieOp(body.url);
  if (!r.ok) return Response.json({ melding: r.melding }, { status: 422 });

  let fotoId: string | undefined;
  if (body.foto === true && r.gegevens.afbeelding) {
    const afb = await haalAfbeeldingOp(r.gegevens.afbeelding);
    if (afb) {
      try {
        // Altijd als jpg bewaren: de pdf kan geen webp tonen.
        const jpg = await sharp(afb.data).rotate().resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 85 }).toBuffer();
        fotoId = (await slaFotoOp(d.id, "advertentie", jpg, "image/jpeg")).id;
      } catch (e) {
        console.info("[advertentie] foto opslaan mislukt", e instanceof Error ? e.message : e);
      }
    }
  }
  const { afbeelding: _, ...gegevens } = r.gegevens;
  void _;
  return Response.json({ gegevens, fotoId });
}

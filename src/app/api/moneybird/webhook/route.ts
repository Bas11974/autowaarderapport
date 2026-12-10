import { factuurIsBetaald, moneybirdActief } from "@/lib/moneybird";
import { dossierOpFactuur } from "@/lib/opslag";
import { verwerkBetaling } from "@/lib/rapport-versturen";

/**
 * Moneybird meldt hier dat een factuur is betaald. We vertrouwen de melding zelf niet:
 * we vragen de status van de factuur opnieuw op bij Moneybird voordat we iets vrijgeven.
 */
export async function POST(req: Request) {
  if (!moneybirdActief()) return new Response("ok");
  let factuurId = "";
  try {
    const body = (await req.json()) as { entity_type?: string; entity_id?: string | number; entity?: { id?: string | number } };
    if (body.entity_type && body.entity_type !== "SalesInvoice") return new Response("ok");
    factuurId = String(body.entity_id ?? body.entity?.id ?? "");
  } catch {
    return new Response("ok");
  }
  if (!/^\d{5,30}$/.test(factuurId)) return new Response("ok");
  try {
    const d = await dossierOpFactuur(factuurId);
    if (!d) return new Response("ok");
    if (await factuurIsBetaald(factuurId)) {
      await verwerkBetaling(d);
      console.log("[moneybird] betaald", d.id);
    }
  } catch (e) {
    console.error("[moneybird] webhook verwerken mislukt", e instanceof Error ? e.message : e);
    return new Response("fout", { status: 500 });
  }
  return new Response("ok");
}

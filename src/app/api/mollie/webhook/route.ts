import { mollieActief, haalBetaling } from "@/lib/mollie";
import { dossierOpId } from "@/lib/opslag";
import { verwerkBetaling } from "@/lib/rapport-versturen";

/**
 * Mollie stuurt alleen het id van de betaling. We vragen de status zelf op bij Mollie,
 * zodat een nagemaakte melding niets kan vrijgeven.
 */
export async function POST(req: Request) {
  if (!mollieActief()) return new Response("ok");
  const form = await req.formData().catch(() => null);
  const id = String(form?.get("id") ?? "");
  if (!/^tr_[A-Za-z0-9]{4,40}$/.test(id)) return new Response("ok");
  try {
    const p = await haalBetaling(id);
    if (p.status !== "paid" || !p.metadata?.dossier) return new Response("ok");
    const d = await dossierOpId(p.metadata.dossier);
    if (!d || d.betaling?.status === "betaald") return new Response("ok");
    await verwerkBetaling({ ...d, betaling: { ...(d.betaling ?? { status: "open" }), via: "mollie", mollieId: p.id } }, false, p.paidAt);
    console.log("[mollie] betaald", d.id);
  } catch (e) {
    console.error("[mollie] webhook verwerken mislukt", e instanceof Error ? e.message : e);
    return new Response("fout", { status: 500 });
  }
  return new Response("ok");
}

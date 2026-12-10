import { draaiImport } from "@/lib/rdw-import";

export const maxDuration = 300;

/** Vercel Cron, dagelijks. Ververst alleen als de cijfers ouder zijn dan zes dagen. */
export async function GET(req: Request) {
  const geheim = process.env.CRON_SECRET;
  const vanCron = (req.headers.get("user-agent") ?? "").startsWith("vercel-cron");
  if (geheim ? req.headers.get("authorization") !== `Bearer ${geheim}` : !vanCron) return new Response("Niet toegestaan", { status: 401 });
  try {
    const r = await draaiImport();
    console.log("[rdw-import]", JSON.stringify(r));
    return Response.json(r);
  } catch (e) {
    console.error("[rdw-import] mislukt", e instanceof Error ? e.message : e);
    return Response.json({ stap: "fout" }, { status: 500 });
  }
}

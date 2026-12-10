import { z } from "zod";
import { db } from "@/lib/db";
import { aanmelden } from "@/lib/nieuwsbrief";

const Wachtrij = z.object({
  kenteken: z.string().regex(/^[A-Z0-9]{6}$/),
  email: z.email(),
  kilometerstand: z.number().int().min(0).max(2_000_000),
  nieuwsbrief: z.boolean(),
  frequentie: z.enum(["week", "maand"]).optional(),
});

/**
 * Aanvragen die binnenkomen tijdens een RDW-storing.
 * Zodra de database gekoppeld is: opslaan met status "wacht_op_rdw"; een geplande taak probeert
 * elke 15 minuten opnieuw, maakt het gratis rapport en mailt het. Tot die tijd loggen we.
 */
export async function POST(req: Request) {
  const parsed = Wachtrij.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ status: "ongeldig" }, { status: 400 });
  }
  const d = parsed.data;
  const client = db();
  if (client) {
    const { error } = await client.from("wachtrij_rdw").insert(d);
    if (d.nieuwsbrief) await aanmelden(client, d.email, "wachtrij_rdw", d.frequentie);
    if (error) {
      console.error("[wachtrij] opslaan mislukt", error.message);
      return Response.json({ status: "fout" }, { status: 500 });
    }
  } else {
    console.info("[wachtrij] geen database", JSON.stringify({ ...d, email: "[afgeschermd]" }));
  }
  return Response.json({ status: "in_wachtrij" });
}

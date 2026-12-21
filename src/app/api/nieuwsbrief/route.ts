import { z } from "zod";
import { db } from "@/lib/db";
import { aanmelden } from "@/lib/nieuwsbrief";
import { binnenLimiet, bezoekerIp } from "@/lib/limiet";

const Aanmelding = z.object({ email: z.email(), frequentie: z.enum(["week", "maand"]) });

export async function POST(req: Request) {
  if (!binnenLimiet(`nieuwsbrief:${await bezoekerIp(req)}`, 5, 600)) return Response.json({ status: "fout", melding: "Te veel aanvragen achter elkaar. Probeer het over een paar minuten opnieuw." }, { status: 429 });
  const parsed = Aanmelding.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ status: "ongeldig" }, { status: 400 });
  const client = db();
  if (!client) {
    console.info("[nieuwsbrief] geen database, aanmelding niet opgeslagen");
    return Response.json({ status: "aangemeld" });
  }
  const ok = await aanmelden(client, parsed.data.email, "losse_aanmelding", parsed.data.frequentie);
  return ok ? Response.json({ status: "aangemeld" }) : Response.json({ status: "fout" }, { status: 500 });
}

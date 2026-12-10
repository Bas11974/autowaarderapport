import { db } from "@/lib/db";
import { ACTIEVE_TAXATEURS } from "@/lib/taxateurs";

/** Registreert een doorverwijzing naar de website van een actieve taxateur (alleen MTN) en stuurt de bezoeker door. */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const t = ACTIEVE_TAXATEURS.find((x) => x.id === u.searchParams.get("t"));
  if (!t) return Response.redirect(new URL("/taxateurs/mtn", req.url).toString(), 302);
  const dienst = u.searchParams.get("d") ?? null;
  const client = db();
  if (client) {
    const { error } = await client.from("doorverwijzingen").insert({ taxateur: t.id, dienst });
    if (error) console.error("[doorverwijzing] opslaan mislukt", error.message);
  }
  const doel = new URL(t.url);
  doel.searchParams.set("utm_source", "autowaarderapport");
  doel.searchParams.set("utm_medium", "website");
  return Response.redirect(doel.toString(), 302);
}

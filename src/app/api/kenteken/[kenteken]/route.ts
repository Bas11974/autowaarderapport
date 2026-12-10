import { zoekKenteken } from "@/lib/rdw";
import { isGeldigKentekenFormaat } from "@/lib/vehicle";

export async function GET(_req: Request, ctx: RouteContext<"/api/kenteken/[kenteken]">) {
  const { kenteken } = await ctx.params;

  if (!isGeldigKentekenFormaat(kenteken)) {
    return Response.json(
      { status: "ongeldig", melding: "Een Nederlands kenteken heeft 6 letters en cijfers." },
      { status: 400 },
    );
  }

  const resultaat = await zoekKenteken(kenteken);
  if (resultaat.status === "fout") {
    return Response.json(
      { status: "fout", melding: "De RDW is nu niet bereikbaar. Probeer het over een minuut opnieuw of vul uw auto zelf in." },
      { status: 502 },
    );
  }
  return Response.json(resultaat, { status: resultaat.status === "gevonden" ? 200 : 404 });
}

import { zoekKenteken } from "@/lib/rdw";
import { isGeldigKentekenFormaat } from "@/lib/vehicle";
import { binnenLimiet, bezoekerIp } from "@/lib/limiet";

export async function GET(_req: Request, ctx: RouteContext<"/api/kenteken/[kenteken]">) {
  if (!binnenLimiet(`kenteken:${await bezoekerIp(_req)}`, 60, 60)) return Response.json({ status: "fout", melding: "Te veel opzoekingen. Probeer het over een minuut opnieuw." }, { status: 429 });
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

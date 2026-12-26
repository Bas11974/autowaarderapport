import type { Metadata } from "next";
import { InhoudPagina } from "@/components/InhoudPagina";
import { PAGINAS } from "@/lib/paginas";
import { paginaMetadata } from "@/lib/seo";

const P = PAGINAS.find((p) => p.pad === "mijn-garage")!;
export const metadata: Metadata = paginaMetadata(`/${P.pad}`, P.metaTitel, P.beschrijving);

const NU = ["Al uw auto's op één plek, op kenteken opgehaald bij de RDW", "Kilometerstand, taxatiedatum en notities per auto", "U ziet wanneer uw volgende hertaxatie nodig is"];
const STRAKS = ["Documenten bewaren: facturen, APK-rapporten en foto's", "Advertenties en veilingresultaten voor uw model", "Elke 2 jaar een ondertekend hertaxatierapport"];

export default function Page() {
  return (
    <InhoudPagina pagina={P}>
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="font-display text-xl font-bold">Nu al</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">{NU.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-bold">Binnenkort</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft">{STRAKS.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>
    </InhoudPagina>
  );
}

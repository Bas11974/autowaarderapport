import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InhoudPagina } from "@/components/InhoudPagina";
import { PAGINAS as ALLE } from "@/lib/paginas";
import { deelMetadata, paginaMetadata } from "@/lib/seo";

// Portaal en Mijn Garage hebben een eigen map, omdat er subpagina's onder hangen.
const EIGEN_MAP = ["portaal", "mijn-garage"];
const PAGINAS = ALLE.filter((p) => !EIGEN_MAP.includes(p.pad));

export function generateStaticParams() {
  return PAGINAS.map((p) => ({ slug: p.pad }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = PAGINAS.find((x) => x.pad === slug);
  if (!p) return {};
  const metadata = paginaMetadata(`/${p.pad}`, p.metaTitel, p.beschrijving);
  return p.excerpt ? { ...metadata, ...deelMetadata(`/${p.pad}`, p.metaTitel, p.excerpt) } : metadata;
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const p = PAGINAS.find((x) => x.pad === slug);
  if (!p) notFound();
  if (p.pad === "uitgebreid-waarderapport") {
    return (
      <InhoudPagina pagina={p}>
        <Link
          href="/fotos-voor-taxatie"
          className="mt-10 block rounded-lg border-2 border-ink bg-white p-5 hover:bg-mist"
        >
          <span className="font-display text-xl font-bold">Goed voorbereiden?</span>
          <span className="mt-1 block text-ink/85">
            Check hier hoe u zorgt dat u de juiste foto&apos;s van uw auto heeft, met voorbeelden per foto. →
          </span>
        </Link>
      </InhoudPagina>
    );
  }
  return <InhoudPagina pagina={p} />;
}

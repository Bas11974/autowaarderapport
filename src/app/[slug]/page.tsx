import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InhoudPagina } from "@/components/InhoudPagina";
import { PAGINAS as ALLE } from "@/lib/paginas";

// Portaal en Mijn Garage hebben een eigen map, omdat er subpagina's onder hangen.
const EIGEN_MAP = ["portaal", "mijn-garage"];
const PAGINAS = ALLE.filter((p) => !EIGEN_MAP.includes(p.pad));

export function generateStaticParams() {
  return PAGINAS.map((p) => ({ slug: p.pad }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = PAGINAS.find((x) => x.pad === slug);
  return p ? { title: p.metaTitel, description: p.beschrijving } : {};
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const p = PAGINAS.find((x) => x.pad === slug);
  if (!p) notFound();
  return <InhoudPagina pagina={p} />;
}

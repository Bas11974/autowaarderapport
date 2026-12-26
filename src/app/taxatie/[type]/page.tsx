import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InhoudPagina } from "@/components/InhoudPagina";
import { TaxatieArtikel, taxatieMetadata } from "@/components/TaxatieArtikel";
import { TAXATIE_PAGINAS } from "@/lib/paginas";
import { taxatiePaginas } from "@/lib/taxatiePaginas";
import { paginaMetadata } from "@/lib/seo";

const nieuw = (type: string) => taxatiePaginas.find((x) => x.slug === `/taxatie/${type}`);
const oud = (type: string) => TAXATIE_PAGINAS.find((x) => x.pad === `taxatie/${type}`);

export function generateStaticParams() {
  const types = new Set([
    ...taxatiePaginas.filter((p) => /^\/taxatie\/[^/]+$/.test(p.slug)).map((p) => p.slug.replace("/taxatie/", "")),
    ...TAXATIE_PAGINAS.map((p) => p.pad.replace("taxatie/", "")),
  ]);
  return [...types].map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps<"/taxatie/[type]">): Promise<Metadata> {
  const { type } = await params;
  const n = nieuw(type);
  if (n) return taxatieMetadata(n);
  const p = oud(type);
  return p ? paginaMetadata(`/${p.pad}`, p.metaTitel, p.beschrijving) : {};
}

export default async function Page({ params }: PageProps<"/taxatie/[type]">) {
  const { type } = await params;
  const n = nieuw(type);
  if (n) return <TaxatieArtikel p={n} />;
  const p = oud(type);
  if (!p) notFound();
  return <InhoudPagina pagina={p} />;
}

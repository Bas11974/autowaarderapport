import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaxatieArtikel, taxatieMetadata } from "@/components/TaxatieArtikel";
import { taxatiePaginas } from "@/lib/taxatiePaginas";

const PREFIX = "/taxatie/op-locatie/";
const vind = (provincie: string) => taxatiePaginas.find((x) => x.slug === `${PREFIX}${provincie}`);

export function generateStaticParams() {
  return taxatiePaginas.filter((p) => p.slug.startsWith(PREFIX)).map((p) => ({ provincie: p.slug.slice(PREFIX.length) }));
}

export async function generateMetadata({ params }: PageProps<"/taxatie/op-locatie/[provincie]">): Promise<Metadata> {
  const { provincie } = await params;
  const p = vind(provincie);
  return p ? taxatieMetadata(p) : {};
}

export default async function Page({ params }: PageProps<"/taxatie/op-locatie/[provincie]">) {
  const { provincie } = await params;
  const p = vind(provincie);
  if (!p) notFound();
  return <TaxatieArtikel p={p} />;
}

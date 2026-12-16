import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { BERICHTEN, verschenenOp, type Bericht } from "@/lib/nieuws";
import { TekstMetLinks } from "@/components/TekstMetLinks";

export function generateStaticParams() {
  return BERICHTEN.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/nieuws/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const bericht = BERICHTEN.find((x) => x.slug === slug);
  return bericht ? { title: bericht.metaTitel, description: bericht.metaBeschrijving } : {};
}

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" });

async function Artikel({ slug }: { slug: string }) {
  await connection();
  const b = BERICHTEN.find((x) => x.slug === slug);
  if (!b || verschenenOp(b) > new Date()) notFound();
  return <Inhoud b={b} />;
}

function Inhoud({ b }: { b: Bericht }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: b.titel,
    datePublished: verschenenOp(b).toISOString(),
    publisher: { "@type": "Organization", name: "AutoWaardeRapport" },
  };
  return (
    <article>
      <p className="text-sm text-ink-soft">{datum.format(verschenenOp(b))}</p>
      <h1 className="font-display mt-2 text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-tight tracking-tight">{b.titel}</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
        {b.inhoud.map((blok, i) =>
          "p" in blok ? <p key={i}><TekstMetLinks tekst={blok.p} /></p> :
          "h" in blok ? <h2 key={i} className="font-display pt-4 text-2xl font-bold text-ink">{blok.h}</h2> :
          <ul key={i} className="list-disc space-y-1 pl-6">{blok.ul.map((x) => <li key={x}><TekstMetLinks tekst={x} /></li>)}</ul>,
        )}
      </div>
      {b.bronnen.length > 0 && (
        <div className="mt-10 border-t border-line pt-4 text-sm text-ink-soft">
          <p className="font-semibold">Bronnen</p>
          <ul className="mt-1 space-y-1">{b.bronnen.map((s) => <li key={s.url}><a href={s.url} className="underline underline-offset-2" rel="noopener">{s.titel}</a></li>)}</ul>
        </div>
      )}
      <Link href="/#kenteken" className="mt-8 inline-block rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep">Bekijk de waarde van uw auto</Link>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}

export default async function Page({ params }: PageProps<"/nieuws/[slug]">) {
  const { slug } = await params;
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <nav className="text-sm text-ink-soft"><Link href="/nieuws" className="underline underline-offset-2">Nieuws</Link></nav>
      <div className="mt-4">
        <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
          <Artikel slug={slug} />
        </Suspense>
      </div>
    </div>
  );
}

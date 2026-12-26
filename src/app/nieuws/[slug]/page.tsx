import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { BERICHTEN, verschenenOp, type Bericht, type Blok } from "@/lib/nieuws";
import { verschenenBerichten } from "@/lib/nieuws-zichtbaar";
import { TekstMetLinks } from "@/components/TekstMetLinks";
import { StartBlok } from "@/components/StartBlok";

export function generateStaticParams() {
  return BERICHTEN.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/nieuws/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const bericht = BERICHTEN.find((x) => x.slug === slug);
  if (!bericht) return {};
  const beeld = bericht.afbeelding
    ? [{ url: bericht.afbeelding.src, width: 1200, height: 630, alt: bericht.afbeelding.alt }]
    : bericht.foto
      ? [{ url: bericht.foto.src, alt: bericht.foto.alt }]
      : undefined;
  return {
    title: bericht.metaTitel,
    description: bericht.metaBeschrijving,
    alternates: { canonical: `/nieuws/${bericht.slug}` },
    openGraph: { url: `/nieuws/${bericht.slug}`, title: bericht.metaTitel, description: bericht.metaBeschrijving, type: "article", images: beeld },
    twitter: beeld ? { card: "summary_large_image", images: beeld.map((x) => x.url) } : undefined,
  };
}

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" });

async function Artikel({ slug }: { slug: string }) {
  await connection();
  const b = BERICHTEN.find((x) => x.slug === slug);
  if (!b || verschenenOp(b) > new Date()) notFound();
  return <Inhoud b={b} />;
}

function BlokWeergave({ blok }: { blok: Blok }) {
  if ("p" in blok) return <p><TekstMetLinks tekst={blok.p} /></p>;
  if ("h" in blok) return <h2 className="font-display pt-4 text-2xl font-bold text-ink">{blok.h}</h2>;
  if ("h3" in blok) return <h3 className="pt-2 text-xl font-bold text-ink">{blok.h3}</h3>;
  if ("ul" in blok) return <ul className="list-disc space-y-1 pl-6">{blok.ul.map((x) => <li key={x}><TekstMetLinks tekst={x} /></li>)}</ul>;
  if ("checklist" in blok)
    return (
      <ul className="checklist">
        {blok.checklist.map(([kern, uitleg]) => <li key={kern}><strong>{kern}:</strong> <TekstMetLinks tekst={uitleg} /></li>)}
      </ul>
    );
  if ("img" in blok)
    return (
      <figure className="py-2">
        {/* SVG-infographics: gewone img, zodat de vector scherp blijft op elk scherm. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* Op smalle schermen niet kleiner dan 600px, anders wordt de tekst in de infographic onleesbaar; dan horizontaal scrollen. */}
        <div className="overflow-x-auto rounded-lg">
          <img src={blok.img} alt={blok.alt} width={blok.breedte} height={blok.hoogte} loading="lazy" decoding="async" className="h-auto w-full min-w-[600px] rounded-lg border border-line" />
        </div>
        {blok.bijschrift && <figcaption className="mt-2 text-sm text-ink-soft">{blok.bijschrift}</figcaption>}
      </figure>
    );
  const [kop, ...rijen] = blok.tabel;
  const uitlijning = (k: number) => (blok.rechts?.includes(k) ? "text-right" : "text-left");
  return (
    <div className="overflow-x-auto">
      <table className="mx-auto w-full max-w-[720px] border-collapse rounded-lg bg-white text-base">
        <thead><tr>{kop.map((c, k) => <th key={k} scope="col" className={`border-b border-line px-3 py-2 font-semibold text-ink ${uitlijning(k)}`}>{c}</th>)}</tr></thead>
        <tbody>{rijen.map((r, j) => <tr key={j} className="border-t border-line first:border-t-0">{r.map((c, k) => <td key={k} className={`px-3 py-2 ${uitlijning(k)}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** Vragen (h3) met antwoorden (p) onder de kop "Veelgestelde vragen", tot de volgende h2. Links worden platte tekst. */
function vraagEnAntwoord(inhoud: Blok[]): [string, string][] {
  const start = inhoud.findIndex((x) => "h" in x && /^veelgestelde vragen$/i.test(x.h));
  if (start < 0) return [];
  const uit: [string, string][] = [];
  for (const blok of inhoud.slice(start + 1)) {
    if ("h" in blok) break;
    if ("h3" in blok) uit.push([blok.h3, ""]);
    else if ("p" in blok && uit.length) {
      const tekst = blok.p.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
      uit[uit.length - 1][1] = (uit[uit.length - 1][1] + " " + tekst).trim();
    }
  }
  return uit.filter(([, a]) => a);
}

function Inhoud({ b }: { b: Bericht }) {
  const url = `https://autowaarderapport.nl/nieuws/${b.slug}`;
  const faq = vraagEnAntwoord(b.inhoud);
  const organisatie = { "@type": "Organization", "@id": "https://autowaarderapport.nl/#organisatie", name: "AutoWaardeRapport", url: "https://autowaarderapport.nl" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        "@id": `${url}#artikel`,
        mainEntityOfPage: url,
        headline: b.titel,
        description: b.metaBeschrijving,
        inLanguage: "nl-NL",
        datePublished: verschenenOp(b).toISOString(),
        dateModified: verschenenOp(b).toISOString(),
        author: organisatie,
        publisher: organisatie,
        ...(b.afbeelding || b.foto ? { image: `https://autowaarderapport.nl${(b.afbeelding ?? b.foto)!.src}` } : {}),
        ...(b.bronnen.length ? { citation: b.bronnen.map((x) => ({ "@type": "CreativeWork", name: x.titel, url: x.url })) } : {}),
      },
      ...(faq.length
        ? [{
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            url,
            inLanguage: "nl-NL",
            isPartOf: { "@id": `${url}#artikel` },
            mainEntity: faq.map(([v, a]) => ({ "@type": "Question", name: v, acceptedAnswer: { "@type": "Answer", text: a } })),
          }]
        : []),
    ],
  };
  return (
    <article>
      <p className="text-sm text-ink-soft">{datum.format(verschenenOp(b))}</p>
      <h1 className="font-display mt-2 text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-tight tracking-tight">{b.titel}</h1>
      {b.foto && (
        <figure className="mt-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-line">
            <Image src={b.foto.src} alt={b.foto.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          {b.foto.credit && (
            <figcaption className="mt-1.5 text-xs text-ink-soft">
              Foto:{" "}
              <a href={`${b.foto.creditUrl}?utm_source=autowaarderapport&utm_medium=referral`} target="_blank" rel="noopener" className="underline underline-offset-2">
                {b.foto.credit}
              </a>{" "}
              via Unsplash
            </figcaption>
          )}
        </figure>
      )}
      <div className="nieuws-inhoud mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
        {b.inhoud.map((blok, i) => <BlokWeergave key={i} blok={blok} />)}
      </div>
      {b.bronnen.length > 0 && (
        <div className="mt-10 border-t border-line pt-4 text-sm text-ink-soft">
          <p className="font-semibold">Bronnen</p>
          <ul className="mt-1 space-y-1">{b.bronnen.map((s) => <li key={s.url}><a href={s.url} className="underline underline-offset-2" rel="noopener">{s.titel}</a></li>)}</ul>
        </div>
      )}
      <StartBlok titel="Wat betekent dit voor uw auto?" tekst="Vul uw kenteken in. U ziet direct de gegevens van de RDW, zoals de datum van eerste toelating, en kiest daarna of u een gratis indicatie of een onderbouwd rapport wilt." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}

export default async function Page({ params }: PageProps<"/nieuws/[slug]">) {
  const { slug } = await params;
  const b = (await verschenenBerichten()).includes(slug) ? BERICHTEN.find((x) => x.slug === slug) : undefined;
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <nav className="text-sm text-ink-soft"><Link href="/nieuws" className="underline underline-offset-2">Nieuws</Link></nav>
      <div className="mt-4">
        {/* Verschenen: vast in de HTML. Nog niet verschenen (of net): per verzoek controleren. */}
        {b ? (
          <Inhoud b={b} />
        ) : (
          <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
            <Artikel slug={slug} />
          </Suspense>
        )}
      </div>
    </div>
  );
}

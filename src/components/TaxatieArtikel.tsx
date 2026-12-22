import type { Metadata } from "next";
import Image from "next/image";
import type { TaxatiePagina } from "@/lib/taxatiePaginas";
import { StartBlok } from "./StartBlok";

const BASIS = "https://autowaarderapport.nl";

export function taxatieMetadata(p: TaxatiePagina): Metadata {
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    alternates: { canonical: p.slug },
    openGraph: { title: p.metaTitle, description: p.excerpt, url: `${BASIS}${p.slug}`, images: [{ url: p.image.src, alt: p.image.alt }] },
  };
}

/** Situatie- en provinciepagina: hero met fotografenvermelding, h1, intro, html-body en FAQ met FAQPage JSON-LD. */
export function TaxatieArtikel({ p }: { p: TaxatiePagina }) {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article>
      <figure className="relative">
        <div className="relative h-[clamp(9rem,24vw,18rem)] w-full">
          <Image src={p.image.src} alt={p.image.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
        <figcaption className="absolute bottom-2 right-3 rounded bg-ink/60 px-2 py-0.5 text-xs text-white">
          Foto:{" "}
          <a href={p.image.creditUrl} target="_blank" rel="noopener" className="underline underline-offset-2">
            {p.image.credit}
          </a>{" "}
          via Unsplash
        </figcaption>
      </figure>
      <div className="mx-auto max-w-3xl px-5 pt-12">
        <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">{p.h1}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/85">{p.intro}</p>
        <StartBlok />
        <div className="taxatie-inhoud mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />
        {p.faq.length > 0 && (
          <section className="mt-12 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-bold">Veelgestelde vragen</h2>
            <div className="mt-4 divide-y divide-line">
              {p.faq.map((f) => (
                <details key={f.q} className="group py-3">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-2 leading-relaxed text-ink/85">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </article>
  );
}

import type { Metadata } from "next";
import { FAQ_GROEPEN } from "@/lib/faq";
import { paginaMetadata } from "@/lib/seo";

export const metadata: Metadata = paginaMetadata(
  "/veelgestelde-vragen",
  "Veelgestelde vragen over autowaarde en taxatie",
  "Antwoorden over dagwaarde, taxatierapporten, verzekering, youngtimerregeling, bijtelling, pseudo-eindheffing en kosten.",
);

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_GROEPEN.flatMap((g) => g.vragen).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold tracking-tight">Veelgestelde vragen</h1>
      <nav aria-label="Onderwerpen" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-eu">
        {FAQ_GROEPEN.map((g) => <a key={g.titel} href={`#${g.titel.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="underline underline-offset-4">{g.titel}</a>)}
      </nav>
      {FAQ_GROEPEN.map((g) => (
        <section key={g.titel} id={g.titel.toLowerCase().replace(/[^a-z]+/g, "-")} className="mt-12 scroll-mt-6">
          <h2 className="font-display text-2xl font-bold">{g.titel}</h2>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {g.vragen.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
                <p className="mt-2 text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}

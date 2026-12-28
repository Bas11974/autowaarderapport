/** Veelgestelde vragen met uitklapbare antwoorden en FAQPage JSON-LD. */
export function FaqBlok({ faq }: { faq: { q: string; a: string }[] }) {
  if (faq.length === 0) return null;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="mt-12 border-t border-line pt-8">
      <h2 className="font-display text-2xl font-bold">Veelgestelde vragen</h2>
      <div className="mt-4 divide-y divide-line">
        {faq.map((f) => (
          <details key={f.q} className="group py-3">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2 leading-relaxed text-ink/85">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </section>
  );
}

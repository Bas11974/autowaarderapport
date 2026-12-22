import { TaxateursRij } from "./Taxateurs";
import { WaardeFlow } from "./WaardeFlow";

/** Feiten van Motorvoertuigentaxaties Nederland (motorvoertuigentaxatiesnederland.nl, gecontroleerd 21-12-2026). */
const VERTROUWEN = [
  ["Gratis starten", "zonder account; u beslist pas na het zien van uw auto"],
  ["Ruim 19.800 voertuigen", "getaxeerd sinds 2016, in heel Nederland"],
  ["VRT en RETM", "ingeschreven taxateurs, erkend door FEHAC"],
] as const;

/**
 * Startblok voor landingspagina's (ook voor advertentieverkeer): direct het kentekenformulier, met vertrouwen erbij.
 * De bezoeker hoeft niet door te klikken naar de homepage om te starten.
 */
export function StartBlok({ titel = "Start met uw kenteken", tekst }: { titel?: string; tekst?: string }) {
  return (
    <section aria-labelledby="start-titel" className="mt-8 rounded-lg border-2 border-ink border-l-[10px] border-l-plate bg-white px-5 py-6 sm:px-7">
      <h2 id="start-titel" className="font-display text-2xl font-bold">
        {titel}
      </h2>
      <p className="mb-5 mt-1 text-ink-soft">
        {tekst ?? "U ziet direct uw auto zoals de RDW hem kent en kiest daarna het rapport dat bij uw situatie past. Starten is gratis."}
      </p>
      <WaardeFlow />
      <div className="mt-6 border-t border-line pt-5">
        <TaxateursRij />
      </div>
      <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        {VERTROUWEN.map(([kop, uitleg]) => (
          <li key={kop} className="flex gap-2">
            <span aria-hidden className="mt-0.5 font-bold text-ok">
              ✓
            </span>
            <span>
              <strong className="font-semibold">{kop}</strong> <span className="text-ink-soft">{uitleg}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

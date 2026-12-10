"use client";

export type Frequentie = "geen" | "week" | "maand";

const OPTIES: [Frequentie, string][] = [
  ["week", "Elke week"],
  ["maand", "Eens per maand"],
  ["geen", "Liever niet"],
];

/** Keuze voor de nieuwsbrief. Staat standaard uit: toestemming moet een actieve keuze zijn. */
export function NieuwsbriefKeuze({ waarde, onKies, naam = "frequentie" }: { waarde: Frequentie; onKies: (f: Frequentie) => void; naam?: string }) {
  return (
    <fieldset>
      <legend className="font-semibold">Nieuws over autowaarde, bijtelling en de youngtimerregeling</legend>
      <p className="text-sm text-ink-soft">Met de nieuwste berichten van onze site. Afmelden kan in elke mail.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {OPTIES.map(([f, label]) => (
          <label
            key={f}
            className={`cursor-pointer rounded-md border px-4 py-2 ${waarde === f ? "border-ink bg-plate/25 font-semibold" : "border-line bg-white hover:bg-mist/60"}`}
          >
            <input type="radio" name={naam} value={f} checked={waarde === f} onChange={() => onKies(f)} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

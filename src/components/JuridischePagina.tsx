export type Artikel = { titel: string; leden: string[] };

export function JuridischePagina({ titel, versie, intro, artikelen }: { titel: string; versie: string; intro: string; artikelen: Artikel[] }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">{titel}</h1>
      <p className="mt-2 text-sm text-ink-soft">{versie}</p>
      <p className="mt-6 text-lg leading-relaxed text-ink/85">{intro}</p>
      <ol className="mt-8 space-y-8">
        {artikelen.map((a, i) => (
          <li key={a.titel}>
            <h2 className="font-display text-xl font-bold">Artikel {i + 1}. {a.titel}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-ink/85">
              {a.leden.map((l) => <li key={l}>{l}</li>)}
            </ol>
          </li>
        ))}
      </ol>
    </article>
  );
}

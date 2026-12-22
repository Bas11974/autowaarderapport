import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { BEELDEN } from "@/lib/beelden";
import { BERICHTEN, verschenenOp, type Bericht } from "@/lib/nieuws";
import { NieuwsbriefAanmelding } from "./NieuwsbriefAanmelding";

/** Beeld per onderwerp: de berichten zelf hebben geen eigen foto. */
const BEELD: Record<Bericht["onderwerp"], (keyof typeof BEELDEN)[]> = {
  youngtimer: ["youngtimer", "polder", "bijtelling"],
  bijtelling: ["bijtelling", "youngtimer", "portaal"],
  "pseudo-eindheffing": ["pseudoEindheffing", "portaal", "bijtelling"],
  greentimer: ["greentimer"],
  elektrisch: ["greentimer"],
  taxatie: ["taxateur", "fotoTelefoon", "garage"],
  verzekering: ["oldtimer", "garage", "overOns"],
  bpm: ["bpm"],
  wegenbelasting: ["oldtimerAlt", "oldtimer", "polder"],
};

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" });

/** De drie nieuwste berichten met foto, plus aanmelden voor de nieuwsbrief. Onderaan de homepage. */
export async function LaatsteNieuws() {
  await connection();
  const nu = new Date();
  const drie = BERICHTEN.filter((b) => verschenenOp(b) <= nu)
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .slice(0, 3);
  if (!drie.length) return null;
  const gebruikt = new Set<string>();
  return (
    <section aria-labelledby="nieuws-titel" className="mx-auto max-w-6xl px-5 pt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="nieuws-titel" className="font-display text-3xl font-bold">
          Nieuws over autowaarde, bijtelling en youngtimers
        </h2>
        <Link href="/nieuws" className="font-semibold text-eu underline underline-offset-4">
          Al het nieuws
        </Link>
      </div>
      <ul className="mt-8 grid gap-8 md:grid-cols-3">
        {drie.map((b) => {
          // Geen twee keer dezelfde foto naast elkaar.
          const sleutel = BEELD[b.onderwerp].find((k) => !gebruikt.has(k)) ?? BEELD[b.onderwerp][0];
          gebruikt.add(sleutel);
          const beeld = b.foto ?? BEELDEN[sleutel];
          return (
            <li key={b.slug} className="group">
              <Link href={`/nieuws/${b.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
                  <Image
                    src={beeld.src}
                    alt=""
                    fill
                    placeholder={b.foto ? "empty" : "blur"}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-4 text-sm text-ink-soft">{datum.format(verschenenOp(b))}</p>
                <h3 className="mt-1 font-display text-xl font-bold leading-snug group-hover:underline">{b.titel}</h3>
                <p className="mt-2 text-ink-soft">{b.excerpt}</p>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-12 rounded-lg border-2 border-ink border-l-[10px] border-l-plate bg-white px-6 py-6 md:flex md:items-start md:gap-10">
        <div className="md:max-w-sm">
          <h3 className="font-display text-2xl font-bold">Dit nieuws in uw mailbox</h3>
          <p className="mt-1 text-ink-soft">
            Wijzigingen in de youngtimerregeling, bijtelling en taxatieregels. Kies zelf of u de nieuwsbrief elke week of eens per
            maand ontvangt.
          </p>
        </div>
        <div className="mt-4 flex-1 md:mt-0">
          <NieuwsbriefAanmelding />
        </div>
      </div>
    </section>
  );
}

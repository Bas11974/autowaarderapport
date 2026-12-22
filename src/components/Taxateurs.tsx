import Image from "next/image";
import Link from "next/link";

/** De vijf taxateurs van Motorvoertuigentaxaties Nederland (foto's aangeleverd door Bas op 21-12-2026). */
export const TEAMFOTOS = [
  { naam: "Christiaan de Klerk", foto: "/team/christiaan-de-klerk.webp" },
  { naam: "Jeroen van den Broek", foto: "/team/jeroen-van-den-broek.webp" },
  { naam: "Jeroen Lambalk", foto: "/team/jeroen-lambalk.webp" },
  { naam: "Chris van Schoonhoven", foto: "/team/chris-van-schoonhoven.webp" },
  { naam: "Joël Verstrate", foto: "/team/joel-verstrate.webp" },
] as const;

/** Rij met de gezichten van de taxateurs en wie het rapport ondertekent. */
export function TaxateursRij({ donker = false }: { donker?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ul className="flex -space-x-3" aria-label="Onze taxateurs">
        {TEAMFOTOS.map((t) => (
          <li key={t.naam}>
            <Image
              src={t.foto}
              alt={t.naam}
              title={t.naam}
              width={44}
              height={44}
              className={`h-11 w-11 rounded-full border-2 object-cover ${donker ? "border-ink" : "border-white"}`}
            />
          </li>
        ))}
      </ul>
      <p className={`text-sm leading-snug ${donker ? "text-ink" : "text-ink-soft"}`}>
        Ondertekende rapporten komen van de{" "}
        <Link href="/taxateurs/mtn" className="font-semibold text-ink underline underline-offset-2">
          beëdigde taxateurs van MTN
        </Link>
        .<br className="hidden sm:inline" /> Zelf liefhebbers: ze restaureren, rijden en kopen klassiekers.
      </p>
    </div>
  );
}

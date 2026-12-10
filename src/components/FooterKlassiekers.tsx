import Link from "next/link";
import { populaireKlassiekers } from "@/lib/populair";

/** Footerkolom met de acht modellen die het meest op kenteken staan, plus een link naar de hele ranglijst. */
export async function FooterKlassiekers() {
  const { lijst } = await populaireKlassiekers();
  return (
    <div>
      <p className="font-semibold">Populaire klassiekers</p>
      <ul className="mt-3 space-y-2 text-sm text-mist/80">
        {lijst.slice(0, 8).map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="hover:text-white">
              {p.naam}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/klassiekers" className="font-semibold hover:text-white">
            Alle klassiekers
          </Link>
        </li>
      </ul>
    </div>
  );
}

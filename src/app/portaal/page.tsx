import type { Metadata } from "next";
import Link from "next/link";
import { InhoudPagina } from "@/components/InhoudPagina";
import { PAGINAS } from "@/lib/paginas";

const P = PAGINAS.find((p) => p.pad === "portaal")!;
export const metadata: Metadata = { title: P.metaTitel, description: P.beschrijving };

const STAPPEN = [
  ["U meldt zich aan", "Met uw naam, kantoor en zakelijk e-mailadres. U logt in met een link in uw mail, zonder wachtwoord."],
  ["U nodigt uw klant uit", "Met naam, e-mailadres en kenteken. U kiest of uw klant een taxatie op locatie of een waarderapport nodig heeft."],
  ["Uw klant plant zelf", "Uw klant krijgt een persoonlijke link, vult postcode en voorkeur in en betaalt zelf. U hoeft niets te regelen."],
  ["U volgt de status", "In het portaal ziet u per klant of de afspraak gepland en uitgevoerd is."],
];

export default function Page() {
  return (
    <InhoudPagina pagina={P}>
      <p className="mt-4">
        Heeft u al een account?{" "}
        <Link href="/inloggen?doel=portaal" className="text-eu underline underline-offset-4">
          Log in
        </Link>
      </p>
      <h2 className="mt-14 font-display text-2xl font-bold">Zo werkt het</h2>
      <ol className="mt-4 space-y-5">
        {STAPPEN.map(([t, u], i) => (
          <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display font-bold text-white">{i + 1}</span>
            <span>
              <span className="block text-lg font-semibold">{t}</span>
              <span className="block text-ink-soft">{u}</span>
            </span>
          </li>
        ))}
      </ol>
    </InhoudPagina>
  );
}

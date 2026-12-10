import type { Metadata } from "next";
import Link from "next/link";
import { AanmeldFormulier } from "@/components/Formulieren";

export const metadata: Metadata = {
  title: "Aanmelden voor het taxatieportaal",
  description: "Meld u gratis aan als accountant, boekhouder, adviseur of dealer en nodig klanten uit voor een taxatie.",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Aanmelden voor het portaal</h1>
      <p className="mb-6 mt-3 text-lg text-ink-soft">
        Gratis, zonder abonnement. U nodigt uw klanten uit en volgt elke aanvraag in het portaal.
      </p>
      <AanmeldFormulier />
      <p className="mt-5">
        Al aangemeld?{" "}
        <Link href="/inloggen?doel=portaal" className="text-eu underline underline-offset-4">
          Log in
        </Link>
      </p>
    </div>
  );
}

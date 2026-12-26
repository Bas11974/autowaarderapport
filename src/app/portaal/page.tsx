import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AanmeldFormulier } from "@/components/Formulieren";
import { PAGINAS } from "@/lib/paginas";
import { paginaMetadata } from "@/lib/seo";
import { bijUitgebreid } from "@/lib/aanbod";

const P = PAGINAS.find((p) => p.pad === "portaal")!;
export const metadata: Metadata = paginaMetadata(`/${P.pad}`, P.metaTitel, P.beschrijving);

const PROBLEEM: [string, string][] = [
  ["Een schatting overtuigt niet", "Een advertentieprijs of een bedrag uit het hoofd is lastig te onderbouwen als de Belastingdienst of een verzekeraar ernaar vraagt."],
  ["U wordt tussenpersoon", "U zoekt een taxateur, mailt heen en weer over kenteken en afspraak en moet er zelf achteraan."],
  ["Het dossier blijft liggen", "Zolang de waarde ontbreekt, kunt u de aangifte, de overdracht of de verkoop niet afronden."],
];

const OPLOSSING: [string, string][] = [
  ["Eén uitnodiging", "U vult naam, e-mailadres en kenteken in en kiest wat uw klant nodig heeft."],
  ["Uw klant regelt het zelf", "Hij krijgt een persoonlijke link, vult zijn gegevens aan en geeft zijn voorkeur door. Betalen doet hij rechtstreeks aan ons."],
  ["Wij doen de opvolging", "Wij nemen contact op met uw klant. U hoeft geen taxateur te zoeken of afspraken te plannen."],
  ["U houdt overzicht", "U krijgt een e-mail zodra uw klant zijn gegevens heeft ingevuld en volgt de status in het portaal."],
];

const VOOR_WIE: { titel: string; tekst: string; href: string; link: string }[] = [
  { titel: "Accountants en boekhouders", tekst: "Voor een auto die van de zaak naar privé gaat of andersom, en voor de waarde in het economisch verkeer van een youngtimer.", href: "/taxatie/belastingdienst", link: "Taxatie voor de Belastingdienst" },
  { titel: "Belastingadviseurs", tekst: "Voor de onderbouwing bij bijtelling, een erfenis of een verdeling.", href: "/youngtimerregeling", link: "Over de youngtimerregeling" },
  { titel: "Autodealers", tekst: "Voor kopers die hun klassieker of youngtimer op taxatiewaarde willen verzekeren.", href: "/taxatie/verzekering", link: "Taxatie voor de verzekering" },
];

const STAPPEN: [string, string][] = [
  ["Meld u aan", "Vul het formulier op deze pagina in. Een wachtwoord is niet nodig."],
  ["Open de link in uw e-mail", "Daarmee bent u direct ingelogd in het portaal."],
  ["Nodig uw eerste klant uit", "Uw klant ontvangt meteen een e-mail met zijn persoonlijke link."],
];

const VRAGEN: [string, string][] = [
  ["Wat kost het mij?", "Niets. Aanmelden is gratis, er is geen abonnement en u zit nergens aan vast. Uw klant betaalt de taxatie of het rapport."],
  ["Wat kan mijn klant krijgen?", bijUitgebreid("Een taxatie op locatie, een uitgebreid waarderapport dat door een taxateur is ondertekend, of een online waarderapport.", "Een taxatie op locatie met een ondertekend rapport, of een online waarderapport.")],
  ["Wie voert de taxatie uit?", "Taxateurs die zijn ingeschreven bij VRT en RETM en erkend door de FEHAC. Zij werken in heel Nederland."],
  ["Ontvang ik het rapport ook?", "Het rapport gaat naar uw klant. Heeft u het nodig voor uw dossier, vraag uw klant dan om het met u te delen."],
  ["Mag ik de gegevens van mijn klant doorgeven?", "Vertel uw klant vooraf dat u hem uitnodigt. Wij gebruiken zijn gegevens alleen voor deze aanvraag."],
];

const knop = "inline-block rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep";
const link = "text-eu underline underline-offset-4";
const kop = "font-display text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold tracking-tight";

export default function Page() {
  return (
    <article>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-semibold text-ink-soft">Voor accountants, adviseurs en autodealers</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">{P.titel}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/85">
            Heeft uw klant een onderbouwde waarde van zijn auto nodig? Nodig hem uit via het portaal. Hij regelt en betaalt de taxatie zelf, u volgt de status.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#aanmelden" className={knop}>Meld u gratis aan</a>
            <Link href="/inloggen?doel=portaal" className={link}>Al een account? Log in</Link>
          </div>
        </div>
        <Image src={P.beeld.src} alt={P.beeld.alt} priority placeholder="blur" sizes="(min-width: 1024px) 480px, 100vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
      </div>

      <section className="mx-auto mt-16 max-w-6xl px-5" aria-labelledby="probleem">
        <h2 id="probleem" className={kop}>Uw klant heeft een autowaarde nodig. En dan?</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {PROBLEEM.map(([t, u]) => (
            <li key={t} className="rounded-lg border border-line bg-white p-6">
              <h3 className="font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-ink/85">{u}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-y border-line bg-white py-14" aria-labelledby="oplossing">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="oplossing" className={kop}>Eén uitnodiging, de rest regelen wij met uw klant</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {OPLOSSING.map(([t, u]) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="font-bold text-ok">✓</span>
                <span>
                  <strong className="block text-lg">{t}</strong>
                  <span className="text-ink/85">{u}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5" aria-labelledby="voorwie">
        <h2 id="voorwie" className={kop}>Wanneer gebruikt u het?</h2>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {VOOR_WIE.map((v) => (
            <li key={v.titel} className="border-t-4 border-plate pt-4">
              <h3 className="font-display text-xl font-bold">{v.titel}</h3>
              <p className="mt-2 text-ink/85">{v.tekst}</p>
              <Link href={v.href} className={`mt-3 inline-block ${link}`}>{v.link}</Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto mt-16 grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <section aria-labelledby="stappen">
          <h2 id="stappen" className={kop}>Zo meldt u zich aan</h2>
          <ol className="mt-6 space-y-5">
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
          <p className="mt-8 text-ink/85">
            Liever eerst overleggen? Mail naar{" "}
            <a href="mailto:info@autowaarderapport.nl" className={link}>info@autowaarderapport.nl</a>.
          </p>
        </section>
        <section id="aanmelden" aria-label="Aanmelden voor het portaal" className="scroll-mt-6">
          <AanmeldFormulier />
        </section>
      </div>

      <section className="mx-auto mt-16 max-w-3xl px-5" aria-labelledby="vragen">
        <h2 id="vragen" className={kop}>Veelgestelde vragen</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {VRAGEN.map(([v, a]) => (
            <details key={v} className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">{v}</summary>
              <p className="mt-2 text-ink/85">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}

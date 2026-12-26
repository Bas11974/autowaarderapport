import { Prijs } from "@/components/Prijs";
import { OP_LOCATIE_VANAF_EX } from "@/lib/tarieven";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ReviewFormulier } from "@/components/Formulieren";
import { BEELDEN } from "@/lib/beelden";
import { reviewsVoor } from "@/lib/opslag";
import { ACTIEVE_TAXATEURS, ERKENNING_UITLEG, euroPrijs, taxateurOpId, type Taxateur } from "@/lib/taxateurs";
import { paginaMetadata } from "@/lib/seo";
import { bijUitgebreid, UITGEBREID_TE_KOOP } from "@/lib/aanbod";

/**
 * Over ons: de pagina van Motorvoertuigentaxaties Nederland, de taxateurs achter AutoWaardeRapport.
 * Bron van de feiten: motorvoertuigentaxatiesnederland.nl (home en over-ons), bekeken op 28 november 2026.
 * Andere taxateurs zijn inactief en geven een 404.
 */

export function generateStaticParams() {
  return ACTIEVE_TAXATEURS.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/taxateurs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = taxateurOpId(id);
  if (!t) return {};
  return paginaMetadata(
    `/taxateurs/${t.id}`,
    `Over ons: ${t.naam}, beëdigde taxateurs sinds 2016`,
    "Motorvoertuigentaxaties Nederland taxeert sinds 2016 klassiekers, youngtimers, campers en motoren in heel Nederland. FEHAC-erkend en RETM-gecertificeerd, met notarieel beëdigde taxateurs die bij u langskomen.",
  );
}

const TAXATEURS_TEAM: { naam: string; tekst: string; foto: string }[] = [
  {
    naam: "Christiaan de Klerk",
    foto: "/team/christiaan-de-klerk.webp",
    tekst:
      "Hbo-opleiding Automotive en IVA Driebergen. Meer dan 35 jaar ervaring in sales- en managementfuncties in het klassieke, premium- en luxesegment. Helpt ook bij de aankoop en verkoop van klassiekers.",
  },
  {
    naam: "Jeroen van den Broek",
    foto: "/team/jeroen-van-den-broek.webp",
    tekst:
      "Hbo-opleiding aan de IVA en ongeveer 25 jaar ervaring in autobedrijven; nu actief in coaching en training aan de IVA. Restaureerde Engelse klassiekers, rijdt rally's en taxeert een breed scala aan merken.",
  },
  {
    naam: "Jeroen Lambalk",
    foto: "/team/jeroen-lambalk.webp",
    tekst:
      "Meer dan 40 jaar bij een Italiaanse importeur, de laatste 12 jaar als Used Cars Manager. Specialist in klassieke Fiat, Alfa Romeo en Jeep. Actief in Noord- en Zuid-Holland en de omgeving van Amsterdam.",
  },
  {
    naam: "Chris van Schoonhoven",
    foto: "/team/chris-van-schoonhoven.webp",
    tekst: "IVA-opleiding en ongeveer 25 jaar werkervaring in de autobranche. Verzorgt ook BPM-taxaties bij import.",
  },
  {
    naam: "Joël Verstrate",
    foto: "/team/joel-verstrate.webp",
    tekst:
      "HTS Autotechniek in Apeldoorn en ruim 15 jaar test- en ontwikkelingsingenieur bij Ford. Sinds 2015 fulltime taxateur van oldtimers, youngtimers en bijzondere sportwagens. Taxeert ook campers en motoren.",
  },
];

const WAT_WIJ_TAXEREN: [string, string][] = [
  ["Auto's", "Oldtimers, youngtimers, klassiekers, exclusieve auto's, sportwagens en gemodificeerde auto's."],
  ["Campers", "Van buscamper en zelfbouw tot alkoof, half- en volintegraal, vrachtwagen- en expeditiecamper."],
  ["Motoren en brommers", "Klassieke motoren, sportmotoren, custombikes en klassieke brommers en scooters."],
  ["Bijzondere voertuigen", "Ook vooroorlogse voertuigen, tractoren en vrachtwagens."],
];

const SOORTEN: [string, string][] = [
  ["Taxatie voor de verzekering", "Voor een verzekering op basis van een vaste, afgesproken waarde."],
  ["WEV-taxatie", "Voor de bijtelling van een youngtimer van de zaak: de waarde in het economisch verkeer, onderbouwd voor de Belastingdienst."],
  ["BPM-taxatie bij import", "Voor de BPM-aangifte van een geïmporteerde gebruikte auto."],
  ["Waardebepaling", "Bij verkoop, aankoop, erfenis, scheiding of schade."],
];

function Sterren({ score }: { score: number }) {
  return (
    <span className="relative inline-block font-bold tracking-wider text-line" aria-hidden="true">
      ★★★★★
      <span className="absolute inset-0 overflow-hidden text-plate-deep" style={{ width: `${(score / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

async function EigenReviews({ t, searchParams }: { t: Taxateur; searchParams: PageProps<"/taxateurs/[id]">["searchParams"] }) {
  await connection();
  const [reviews, sp] = await Promise.all([reviewsVoor(t.id), searchParams]);
  const gem = reviews.length ? reviews.reduce((s, r) => s + r.score, 0) / reviews.length : null;
  return (
    <>
      {sp.review === "bevestigd" && (
        <p role="status" className="mb-5 rounded-md border border-ok/40 bg-white px-4 py-3">
          Dank u wel. Uw review is bevestigd. Wij bekijken hem zo snel mogelijk en plaatsen hem daarna hier.
        </p>
      )}
      {reviews.length === 0 ? (
        <p className="text-ink-soft">Er staan hier nog geen reviews. Bent u klant geweest? Deel dan hieronder uw ervaring.</p>
      ) : (
        <>
          <p className="flex flex-wrap items-center gap-2">
            <Sterren score={gem!} />
            <span className="font-semibold">{gem!.toLocaleString("nl-NL", { maximumFractionDigits: 1 })} van 5</span>
            <span className="text-ink-soft">
              op basis van {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </span>
          </p>
          <ul className="mt-4 space-y-4">
            {reviews.map((r) => (
              <li key={r.id} className="rounded-lg border border-line bg-white px-5 py-4">
                <p className="flex flex-wrap items-center gap-2">
                  <Sterren score={r.score} />
                  <span className="sr-only">{r.score} van 5</span>
                  <span className="font-semibold">{r.naam}</span>
                  {r.plaats && <span className="text-ink-soft">uit {r.plaats}</span>}
                  <span className="text-sm text-ink-soft">
                    {new Date(r.aangemaakt_op).toLocaleDateString("nl-NL", { month: "long", year: "numeric", timeZone: "Europe/Amsterdam" })}
                  </span>
                </p>
                <p className="mt-2 whitespace-pre-line">{r.tekst}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export default async function Page({ params, searchParams }: PageProps<"/taxateurs/[id]">) {
  const { id } = await params;
  const t = taxateurOpId(id);
  if (!t) notFound();
  const b = BEELDEN.overOns;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: t.naam,
    url: t.url,
    foundingDate: "2016",
    areaServed: "NL",
    telephone: "+31651389342",
    email: "info@mvtn.nl",
    knowsAbout: ["Taxatie oldtimer", "Taxatie youngtimer", "WEV-taxatie", "Taxatie camper", "Taxatie motor", "BPM-taxatie"],
    employee: TAXATEURS_TEAM.map((m) => ({ "@type": "Person", name: m.naam, jobTitle: "Taxateur", image: `https://autowaarderapport.nl${m.foto}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Image
        src={b.src}
        alt={b.alt}
        priority
        placeholder="blur"
        sizes="100vw"
        className="h-[clamp(12rem,30vw,22rem)] w-full object-cover"
        style={{ objectPosition: b.positie ?? "center" }}
      />
      <div className="mx-auto max-w-5xl px-5 pt-8">
        <nav aria-label="Kruimelpad" className="text-sm text-ink-soft">
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>{" "}
          / Over ons
        </nav>

        <header className="mt-5">
          <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight">Over ons</h1>
          <p className="mt-3 text-lg text-ink-soft">{t.naam}: beëdigde taxateurs voor klassiekers, youngtimers, campers en motoren, sinds 2016.</p>
        </header>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_18rem]">
          <div>
            <div className="max-w-2xl space-y-4 text-lg">
              <p>
                {t.naam} is in 2016 opgericht door liefhebbers van klassieke voertuigen. Inmiddels zijn wij een landelijke taxatiedienst met vijf
                beëdigde taxateurs, die samen meer dan 19.800 voertuigen hebben getaxeerd: van Porsche 911, Ferrari en Jaguar E-Type tot Volkswagen
                Kever, Citroën 2CV, Land Rover en campers.
              </p>
              <p>
                AutoWaardeRapport is onze online dienst. Hier vraagt u een dagwaarde of een online waarderapport aan{bijUitgebreid(", of een uitgebreid waarderapport dat door een van onze taxateurs wordt gecontroleerd en ondertekend", "")}. Wilt u liever dat een taxateur bij u langskomt? Dat kan in heel
                Nederland.
              </p>
            </div>

            <section aria-labelledby="erkenningen" className="mt-10">
              <h2 id="erkenningen" className="font-display text-2xl font-bold">
                Erkend en beëdigd
              </h2>
              <ul className="mt-3 space-y-3">
                {t.erkenningen.map((e) => (
                  <li key={e} className="border-l-4 border-plate pl-3">
                    <span className="font-semibold">{e}</span>
                    <span className="block text-ink-soft">{ERKENNING_UITLEG[e]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-ink-soft">
                Onze rapporten worden gebruikt bij verzekeraars zoals Allianz, ANWB, a.s.r., Centraal Beheer, Interpolis en Nationale-Nederlanden, en
                door banken, curatoren, bewindvoerders en de Belastingdienst. Of een rapport wordt geaccepteerd, bepaalt uw verzekeraar of de
                Belastingdienst zelf. Vraag dat bij twijfel vooraf na.
              </p>
            </section>

            <section aria-labelledby="team" className="mt-10">
              <h2 id="team" className="font-display text-2xl font-bold">
                Onze taxateurs
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {TAXATEURS_TEAM.map((m) => (
                  <li key={m.naam} className="flex gap-4 rounded-lg border border-line bg-white px-5 py-4">
                    <Image
                      src={m.foto}
                      alt={`Taxateur ${m.naam}`}
                      width={96}
                      height={96}
                      className="h-20 w-20 shrink-0 rounded-full object-cover sm:h-24 sm:w-24"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold">{m.naam}</h3>
                      <p className="mt-1 text-ink-soft">{m.tekst}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="wat" className="mt-10">
              <h2 id="wat" className="font-display text-2xl font-bold">
                Wat wij taxeren
              </h2>
              <dl className="mt-3 border-b border-line">
                {WAT_WIJ_TAXEREN.map(([k, v]) => (
                  <div key={k} className="border-t border-line py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <dt className="font-semibold">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-6 font-semibold">Soorten taxaties</h3>
              <ul className="mt-2 space-y-2">
                {SOORTEN.map(([k, v]) => (
                  <li key={k}>
                    <span className="font-medium">{k}.</span> <span className="text-ink-soft">{v}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="werkwijze" className="mt-10">
              <h2 id="werkwijze" className="font-display text-2xl font-bold">
                Zo werkt het
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                <li>Vul uw kenteken in en kies het rapport dat bij uw situatie past.</li>
                {UITGEBREID_TE_KOOP && (
                  <li>Voor een uitgebreid waarderapport beantwoordt u vragen over de auto en uploadt u foto&apos;s. Een van onze taxateurs beoordeelt alles en ondertekent het rapport.</li>
                )}
                <li>Voor een taxatie op locatie geeft u uw postcode en voorkeursdag op. Een taxateur neemt contact met u op voor de afspraak en komt bij u langs.</li>
              </ol>
              <table className="mt-6 w-full border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Dienst
                    </th>
                    <th scope="col" className="py-2 text-right font-semibold">
                      Prijs
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.prijzen.map((p) => (
                    <tr key={p.omschrijving} className="border-b border-line">
                      <td className="py-2.5 pr-4">{p.omschrijving.replace(" via AutoWaardeRapport", "")}</td>
                      <td className="whitespace-nowrap py-2.5 text-right font-medium">{p.bedrag === undefined ? "Op aanvraag" : t.id === "mtn" && p.btw === "excl" ? <Prijs ex={p.bedrag} vanaf={p.vanaf} /> : euroPrijs(p)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section aria-labelledby="reviews" className="mt-10">
              <h2 id="reviews" className="font-display text-2xl font-bold">
                Reviews
              </h2>
              <div className="mt-3">
                <Suspense fallback={<p className="text-ink-soft">Reviews laden…</p>}>
                  <EigenReviews t={t} searchParams={searchParams} />
                </Suspense>
              </div>
              <details className="mt-6">
                <summary className="cursor-pointer rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-white">Schrijf een review</summary>
                <div className="mt-4">
                  <ReviewFormulier taxateur={t.id} naam={t.naam} />
                </div>
              </details>
              <p className="mt-3 text-sm text-ink-soft">
                Wij plaatsen alleen reviews die per e-mail zijn bevestigd en door ons zijn gelezen. Wij passen reviews niet aan en verwijderen alleen
                reviews die beledigend zijn of niet over een eigen ervaring gaan.
              </p>
            </section>

            <section aria-labelledby="contact" className="mt-10 border-t border-line pt-6">
              <h2 id="contact" className="font-display text-2xl font-bold">
                Contact
              </h2>
              <p className="mt-2">
                Vragen over een rapport of een bestelling: mail naar{" "}
                <a href="mailto:info@autowaarderapport.nl" className="text-eu underline underline-offset-4">
                  info@autowaarderapport.nl
                </a>
                .
              </p>
              <p className="mt-2">
                Rechtstreeks een taxateur spreken: bel{" "}
                <a href="tel:+31651389342" className="text-eu underline underline-offset-4">
                  06 51 38 93 42
                </a>{" "}
                of mail naar{" "}
                <a href="mailto:info@mvtn.nl" className="text-eu underline underline-offset-4">
                  info@mvtn.nl
                </a>{" "}
                (maandag tot en met vrijdag, 9.00 tot 18.00 uur). Meer informatie vindt u op{" "}
                <a href={t.url} target="_blank" rel="noopener" className="text-eu underline underline-offset-4">
                  motorvoertuigentaxatiesnederland.nl
                </a>
                .
              </p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-lg border border-line bg-white px-5 py-5">
              <p className="text-sm text-ink-soft">Online waarderapport</p>
              <p className="font-display text-2xl font-bold">{t.id === "mtn" && t.prijsVanaf ? <Prijs ex={t.prijsVanaf} vanaf /> : t.prijsVanaf ? `vanaf € ${t.prijsVanaf.toLocaleString("nl-NL")}` : "Op aanvraag"}</p>
              <Link
                href="/#kenteken"
                className="mt-4 block rounded-md bg-plate px-5 py-3 text-center font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep"
              >
                Taxatie aanvragen
              </Link>
              <p className="mt-3 text-sm text-ink-soft">Taxatie op locatie in heel Nederland, <Prijs ex={OP_LOCATIE_VANAF_EX} vanaf />.</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

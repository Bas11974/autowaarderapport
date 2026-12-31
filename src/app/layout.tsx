import { MeetContact } from "@/components/Meting";
import { Analytics } from "@vercel/analytics/next";
import { GRATIS_NAAM } from "@/lib/gratis-rapport";
import { CookieInstellingenKnop, CookieToestemming } from "@/components/CookieToestemming";
import { NieuwsbriefAanmelding } from "@/components/NieuwsbriefAanmelding";
import { WhatsAppIcoon, WhatsAppKnop, WHATSAPP_URL } from "@/components/WhatsAppKnop";
import { KentekenBalk } from "@/components/KentekenBalk";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { MobielMenu } from "@/components/MobielMenu";
import { FooterKlassiekers } from "@/components/FooterKlassiekers";
import { footerRegio, footerTaxaties } from "@/lib/taxatiePaginas";
import { Suspense } from "react";
import { BtwSchakelaar, btwScript } from "@/components/BtwSchakelaar";
import { BTW_STANDAARD } from "@/lib/tarieven";
import { organisatieLd } from "@/lib/organisatie-ld";
import "./globals.css";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

const display = localFont({
  src: "../fonts/archivo.woff2",
  variable: "--font-display",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const body = localFont({
  src: "../fonts/public-sans.woff2",
  variable: "--font-body",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://autowaarderapport.nl"),
  title: {
    default: "Wat is mijn auto waard? Waarderapport en taxatie op kenteken | AutoWaardeRapport",
    template: "%s | AutoWaardeRapport",
  },
  description:
    `Vul uw kenteken in en zie direct uw auto zoals de RDW hem kent. ${GRATIS_NAAM}, online waarderapport of taxatie door een beëdigd taxateur.`,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" data-btw={BTW_STANDAARD} suppressHydrationWarning className={`${display.variable} ${body.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: btwScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisatieLd) }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
      </head>
      <body className="flex min-h-screen flex-col pb-[var(--kentekenbalk,0px)]">
        <header className="relative border-b border-line bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
            <Link href="/" aria-label="AutoWaardeRapport, naar de homepage" className="shrink-0">
              <Image
                src="/logo/autowaarderapport-horizontaal.svg"
                alt="AutoWaardeRapport"
                width={980}
                height={190}
                priority
                unoptimized
                className="h-10 w-auto sm:h-14"
              />
            </Link>
            <nav aria-label="Hoofdmenu" className="hidden gap-6 text-[0.95rem] text-ink-soft md:flex">
              <Link href="/#rapporten" className="hover:text-ink">Rapporten</Link>
              <Link href="/taxateurs/mtn" className="hover:text-ink">Over ons</Link>
              <Link href="/youngtimerregeling" className="hover:text-ink">Youngtimerregeling</Link>
              <Link href="/nieuws" className="hover:text-ink">Nieuws</Link>
            </nav>
            <MobielMenu />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="mt-24 bg-ink text-mist">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            <div>
              <Image
                src="/logo/autowaarderapport-horizontaal-wit.svg"
                alt="AutoWaardeRapport"
                width={980}
                height={190}
                unoptimized
                className="h-10 w-auto"
              />
              <address className="mt-2 text-sm not-italic leading-relaxed text-mist/70">
                Een dienst van Oude Luttikhuys BV
                <br />
                Blekerstraat 174, 7513 DZ Enschede
                <br />
                KvK 08122060
                <br />
                Btw NL814032400B02
              </address>
              <p className="mt-4 space-y-1 text-sm">
                <a href="mailto:info@autowaarderapport.nl" className="block hover:text-plate">info@autowaarderapport.nl</a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-plate">
                  <WhatsAppIcoon className="h-4 w-4" /> WhatsApp +31 6 14991488
                </a>
              </p>
              <CookieInstellingenKnop className="mt-3 text-sm text-mist/70 underline hover:text-white" />
            </div>
            <FooterKolom
              titel="Rapporten"
              links={[
                ["/dagwaarde-rapport", GRATIS_NAAM],
                ["/waarderapport", "Online waarderapport"],
                ["/inruilwaarde-auto", "Inruilwaarde auto"],
                ...(UITGEBREID_TE_KOOP ? ([["/uitgebreid-waarderapport", "Uitgebreid waarderapport"]] as [string, string][]) : []),
                ...(UITGEBREID_TE_KOOP ? ([["/fotos-voor-taxatie", "Foto's maken voor uw rapport"]] as [string, string][]) : []),
                ["/voorbereiding-taxatie", "Voorbereiden op uw taxatie"],
              ]}
            />
            <FooterKolom
              titel="Regelingen"
              links={[
                ["/youngtimerregeling", "Youngtimerregeling"],
                ["/bijtelling", "Bijtelling"],
                ["/pseudo-eindheffing", "Pseudo-eindheffing"],
                ["/greentimer", "Greentimer"],
                ["/nieuws", "Nieuws"],
              ]}
            />
            <FooterKolom
              titel="Over ons"
              links={[
                ["/taxateurs/mtn", "Over ons"],
                ["/veelgestelde-vragen", "Veelgestelde vragen"],
                ["/dagwaarde", "Dagwaarde per model"],
                ["/portaal", "Voor professionals"],
                ["/inloggen?doel=portaal", "Inloggen professionals"],
                ["/voorwaarden", "Voorwaarden"],
                ["/privacy", "Privacy"],
              ]}
            />
            <div>
              <FooterKolom titel="Taxaties" links={footerTaxaties.map((l) => [l.href, l.label])} />
              <ul className="mt-4 space-y-2 border-t border-mist/15 pt-4 text-sm text-mist/80">
                {footerRegio.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <Suspense fallback={null}>
              <FooterKlassiekers />
            </Suspense>
          </div>
          <div className="border-t border-mist/15">
            <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-10 pt-10 md:grid-cols-[1fr_1.2fr] md:items-start md:pb-12">
              <div>
                <p className="font-display text-lg font-bold">De nieuwsbrief</p>
                <p className="mt-1 max-w-md text-sm text-mist/70">
                  Het laatste over autowaarde, bijtelling, pseudo-eindheffing en de youngtimerregeling. Elke week of eens per maand, zoals u wilt.
                </p>
              </div>
              <NieuwsbriefAanmelding donker />
            </div>
          </div>
          <div className="border-t border-mist/15">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 pb-28 pt-6 text-sm text-mist/70 md:pb-8">
              <span>Prijzen tonen</span>
              <BtwSchakelaar donker />
              <span>Bij het afrekenen betaalt u het bedrag inclusief 21% btw.</span>
            </div>
          </div>
        </footer>
        <WhatsAppKnop />
        <Suspense fallback={null}>
          <KentekenBalk />
        </Suspense>
        <CookieToestemming />
        <MeetContact />
        <Analytics />
      </body>
    </html>
  );
}

function FooterKolom({ titel, links }: { titel: string; links: [string, string][] }) {
  return (
    <div>
      <p className="font-semibold">{titel}</p>
      <ul className="mt-3 space-y-2 text-sm text-mist/80">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="hover:text-white">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

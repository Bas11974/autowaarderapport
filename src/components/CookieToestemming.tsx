"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

// Google Tag Manager-container (GTM-...) of GA4-meet-ID (G-...). Niet geheim.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-GTLB3W0M4J";
const IS_GTM = GA_ID.startsWith("GTM-");
const SLEUTEL = "awr_cookies";
const OPEN_EVENT = "awr-cookie-instellingen";

type Keuze = "ja" | "nee" | null;

function leesKeuze(): Keuze {
  try {
    const w = window.localStorage.getItem(SLEUTEL);
    return w === "ja" || w === "nee" ? w : null;
  } catch {
    return null;
  }
}

function bewaarKeuze(k: "ja" | "nee") {
  try {
    window.localStorage.setItem(SLEUTEL, k);
  } catch {}
}

/** Verwijdert de cookies van Google Analytics na het intrekken van toestemming. */
function wisGaCookies() {
  const domeinen = ["", location.hostname, "." + location.hostname.replace(/^www\./, "")];
  for (const naam of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (naam === "_ga" || naam.startsWith("_ga_")) {
      for (const d of domeinen) {
        document.cookie = `${naam}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
      }
    }
  }
}

export function CookieToestemming() {
  const [keuze, setKeuze] = useState<Keuze>(null);
  const [geladen, setGeladen] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const k = leesKeuze();
    setKeuze(k);
    setOpen(k === null);
    setGeladen(true);
    const heropen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, heropen);
    return () => window.removeEventListener(OPEN_EVENT, heropen);
  }, []);

  if (!GA_ID) return null;

  function kies(k: "ja" | "nee") {
    const vorige = keuze;
    bewaarKeuze(k);
    setKeuze(k);
    setOpen(false);
    if (k === "nee" && vorige === "ja") {
      wisGaCookies();
      location.reload();
    }
  }

  return (
    <>
      {keuze === "ja" && IS_GTM && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GA_ID}';document.head.appendChild(s);`}
        </Script>
      )}
      {keuze === "ja" && !IS_GTM && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {geladen && open && (
        <div
          role="dialog"
          aria-labelledby="cookie-titel"
          data-cookiemelding
          className="fixed inset-x-3 bottom-3 z-50 max-w-md rounded-lg border border-ink/15 bg-white p-5 text-ink shadow-[0_4px_20px_rgba(21,32,43,0.25)] sm:left-5 sm:right-auto sm:bottom-5"
        >
          <p id="cookie-titel" className="font-display text-lg font-bold">
            Mogen wij meten hoe u de site gebruikt?
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            Met uw toestemming plaatsen wij cookies van Google Analytics. Zo zien wij welke pagina&apos;s worden bezocht en kunnen wij de site verbeteren. Zonder toestemming werkt de site net zo goed.{" "}
            <Link href="/privacy" className="underline">
              Lees meer
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => kies("ja")}
              className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90"
            >
              Ja, dat is goed
            </button>
            <button
              type="button"
              onClick={() => kies("nee")}
              className="rounded-md border border-ink/25 px-4 py-2 text-sm font-semibold text-ink hover:bg-ink/5"
            >
              Nee, liever niet
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieInstellingenKnop({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie-instellingen
    </button>
  );
}

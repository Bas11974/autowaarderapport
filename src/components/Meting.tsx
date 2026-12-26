"use client";

import { useEffect } from "react";
import { legHerkomstVast } from "@/lib/herkomst-browser";
import { meet, meetEenmalig, type Gegevens } from "@/lib/meten";

/** Onthoudt de herkomst van het bezoek en meet kliks op WhatsApp, telefoon en e-mail op de hele site. */
export function MeetContact() {
  useEffect(() => {
    legHerkomstVast();
    const klik = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      const kanaal = /wa\.me|whatsapp/.test(href) ? "whatsapp" : href.startsWith("tel:") ? "telefoon" : href.startsWith("mailto:") ? "email" : null;
      if (kanaal && !location.pathname.startsWith("/beheer")) meet("contact_klik", { kanaal });
    };
    document.addEventListener("click", klik, true);
    return () => document.removeEventListener("click", klik, true);
  }, []);
  return null;
}

/** Meet één gebeurtenis zodra dit onderdeel in beeld komt. Met sleutel: hooguit één keer per browser. */
export function MeetBijTonen({ gebeurtenis, gegevens, sleutel }: { gebeurtenis: string; gegevens: Gegevens; sleutel?: string }) {
  const json = JSON.stringify(gegevens);
  useEffect(() => {
    if (sleutel) meetEenmalig(sleutel, gebeurtenis, JSON.parse(json));
    else meet(gebeurtenis, JSON.parse(json));
  }, [gebeurtenis, sleutel, json]);
  return null;
}

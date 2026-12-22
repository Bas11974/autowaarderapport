"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Homepage-hero: tekst en invoer links, foto rechts. Zodra de bezoeker in het
 * formulier verder gaat dan het kenteken, krijgt het formulier de volle breedte
 * en verdwijnt de foto.
 */
export function HeroIndeling({ tekst, foto }: { tekst: ReactNode; foto: ReactNode }) {
  const [verder, setVerder] = useState(false);
  useEffect(() => {
    const opStap = (e: Event) => setVerder((e as CustomEvent<string>).detail !== "kenteken");
    window.addEventListener("waardeflow-stap", opStap);
    return () => window.removeEventListener("waardeflow-stap", opStap);
  }, []);
  return (
    <div className={`grid gap-10 lg:items-center ${verder ? "" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"}`}>
      <div className="min-w-0">{tekst}</div>
      {!verder && foto}
    </div>
  );
}

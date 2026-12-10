"use client";

import { useState } from "react";

export function KopieerKnop({ tekst, label = "Kopieer prompt" }: { tekst: string; label?: string }) {
  const [klaar, setKlaar] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(tekst).catch(() => null);
        setKlaar(true);
        setTimeout(() => setKlaar(false), 1500);
      }}
      className="text-eu underline underline-offset-4"
    >
      {klaar ? "Gekopieerd" : label}
    </button>
  );
}

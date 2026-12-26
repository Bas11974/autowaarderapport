"use client";

import { useState } from "react";
import { PrivacyRegel } from "./PrivacyRegel";

/** Losse aanmelding, voor de footer en de nieuwspagina. */
export function NieuwsbriefAanmelding({ donker = false }: { donker?: boolean }) {
  const [email, setEmail] = useState("");
  const [frequentie, setFrequentie] = useState<"week" | "maand">("week");
  const [status, setStatus] = useState<"invoer" | "bezig" | "klaar">("invoer");
  const [fout, setFout] = useState<string | null>(null);

  async function aanmelden(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setFout("Vul een geldig e-mailadres in.");
    setFout(null);
    setStatus("bezig");
    try {
      const res = await fetch("/api/nieuwsbrief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, frequentie }),
      });
      if (!res.ok) throw new Error();
      setStatus("klaar");
    } catch {
      setStatus("invoer");
      setFout("Aanmelden lukte niet. Probeer het opnieuw.");
    }
  }

  const zacht = donker ? "text-mist/70" : "text-ink-soft";
  if (status === "klaar") {
    return (
      <p role="status" className={donker ? "text-mist" : ""}>
        U bent aangemeld. U ontvangt de nieuwsbrief {frequentie === "week" ? "elke maandag" : "aan het begin van elke maand"}.
      </p>
    );
  }
  return (
    <form onSubmit={aanmelden} noValidate className="space-y-3">
      <label className="block">
        <span className={`block text-sm ${zacht}`}>E-mailadres</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2.5 text-ink"
        />
      </label>
      <fieldset className="flex flex-wrap gap-x-5 gap-y-1">
        <legend className="sr-only">Hoe vaak</legend>
        {(["week", "maand"] as const).map((f) => (
          <label key={f} className="flex items-center gap-2">
            <input type="radio" name="nb-frequentie" checked={frequentie === f} onChange={() => setFrequentie(f)} className="h-4 w-4 accent-plate" />
            {f === "week" ? "Elke week" : "Eens per maand"}
          </label>
        ))}
      </fieldset>
      {fout && <p role="alert" className={donker ? "text-plate" : "text-alert"}>{fout}</p>}
      <button
        type="submit"
        disabled={status === "bezig"}
        className="rounded-md bg-plate px-5 py-2.5 font-semibold text-ink hover:bg-plate-deep disabled:opacity-60"
      >
        {status === "bezig" ? "Bezig met aanmelden…" : "Meld me aan voor de nieuwsbrief"}
      </button>
      <PrivacyRegel nieuwsbrief={false} donker={donker} />
    </form>
  );
}

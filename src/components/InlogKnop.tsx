"use client";

import { useFormStatus } from "react-dom";

/** Knop die na één klik uitgaat, zodat de eenmalige inloglink niet twee keer wordt verstuurd. */
export function InlogKnop({ label = "Inloggen", bezigLabel = "Bezig met inloggen…" }: { label?: string; bezigLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60">
      {pending ? bezigLabel : label}
    </button>
  );
}

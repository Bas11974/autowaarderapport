"use client";
import { useState, useTransition } from "react";
import { bestelUitgebreid } from "./acties";

export function BestelKnop({ token }: { token: string }) {
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, start] = useTransition();
  return (
    <div>
      <button
        type="button"
        disabled={bezig}
        onClick={() =>
          start(async () => {
            setFout(null);
            const r = await bestelUitgebreid(token);
            if (r?.fout) setFout(r.fout);
          })
        }
        className="rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep disabled:opacity-60"
      >
        {bezig ? "Bezig…" : "Bestelling starten"}
      </button>
      {fout && (
        <p role="alert" className="mt-3 text-alert">
          {fout}
        </p>
      )}
    </div>
  );
}

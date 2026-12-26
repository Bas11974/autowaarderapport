"use client";

import { meet } from "@/lib/meten";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { startBetaling } from "@/app/acties";

/** Opent de betaalpagina van Mollie; maakt zo nodig een nieuwe betaling aan als de vorige verlopen is. */
export function BetaalKnop({ token, label }: { token: string; label: string }) {
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState<string | null>(null);
  const router = useRouter();
  return (
    <div className="mt-5">
      <button
        type="button"
        disabled={bezig}
        onClick={async () => {
          setBezig(true);
          setFout(null);
          const r = await startBetaling(token).catch(() => ({ status: "fout" as const, melding: "Controleer uw internetverbinding." }));
          if (r.status === "fout") {
            setFout(r.melding ?? "Betalen lukte niet.");
            setBezig(false);
            return;
          }
          if (r.naar) meet("betaling_gestart", { product: "opnieuw" });
          if (r.naar) window.location.href = r.naar;
          else {
            setBezig(false);
            router.refresh();
          }
        }}
        className="rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60"
      >
        {bezig ? "Betaalpagina openen…" : label}
      </button>
      {fout && (
        <p role="alert" className="mt-2 text-alert">
          {fout}
        </p>
      )}
    </div>
  );
}

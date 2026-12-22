import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { verwijderGebruikerActie } from "@/app/beheer/acties";
import { GebruikerFormulier } from "@/components/beheer/BeheerFormulieren";
import { alleGebruikers, RECHTEN, ROLLEN } from "@/lib/gebruikers";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Gebruikers", robots: { index: false, follow: false } };

async function Inhoud() {
  await connection();
  const ik = await vereisRecht("gebruikers");
  const lijst = await alleGebruikers();
  return (
    <>
      <section className="rounded-xl border border-line bg-white p-5">
        <h2 className="mb-4 font-display text-xl font-bold">Gebruiker toevoegen</h2>
        <GebruikerFormulier rechten={RECHTEN} rollen={ROLLEN} />
      </section>
      <h2 className="mb-3 mt-10 font-display text-xl font-bold">Gebruikers ({lijst.length})</h2>
      <ul className="space-y-3">
        {lijst.map((g) => (
          <li key={g.email} className="rounded-xl border border-line bg-white">
            <details>
              <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-5 py-3">
                <span className="font-semibold">{g.naam}</span>
                <span className="text-ink-soft">{[g.email, g.extra_email].filter(Boolean).join(", ")}</span>
                <span className="rounded-md bg-mist px-2 py-0.5 text-sm">{ROLLEN[g.rol]?.naam ?? g.rol}</span>
                {!g.actief && <span className="rounded-md bg-alert/10 px-2 py-0.5 text-sm text-alert">Inactief</span>}
                {g.vast && <span className="text-sm text-ink-soft">vaste beheerder (Vercel)</span>}
                <span className="ml-auto text-sm text-ink-soft">{g.rechten.length} rechten</span>
              </summary>
              <div className="border-t border-line px-5 py-4">
                {g.vast ? (
                  <p className="text-ink-soft">Dit adres staat in BEHEER_EMAILS in Vercel en heeft altijd alle rechten. Wijzigen kan alleen daar.</p>
                ) : (
                  <>
                    <GebruikerFormulier rechten={RECHTEN} rollen={ROLLEN} waarde={g} />
                    {g.email !== ik.email && (
                      <form action={verwijderGebruikerActie} className="mt-3">
                        <input type="hidden" name="email" value={g.email} />
                        <button type="submit" className="text-sm text-alert underline underline-offset-4">Gebruiker verwijderen</button>
                      </form>
                    )}
                  </>
                )}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page() {
  return (
    <div className="max-w-5xl px-5 pt-8 lg:px-10">
      <h1 className="mb-2 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Gebruikers</h1>
      <p className="mb-6 text-ink-soft">Gebruikers loggen in met een inloglink per e-mail. Met de rechten bepaalt u wat iemand in het beheer ziet en mag.</p>
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}

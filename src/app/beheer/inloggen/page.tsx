import type { Metadata } from "next";
import { Suspense } from "react";
import { InlogFormulier } from "@/components/Formulieren";

export const metadata: Metadata = { title: "Inloggen beheer", robots: { index: false, follow: false } };

async function Inhoud({ searchParams }: { searchParams: PageProps<"/beheer/inloggen">["searchParams"] }) {
  const sp = await searchParams;
  return (
    <>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Inloggen beheer</h1>
      <p className="mb-6 mt-3 text-lg text-ink-soft">Alleen voor medewerkers van AutoWaardeRapport en de taxateurs.</p>
      {sp.geenbeheer && (
        <p role="alert" className="mb-5 rounded-md border border-alert/40 bg-white px-4 py-3 text-alert">
          Met het e-mailadres waarmee u nu bent ingelogd heeft u geen toegang tot het beheer. Vraag hieronder een inloglink aan voor uw beheeradres.
        </p>
      )}
      {sp.verlopen && (
        <p role="alert" className="mb-5 rounded-md border border-alert/40 bg-white px-4 py-3 text-alert">
          Deze inloglink is verlopen of al gebruikt. Vraag hieronder een nieuwe aan.
        </p>
      )}
      <InlogFormulier doel="beheer" />
    </>
  );
}

export default function Page(props: PageProps<"/beheer/inloggen">) {
  return (
    <div className="mx-auto max-w-xl px-5 pt-12">
      <Suspense fallback={null}>
        <Inhoud searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

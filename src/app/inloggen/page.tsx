import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InlogFormulier } from "@/components/Formulieren";

export const metadata: Metadata = { title: "Inloggen", robots: { index: false } };

async function Inhoud({ searchParams }: { searchParams: PageProps<"/inloggen">["searchParams"] }) {
  const sp = await searchParams;
  const doel = sp.doel === "portaal" ? "portaal" : "garage";
  return (
    <>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">
        {doel === "portaal" ? "Inloggen bij het portaal" : "Inloggen bij Mijn Garage"}
      </h1>
      <p className="mb-6 mt-3 text-lg text-ink-soft">
        {doel === "portaal" ? "Voor accountants, boekhouders, adviseurs en dealers." : "Nog geen account? Vul uw e-mailadres in, dan maken we uw garage meteen aan."}
      </p>
      {sp.verlopen && (
        <p role="alert" className="mb-5 rounded-md border border-alert/40 bg-white px-4 py-3 text-alert">
          Deze inloglink is verlopen of al gebruikt. Vraag hieronder een nieuwe aan.
        </p>
      )}
      <InlogFormulier doel={doel} />
      {doel === "portaal" && (
        <p className="mt-5">
          Nog geen account?{" "}
          <Link href="/portaal/aanmelden" className="text-eu underline underline-offset-4">
            Meld u gratis aan
          </Link>
        </p>
      )}
    </>
  );
}

export default function Page(props: PageProps<"/inloggen">) {
  return (
    <div className="mx-auto max-w-xl px-5 pt-12">
      <Suspense fallback={null}>
        <Inhoud searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { bevestigInloggen } from "@/app/acties";
import { InlogKnop } from "@/components/InlogKnop";
import { AutoInloggen } from "@/components/AutoInloggen";
import { isZelfdeBrowser } from "@/lib/inlogbrowser";

export const metadata: Metadata = { title: "Inloggen", robots: { index: false } };

/**
 * Opent u de link in de browser waarin u hem heeft aangevraagd, dan logt u direct in.
 * In een andere browser, of als een virusscanner de link opent, is eerst een klik op de knop nodig.
 * Zo kan een scanner de eenmalige link niet opgebruiken.
 */
async function Inhoud({ searchParams }: { searchParams: PageProps<"/inloggen/bevestigen">["searchParams"] }) {
  const { t, naar, b } = await searchParams;
  const direct = await isZelfdeBrowser(typeof b === "string" ? b : undefined);
  return (
    <>
      <p className="mt-3 text-lg text-ink-soft">{direct ? "U wordt ingelogd…" : "Klik op de knop om in te loggen."}</p>
      <form action={bevestigInloggen} className="mt-6">
        <input type="hidden" name="t" value={typeof t === "string" ? t : ""} />
        {naar === "beheer" && <input type="hidden" name="naar" value="beheer" />}
        <InlogKnop />
        {direct && <AutoInloggen />}
      </form>
    </>
  );
}

export default function Page(props: PageProps<"/inloggen/bevestigen">) {
  return (
    <div className="mx-auto max-w-xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Bijna binnen</h1>
      <Suspense fallback={null}>
        <Inhoud searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

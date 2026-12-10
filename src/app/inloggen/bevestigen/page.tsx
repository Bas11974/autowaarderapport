import type { Metadata } from "next";
import { Suspense } from "react";
import { bevestigInloggen } from "@/app/acties";
import { InlogKnop } from "@/components/InlogKnop";

export const metadata: Metadata = { title: "Inloggen", robots: { index: false } };

/**
 * Inloggen gebeurt pas na een klik op de knop. Zo kan een virusscanner die de link
 * in de mail opent, de eenmalige link niet opgebruiken.
 */
async function Knop({ searchParams }: { searchParams: PageProps<"/inloggen/bevestigen">["searchParams"] }) {
  const { t, naar } = await searchParams;
  return (
    <form action={bevestigInloggen} className="mt-6">
      <input type="hidden" name="t" value={typeof t === "string" ? t : ""} />
      {naar === "beheer" && <input type="hidden" name="naar" value="beheer" />}
      <InlogKnop />
    </form>
  );
}

export default function Page(props: PageProps<"/inloggen/bevestigen">) {
  return (
    <div className="mx-auto max-w-xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Bijna binnen</h1>
      <p className="mt-3 text-lg text-ink-soft">Klik op de knop om in te loggen.</p>
      <Suspense fallback={null}>
        <Knop searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

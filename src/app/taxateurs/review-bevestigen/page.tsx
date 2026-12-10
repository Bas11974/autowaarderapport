import type { Metadata } from "next";
import { Suspense } from "react";
import { bevestigReviewActie } from "@/app/acties";
import { InlogKnop } from "@/components/InlogKnop";

export const metadata: Metadata = { title: "Review bevestigen", robots: { index: false } };

async function Knop({ searchParams }: { searchParams: PageProps<"/taxateurs/review-bevestigen">["searchParams"] }) {
  const { t } = await searchParams;
  return (
    <form action={bevestigReviewActie} className="mt-6">
      <input type="hidden" name="t" value={typeof t === "string" ? t : ""} />
      <InlogKnop label="Review bevestigen" bezigLabel="Bezig met bevestigen…" />
    </form>
  );
}

/** Bevestigen gebeurt met een knop, zodat een virusscanner die de link opent niets bevestigt. */
export default function Page(props: PageProps<"/taxateurs/review-bevestigen">) {
  return (
    <div className="mx-auto max-w-xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Review bevestigen</h1>
      <p className="mt-3 text-lg text-ink-soft">Klik op de knop om te bevestigen dat u deze review heeft geschreven.</p>
      <Suspense fallback={null}>
        <Knop searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

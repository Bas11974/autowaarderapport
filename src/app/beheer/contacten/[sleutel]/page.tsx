import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { alleContacten, emailUitSleutel } from "@/lib/overzicht";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Contact", robots: { index: false, follow: false } };

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

async function Inhoud({ params }: { params: PageProps<"/beheer/contacten/[sleutel]">["params"] }) {
  await connection();
  const g = await vereisRecht("contacten");
  const { sleutel } = await params;
  const email = emailUitSleutel(sleutel);
  const c = (await alleContacten()).find((x) => x.email === email);
  if (!c) notFound();
  const magOpenen = g.rechten.includes("aanvragen");
  return (
    <>
      <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold tracking-tight">{c.naam || c.email}</h1>
      <dl className="mt-4 grid max-w-2xl gap-x-6 gap-y-2 sm:grid-cols-[8rem_1fr]">
        <dt className="text-ink-soft">E-mail</dt>
        <dd><a href={`mailto:${c.email}`} className="underline">{c.email}</a></dd>
        {c.telefoon && (
          <>
            <dt className="text-ink-soft">Telefoon</dt>
            <dd><a href={`tel:${c.telefoon.replace(/[^\d+]/g, "")}`} className="underline">{c.telefoon}</a></dd>
          </>
        )}
        {c.plaats && (
          <>
            <dt className="text-ink-soft">Adres</dt>
            <dd>{c.plaats}</dd>
          </>
        )}
        <dt className="text-ink-soft">Taxaties</dt>
        <dd>{c.taxaties} voertuig(en) in {c.items.length} aanvra(a)g(en)</dd>
      </dl>
      <h2 className="mt-8 font-display text-xl font-bold">Alle aanvragen</h2>
      <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white">
        {c.items.map((i, n) => (
          <li key={n} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
            <div>
              {i.href && magOpenen ? (
                <Link href={i.href} className="font-semibold text-eu underline underline-offset-4">{i.soort}</Link>
              ) : (
                <span className="font-semibold">{i.soort}</span>
              )}
              <span className="text-ink-soft"> · {i.omschrijving}</span>
            </div>
            <span className="text-sm">
              <span className="rounded-md bg-mist px-2 py-0.5">{i.status}</span> <span className="text-ink-soft">{datum.format(new Date(i.datum))}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page(props: PageProps<"/beheer/contacten/[sleutel]">) {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <Link href="/beheer/contacten" className="text-eu underline underline-offset-4">Terug naar contacten</Link>
      <div className="mt-3">
        <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
          <Inhoud params={props.params} />
        </Suspense>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { KopieerKnop } from "@/components/KopieerKnop";
import { ModelBeeldUpload } from "@/components/ModelBeeldUpload";
import { MODELINFO } from "@/lib/modelinfo";
import { beeldenVan } from "@/lib/modelbeelden";
import { GENERATIES, naam, pad } from "@/lib/modellen";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";

export const metadata: Metadata = { title: "Informatiepagina's", robots: { index: false } };

async function Inhoud() {
  await connection();
  const email = await huidigeEmail();
  if (!email) redirect("/beheer/inloggen");
  if (!isBeheerder(email)) redirect("/beheer/inloggen?geenbeheer=1");
  const lijst = Object.values(MODELINFO).sort((a, b) => b.bijgewerkt.localeCompare(a.bijgewerkt));
  const beelden = await Promise.all(lijst.map((m) => beeldenVan(m.sleutel)));
  return (
    <>
      <p className="mt-3 text-lg text-ink-soft">
        {lijst.length} informatiepagina&apos;s. Maak per beeld een afbeelding met de prompt in Midjourney en upload die hier. Het beeld staat direct op de pagina; zonder beeld
        toont de pagina geen afbeelding.
      </p>
      <ul className="mt-8 space-y-10">
        {lijst.map((m, i) => {
          const g = GENERATIES.find((x) => pad(x).join("/") === m.sleutel);
          return (
            <li key={m.sleutel} className="rounded-lg border border-line bg-white px-6 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl font-bold">{g ? naam(g) : m.sleutel}</h2>
                <Link href={`/dagwaarde/${m.sleutel}`} className="text-eu underline underline-offset-4">
                  Bekijk pagina
                </Link>
              </div>
              <p className="text-sm text-ink-soft">Geschreven {m.bijgewerkt} · {m.bronnen.length} bronnen{m.video ? " · met video" : " · nog geen video"}</p>
              <ul className="mt-4 space-y-6">
                {m.beelden.map((b) => {
                  const v = beelden[i][b.slot];
                  return (
                    <li key={b.slot} className="border-t border-line pt-4">
                      <p className="font-semibold">
                        {b.slot}: {b.onderschrift}
                      </p>
                      {v && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/api/modelbeeld/${m.sleutel}/${b.slot}?v=${encodeURIComponent(v)}`} alt={b.onderschrift} className="mt-2 max-h-48 rounded" />
                      )}
                      <pre className="mt-2 whitespace-pre-wrap rounded bg-mist px-3 py-2 text-sm">{b.prompt}</pre>
                      <div className="mt-1">
                        <KopieerKnop tekst={b.prompt} />
                      </div>
                      <ModelBeeldUpload sleutel={m.sleutel} slot={b.slot} heeftBeeld={!!v} />
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function Page() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-12">
      <nav className="text-sm text-ink-soft">
        <Link href="/beheer" className="underline underline-offset-2">
          Beheer
        </Link>
      </nav>
      <h1 className="font-display mt-2 text-4xl font-extrabold">Informatiepagina&apos;s en beelden</h1>
      <Suspense fallback={<p className="mt-4 text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </section>
  );
}

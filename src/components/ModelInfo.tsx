import { Suspense } from "react";
import { aanbodAutokopen } from "@/lib/autokopen";
import { euro } from "@/lib/euro";
import { beeldenVan } from "@/lib/modelbeelden";
import type { ModelInfo as Info } from "@/lib/modelinfo";
import { meervoudModel } from "@/lib/modellen";
import { VideoFacade } from "@/components/VideoFacade";

const h2 = "font-display mt-12 text-2xl font-bold scroll-mt-24";
const p = "mt-3 text-lg leading-relaxed text-ink/85";

const DECENNIA: Record<string, number> = { twintig: 1920, dertig: 1930, veertig: 1940, vijftig: 1950, zestig: 1960, zeventig: 1970, tachtig: 1980, negentig: 1990 };
const startjaar = (s: string) => Number(s.match(/\d{4}/)?.[0] ?? DECENNIA[s.match(/jaren (\w+)/)?.[1] ?? ""] ?? 0);
const datumNL = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

async function Beeld({ info, slot, groot = false }: { info: Info; slot: string; groot?: boolean }) {
  const beelden = await beeldenVan(info.sleutel);
  const b = info.beelden.find((x) => x.slot === slot);
  const v = beelden[slot];
  if (!b || (!v && !b.foto)) return null;
  const f = v ? null : b.foto;
  const link = "underline underline-offset-2";
  return (
    <figure className={groot ? "mt-8" : "mt-6"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={f ? f.src : `/api/modelbeeld/${info.sleutel}/${slot}?v=${encodeURIComponent(v)}`}
        alt={f ? f.onderschrift : b.onderschrift}
        width={1600}
        height={900}
        loading={groot ? "eager" : "lazy"}
        className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-lg"
      />
      <figcaption className="mt-2 text-sm text-ink-soft">
        {f ? f.onderschrift : b.onderschrift}.
        {f ? (
          <>
            {" "}Foto:{" "}
            {f.fotograafUrl ? (
              <a href={f.fotograafUrl} target="_blank" rel="noopener nofollow" className={link}>{f.fotograaf}</a>
            ) : (
              f.fotograaf
            )}{" "}
            via{" "}
            <a href={f.pagina} target="_blank" rel="noopener nofollow" className={link}>{f.bron}</a>,{" "}
            <a href={f.licentieUrl} target="_blank" rel="noopener nofollow license" className={link}>{f.licentie}</a>
            {f.wijzigingen ? `, ${f.wijzigingen}` : ""}.
          </>
        ) : b.ai === false ? "" : " Illustratie, gemaakt met AI."}
      </figcaption>
    </figure>
  );
}

async function Aanbod({ info, naam }: { info: Info; naam: string }) {
  if (!info.autokopen) return null;
  const live = await aanbodAutokopen(info.autokopen.pad);
  const a = live ?? (info.autokopen.momentopname ? { ...info.autokopen.momentopname, url: `https://autokopen.nl${info.autokopen.pad}` } : null);
  if (!a || a.aantal < 2) return null;
  return (
    <>
      <h2 id="te-koop" className={h2}>
        Een {naam} kopen: wat kost hij nu?
      </h2>
      <p className={p}>
        Op autokopen.nl staan op dit moment {a.aantal.toLocaleString("nl-NL")} {meervoudModel(naam)} te koop
        {a.mediaan ? (
          <>
            , met een middelste vraagprijs (mediaan) van <strong>{euro(a.mediaan)}</strong>
          </>
        ) : null}
        . De goedkoopste exemplaren zijn meestal restauratieprojecten; voor een rijklare auto in goede staat betaalt u duidelijk meer.
      </p>
      <p className="mt-4">
        <a
          href={`${a.url}${a.url.includes("?") ? "&" : "?"}utm_source=autowaarderapport&utm_medium=referral&utm_campaign=modelinfo`}
          className="inline-block rounded-md border-2 border-ink px-5 py-2.5 font-semibold hover:bg-mist"
          target="_blank"
          rel="noopener"
        >
          Bekijk de {a.aantal.toLocaleString("nl-NL")} {meervoudModel(naam)} op autokopen.nl
        </a>
      </p>
      <p className="mt-2 text-sm text-ink-soft">Peildatum {datumNL(a.datum)}. Bron: autokopen.nl.</p>
    </>
  );
}

/** Informatiedeel van een modelpagina: geschiedenis, uitvoeringen, tijdlijn, actiemodellen, veilingrecords. */
export function ModelInfo({ info, naam }: { info: Info; naam: string }) {
  const tijdlijn = [...info.tijdlijn].sort((a, b) => startjaar(a.jaar) - startjaar(b.jaar));
  const secties: [string, string, boolean][] = [
    ["geschiedenis", "Geschiedenis", info.historie.length > 0],
    ["tijdlijn", "Tijdlijn van de modellen", tijdlijn.length > 0],
    ["carrosserie", "Carrosserievormen", info.carrosserie.length > 0],
    ["motoren", "Motoren", info.motoren.length > 0],
    ["herkennen", "Bouwjaar herkennen", info.facelifts.length > 0],
    ["actiemodellen", "Actiemodellen", info.actiemodellen.length > 0],
    ["mijlpalen", "Mijlpalen", info.mijlpalen.length > 0],
    ["veilingrecords", "Veilingrecords", info.veilingen.length > 0],
    ["te-koop", "Te koop", (info.autokopen?.momentopname?.aantal ?? 0) >= 2],
    ["video", "Video", !!info.video],
    ["bronnen", "Bronnen", info.bronnen.length > 0],
  ];
  return (
    <section aria-labelledby="modelinfo" className="mt-16 border-t-4 border-plate pt-10">
      <h2 id="modelinfo" className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold leading-tight">
        {info.kop}
      </h2>
      {info.intro.map((t) => (
        <p key={t} className={p}>
          {t}
        </p>
      ))}
      <Suspense fallback={null}>
        <Beeld info={info} slot={info.beelden[0]?.slot ?? ""} groot />
      </Suspense>
      <dl className="mt-8 grid gap-x-6 gap-y-3 rounded-lg border border-line bg-white p-5 sm:grid-cols-2">
        {info.kerncijfers.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-ink-soft">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <nav aria-label="Inhoud" className="mt-8 rounded-lg bg-mist px-5 py-4">
        <p className="font-semibold">Op deze pagina</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {secties
            .filter(([, , toon]) => toon)
            .map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-eu underline underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
        </ul>
      </nav>

      <h2 id="geschiedenis" className={h2}>
        De geschiedenis van de {naam}
      </h2>
      {info.historie.map((h) => (
        <div key={h.kop}>
          <h3 className="mt-8 text-xl font-bold">{h.kop}</h3>
          {h.tekst.map((t) => (
            <p key={t} className={p}>
              {t}
            </p>
          ))}
        </div>
      ))}

      {tijdlijn.length > 0 && (
        <>
          <h2 id="tijdlijn" className={h2}>
            Tijdlijn: alle {naam}-modellen van oud naar nieuw
          </h2>
          <ol className="mt-6 border-l-4 border-plate">
            {tijdlijn.map((t) => (
              <li key={t.jaar + t.titel} className="relative pb-6 pl-6">
                <span aria-hidden="true" className="absolute -left-[0.6rem] top-1.5 h-4 w-4 rounded-full border-4 border-plate bg-white" />
                <p className="text-sm font-semibold text-ink-soft">{t.jaar}</p>
                <p className="text-lg font-bold">{t.titel}</p>
                <p className="text-ink/85">{t.tekst}</p>
              </li>
            ))}
          </ol>
        </>
      )}

      {info.carrosserie.length > 0 && (
        <>
          <h2 id="carrosserie" className={h2}>
            Welke carrosserievormen zijn er?
          </h2>
          <dl className="mt-4 space-y-3">
            {info.carrosserie.map(([k, v]) => (
              <div key={k} className="border-l-4 border-plate pl-3">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-ink/85">{v}</dd>
              </div>
            ))}
          </dl>
          <Suspense fallback={null}>
            <Beeld info={info} slot={info.beelden[1]?.slot ?? ""} />
          </Suspense>
        </>
      )}

      {info.motoren.length > 0 && (
        <>
          <h2 id="motoren" className={h2}>
            Welke motoren had de {naam}?
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink text-sm">
                  <th scope="col" className="py-2 pr-4">Motor</th>
                  <th scope="col" className="py-2 pr-4">Inhoud</th>
                  <th scope="col" className="py-2 pr-4">Vermogen</th>
                  <th scope="col" className="py-2">Bouwjaren</th>
                </tr>
              </thead>
              <tbody>
                {info.motoren.map((m) => (
                  <tr key={m.naam} className="border-b border-line align-top">
                    <th scope="row" className="py-2 pr-4 font-semibold">
                      {m.naam}
                      {m.opmerking && <span className="block text-sm font-normal text-ink-soft">{m.opmerking}</span>}
                    </th>
                    <td className="py-2 pr-4">{m.cc ? `${m.cc.toLocaleString("nl-NL")} cc` : "–"}</td>
                    <td className="py-2 pr-4">{m.pk ? `${m.pk} pk` : "–"}</td>
                    <td className="py-2">{m.jaren}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {info.facelifts.length > 0 && (
        <>
          <h2 id="herkennen" className={h2}>
            Hoe herkent u het bouwjaar?
          </h2>
          <ul className="mt-4 space-y-3">
            {info.facelifts.map((f) => (
              <li key={f.jaar + f.titel} className="border-l-4 border-line pl-3">
                <p className="font-semibold">
                  {f.jaar}: {f.titel}
                </p>
                <p className="text-ink/85">{f.tekst}</p>
              </li>
            ))}
          </ul>
          <Suspense fallback={null}>
            <Beeld info={info} slot={info.beelden[2]?.slot ?? ""} />
          </Suspense>
        </>
      )}

      {info.actiemodellen.length > 0 && (
        <>
          <h2 id="actiemodellen" className={h2}>
            Bijzondere uitvoeringen en actiemodellen
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {info.actiemodellen.map((a) => (
              <li key={a.naam} className="rounded-lg border border-line bg-white p-4">
                <p className="text-lg font-bold">{a.naam}</p>
                <p className="text-sm text-ink-soft">
                  {a.jaar}
                  {a.aantal ? `, ${a.aantal} stuks` : ""}
                </p>
                <p className="mt-1 text-ink/85">{a.tekst}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      {info.mijlpalen.length > 0 && (
        <>
          <h2 id="mijlpalen" className={h2}>
            Mijlpalen en productieaantallen
          </h2>
          <table className="mt-4 w-full max-w-2xl border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink text-sm">
                <th scope="col" className="py-2 pr-4">Jaar</th>
                <th scope="col" className="py-2 pr-4">Mijlpaal</th>
                <th scope="col" className="py-2">Toelichting</th>
              </tr>
            </thead>
            <tbody>
              {info.mijlpalen.map((m) => (
                <tr key={m.jaar + m.titel} className="border-b border-line align-top">
                  <td className="py-2 pr-4 font-semibold">{m.jaar}</td>
                  <td className="py-2 pr-4">{m.titel}</td>
                  <td className="py-2">{m.tekst}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {info.veilingen.length > 0 && (
        <>
          <h2 id="veilingrecords" className={h2}>
            Veilingrecords: de duurste {meervoudModel(naam)}
          </h2>
          <ul className="mt-4 space-y-3">
            {info.veilingen.map((v) => (
              <li key={v.auto + v.bedrag} className="rounded-lg border border-line bg-white p-4">
                <p className="text-xl font-bold">{v.bedrag}</p>
                {v.origineel && <p className="text-sm text-ink-soft">Omgerekend van {v.origineel}</p>}
                <p className="text-ink/85">{v.auto}</p>
                <p className="text-sm text-ink-soft">
                  {v.datum}, {v.veiling}.{" "}
                  <a href={v.bron} target="_blank" rel="noopener nofollow" className="underline underline-offset-2">
                    Bron
                  </a>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">Veilingrecords zeggen weinig over de waarde van een gewone auto. Bijzondere herkomst en filmhistorie spelen daar een grote rol.{info.veilingen.some((v) => v.origineel) && " Bedragen in andere valuta zijn omgerekend naar euro met de koers van de Europese Centrale Bank op de veilingdatum, afgerond."}</p>
        </>
      )}

      <Suspense fallback={null}>
        <Aanbod info={info} naam={naam} />
      </Suspense>

      {info.video && (
        <>
          <h2 id="video" className={h2}>
            Video: {info.video.titel}
          </h2>
          <VideoFacade id={info.video.youtube} titel={info.video.titel} kanaal={info.video.kanaal} />
        </>
      )}

      {info.beelden.slice(3).map((b) => (
        <Suspense key={b.slot} fallback={null}>
          <Beeld info={info} slot={b.slot} />
        </Suspense>
      ))}

      <h2 id="bronnen" className={h2}>
        Bronnen
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-ink/85">
        {info.bronnen.map((b) => (
          <li key={b.url}>
            <a href={b.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-2">
              {b.titel}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">Bijgewerkt op {datumNL(info.bijgewerkt)}. Ziet u een fout? Laat het ons weten via de contactpagina.</p>
    </section>
  );
}

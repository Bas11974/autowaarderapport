"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { verplaatsAanvraag } from "@/app/beheer/acties";
import type { AanvraagRij } from "@/lib/overzicht";
import { NAAR_STATUS, type AanvraagSoort, type Fase } from "@/lib/fasen";

const FASEN: Record<Fase, string> = {
  wacht: "Wacht op klant",
  plannen: "Te plannen",
  ingepland: "Ingepland",
  beoordelen: "Te beoordelen",
  verstuurd: "Rapport verstuurd",
  afgerond: "Afgerond",
  geannuleerd: "Geannuleerd",
};
const KOLOMMEN: Fase[] = ["wacht", "plannen", "ingepland", "beoordelen", "verstuurd", "afgerond", "geannuleerd"];
const FASE_KLEUR: Record<Fase, string> = {
  wacht: "bg-mist text-ink",
  plannen: "bg-plate/40 text-ink",
  ingepland: "bg-blue-100 text-eu",
  beoordelen: "bg-orange-100 text-orange-800",
  verstuurd: "bg-ok/15 text-ok",
  afgerond: "bg-ok/15 text-ok",
  geannuleerd: "bg-mist text-ink-soft line-through",
};
const SOORTEN: { id: AanvraagSoort | "alle"; label: string }[] = [
  { id: "alle", label: "Alle soorten" },
  { id: "afspraak", label: "Taxatie op locatie" },
  { id: "dossier", label: "Waarderapporten" },
  { id: "verzoek", label: "Via portaal" },
];

const datumKort = new Intl.DateTimeFormat("nl-NL", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });
const euro = (n: number) => `€ ${n.toLocaleString("nl-NL", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

function Waarschuwing() {
  return (
    <span title="Ligt er al langer dan een dag" aria-label="Vraagt aandacht" className="shrink-0 leading-6 text-amber-500">
      ▲
    </span>
  );
}

export function AanvragenBord({ rijen }: { rijen: AanvraagRij[] }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [weergave, setWeergave] = useState<"lijst" | "kanban">(sp.get("weergave") === "lijst" ? "lijst" : "kanban");
  const [zoek, setZoek] = useState("");
  const [soort, setSoort] = useState<AanvraagSoort | "alle">("alle");
  const [fase, setFase] = useState<Fase | "open" | "alle">("open");
  const [gesloten, setGesloten] = useState(false);
  const [melding, setMelding] = useState<string | null>(null);
  // Verplaatste kaarten tonen we direct in de nieuwe kolom, ook voordat de server de lijst ververst.
  const [verplaatst, setVerplaatst] = useState<Record<string, Fase>>({});
  const lokaal = useMemo(() => rijen.map((r) => (verplaatst[r.sleutel] ? { ...r, fase: verplaatst[r.sleutel] } : r)), [rijen, verplaatst]);
  const [sleep, setSleep] = useState<string | null>(null);
  const [boven, setBoven] = useState<Fase | null>(null);
  const [, start] = useTransition();

  const kies = (w: "lijst" | "kanban") => {
    setWeergave(w);
    router.replace(`/beheer/aanvragen?weergave=${w}`, { scroll: false });
  };

  const gefilterd = useMemo(() => {
    const z = zoek.trim().toLowerCase();
    return lokaal.filter((r) => {
      if (soort !== "alle" && r.soort !== soort) return false;
      if (weergave === "lijst") {
        if (fase === "open" && (r.fase === "verstuurd" || r.fase === "afgerond" || r.fase === "geannuleerd")) return false;
        if (fase !== "open" && fase !== "alle" && r.fase !== fase) return false;
      }
      if (!z) return true;
      return [r.naam, r.email, r.telefoon, r.voertuig, r.plaats, r.eigenaar, r.kanaal].some((v) => v.toLowerCase().includes(z));
    });
  }, [lokaal, zoek, soort, fase, weergave]);

  const gesleept = sleep ? lokaal.find((x) => x.sleutel === sleep) : null;
  const magNaar = (r: AanvraagRij, k: Fase) => r.fase === k || !!NAAR_STATUS[r.soort][k];

  function verplaats(sleutel: string, naar: Fase) {
    const r = lokaal.find((x) => x.sleutel === sleutel);
    if (!r || r.fase === naar) return;
    if (!magNaar(r, naar)) {
      setMelding(`Een ${r.soortNaam.toLowerCase()} kan niet naar "${FASEN[naar]}". Open de aanvraag om hem verder af te handelen.`);
      return;
    }
    const vorige = verplaatst;
    setVerplaatst((v) => ({ ...v, [sleutel]: naar }));
    start(async () => {
      const u = await verplaatsAanvraag(sleutel, naar).catch(() => ({ status: "fout" as const, melding: "Opslaan lukte niet." }));
      if (u.status === "fout") {
        setVerplaatst(vorige);
        setMelding(u.melding ?? "Niet gelukt.");
      } else {
        setMelding(null);
        router.refresh();
      }
    });
  }

  const kolommen = KOLOMMEN.filter((k) => gesloten || (k !== "afgerond" && k !== "geannuleerd"));

  // Tel alleen wat op het scherm staat: op het bord zijn afgeronde en geannuleerde aanvragen meestal verborgen.
  const zichtbaar = weergave === "kanban" ? gefilterd.filter((r) => kolommen.includes(r.fase)).length : gefilterd.length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Weergave" className="flex overflow-hidden rounded-lg border border-line bg-white">
          {(
            [
              ["lijst", "Lijst", "M4 6h16M4 12h16M4 18h16"],
              ["kanban", "Kanban", "M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z"],
            ] as const
          ).map(([w, label, d]) => (
            <button
              key={w}
              type="button"
              onClick={() => kies(w)}
              aria-pressed={weergave === w}
              title={label}
              className={`flex items-center gap-2 px-4 py-2 ${weergave === w ? "bg-eu/10 font-semibold text-eu" : "hover:bg-mist"}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden>
                <path d={d} />
              </svg>
              {label}
            </button>
          ))}
        </div>
        <select value={soort} onChange={(e) => setSoort(e.target.value as AanvraagSoort | "alle")} aria-label="Soort" className="rounded-lg border border-line bg-white px-3 py-2">
          {SOORTEN.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        {weergave === "lijst" ? (
          <select value={fase} onChange={(e) => setFase(e.target.value as Fase | "open" | "alle")} aria-label="Status" className="rounded-lg border border-line bg-white px-3 py-2">
            <option value="open">Openstaand</option>
            <option value="alle">Alle statussen</option>
            {KOLOMMEN.map((k) => (
              <option key={k} value={k}>
                {FASEN[k]}
              </option>
            ))}
          </select>
        ) : (
          <label className="flex items-center gap-2 text-ink-soft">
            <input type="checkbox" checked={gesloten} onChange={(e) => setGesloten(e.target.checked)} className="h-4 w-4 accent-ink" />
            Afgerond en geannuleerd tonen
          </label>
        )}
        <span className="ml-auto text-ink-soft">{zichtbaar} {zichtbaar === 1 ? "aanvraag" : "aanvragen"}</span>
        <input type="search" value={zoek} onChange={(e) => setZoek(e.target.value)} placeholder="Zoeken" aria-label="Zoeken" className="w-full rounded-lg border border-line bg-white px-3 py-2 sm:w-64" />
      </div>
      {melding && (
        <p role="alert" className="mt-3 rounded-md border border-alert/40 bg-white px-4 py-2 text-alert">
          {melding}
        </p>
      )}

      {weergave === "lijst" ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-line text-sm">
              <tr>
                {["Status", "Soort", "Naam", "Voertuig", "Adres", "Voertuigen", "Planning", "Kanaal", "Eigenaar", "Aangemaakt op"].map((k) => (
                  <th key={k} className="px-4 py-3 font-semibold">
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {gefilterd.map((r) => (
                <tr key={r.sleutel} onClick={() => router.push(r.href)} className="cursor-pointer hover:bg-mist/40">
                  <td className="px-4 py-3">
                    <span className={`inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-sm font-medium ${FASE_KLEUR[r.fase]}`}>{FASEN[r.fase]}</span>{" "}
                    {r.aandacht && <Waarschuwing />}
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-soft">{r.soortNaam}</td>
                  <td className="px-4 py-3">
                    <Link href={r.href} onClick={(e) => e.stopPropagation()} className="font-semibold hover:text-eu hover:underline">
                      {r.naam}
                    </Link>
                    <span className="block text-sm text-ink-soft">{r.telefoon || r.email}</span>
                  </td>
                  <td className="max-w-56 px-4 py-3">{r.voertuig}</td>
                  <td className="px-4 py-3 text-sm">{r.plaats}</td>
                  <td className="px-4 py-3 text-center">{r.voertuigen}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.planning}</td>
                  <td className="px-4 py-3 text-sm">{r.kanaal}</td>
                  <td className="px-4 py-3 text-sm">{r.eigenaar}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm">{datumKort.format(new Date(r.aangemaakt_op))}</td>
                </tr>
              ))}
              {gefilterd.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-ink-soft">
                    Geen aanvragen gevonden.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-4">
          {kolommen.map((k) => {
            const kaarten = gefilterd.filter((r) => r.fase === k);
            const som = kaarten.reduce((s, r) => s + (r.bedrag ?? 0), 0);
            const toegestaan = !gesleept || magNaar(gesleept, k);
            return (
              <section
                key={k}
                aria-label={FASEN[k]}
                onDragOver={(e) => {
                  if (!toegestaan) return;
                  e.preventDefault();
                  setBoven(k);
                }}
                onDragLeave={() => setBoven((b) => (b === k ? null : b))}
                onDrop={(e) => {
                  e.preventDefault();
                  setBoven(null);
                  const s = e.dataTransfer.getData("text/plain") || sleep;
                  setSleep(null);
                  if (s) verplaats(s, k);
                }}
                className={`flex min-w-64 flex-1 basis-0 flex-col rounded-xl p-2 transition ${
                  boven === k ? "bg-plate/25 ring-2 ring-plate-deep" : "bg-mist/60"
                } ${toegestaan ? "" : "opacity-40"}`}
              >
                <header className="px-2 pb-3 pt-1">
                  <h2 className="truncate font-display text-lg font-bold">{FASEN[k]}</h2>
                  <p className="text-sm text-ink-soft">
                    {euro(som)} · {kaarten.length} {kaarten.length === 1 ? "aanvraag" : "aanvragen"}
                  </p>
                </header>
                <ul className="flex min-h-24 flex-1 flex-col gap-2">
                  {kaarten.map((r) => (
                    <li
                      key={r.sleutel}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", r.sleutel);
                        e.dataTransfer.effectAllowed = "move";
                        setSleep(r.sleutel);
                        setMelding(null);
                      }}
                      onDragEnd={() => {
                        setSleep(null);
                        setBoven(null);
                      }}
                      onClick={(e) => {
                        // Klik ergens op de kaart opent de aanvraag; de keuzelijst en de link regelen zichzelf.
                        if ((e.target as HTMLElement).closest("a, select, label, button")) return;
                        router.push(r.href);
                      }}
                      className={`cursor-pointer overflow-hidden rounded-lg border border-line bg-white p-3 shadow-sm hover:border-ink/30 hover:shadow-md active:cursor-grabbing ${sleep === r.sleutel ? "opacity-50" : ""}`}
                    >
                      <div className="flex items-start gap-2">
                        <Link href={r.href} title={r.naam} className="min-w-0 flex-1 truncate font-semibold hover:text-eu hover:underline">
                          {r.naam}
                        </Link>
                        {r.aandacht && <Waarschuwing />}
                      </div>
                      <p title={r.voertuig} className="mt-0.5 truncate text-sm text-ink-soft">
                        {r.voertuig || "Geen voertuig"}
                      </p>
                      {r.planning && <p className="mt-1 truncate text-sm">{r.planning}</p>}
                      <div className="mt-2 flex items-center justify-between gap-2 border-t border-mist pt-2 text-xs text-ink-soft">
                        <span className="min-w-0 truncate">{[r.soortNaam, r.kanaal].filter(Boolean).join(" · ")}</span>
                        {r.bedrag != null && <span className="shrink-0 font-semibold text-ink">{euro(r.bedrag)}</span>}
                      </div>
                      {/* Toetsenbord en mobiel: verplaatsen zonder slepen. */}
                      <label className="sr-only" htmlFor={`fase-${r.sleutel}`}>
                        Verplaats naar
                      </label>
                      <select
                        id={`fase-${r.sleutel}`}
                        value={r.fase}
                        onChange={(e) => verplaats(r.sleutel, e.target.value as Fase)}
                        className="mt-2 w-full rounded border border-line bg-white px-2 py-1 text-sm lg:hidden"
                      >
                        {KOLOMMEN.filter((f) => magNaar(r, f)).map((f) => (
                          <option key={f} value={f}>
                            {FASEN[f]}
                          </option>
                        ))}
                      </select>
                    </li>
                  ))}
                  {kaarten.length === 0 && (
                    <li className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-line px-3 py-6 text-center text-sm text-ink-soft">
                      Geen aanvragen
                    </li>
                  )}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

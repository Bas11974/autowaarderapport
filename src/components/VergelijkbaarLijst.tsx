"use client";

import { useRef, useState } from "react";
import type { Gelezen } from "@/lib/advertentie-lezen";
import type { Vergelijkbaar } from "@/lib/opslag";
import { verklein } from "@/lib/verklein";
import { bronVanLink, ZOEKSITES } from "@/lib/zoeksites";
import { EenheidKeuze } from "@/components/EenheidKeuze";

export type Rij = Vergelijkbaar & { prijsTekst?: string };

const invoer = "w-full rounded-md border border-line bg-white px-3 py-2 text-base";
const MAX = 15;

export const leegRij = (): Rij => ({ omschrijving: "" });

/**
 * Marktonderzoek: zoekknoppen naar de advertentiesites en per gevonden advertentie
 * omschrijving, bron, prijs, link en een schermafbeelding (plakken, slepen of kiezen).
 */
export function VergelijkbaarLijst({
  dossierId,
  merk,
  model,
  bouwjaar,
  rijen,
  setRijen,
  lezen = false,
}: {
  dossierId: string;
  merk: string;
  model: string;
  bouwjaar?: number;
  rijen: Rij[];
  setRijen: (r: Rij[] | ((oud: Rij[]) => Rij[])) => void;
  /** Staat de AI-uitlezing aan (ANTHROPIC_API_KEY in Vercel)? */
  lezen?: boolean;
}) {
  // Advertentiesites zoeken op de modelnaam ("Spider"), niet op de uitvoering ("Spider 2.0 Veloce").
  const [zoek, setZoek] = useState({ merk, model: model.trim().split(/\s+/)[0] ?? model, van: bouwjaar ? bouwjaar - 2 : undefined, tot: bouwjaar ? bouwjaar + 2 : undefined });
  const [upload, setUpload] = useState<number | null>(null);
  const [fout, setFout] = useState<string | null>(null);
  const [uitgelezen, setUitgelezen] = useState<Record<number, "ok" | "niets">>({});
  const [ophalen, setOphalen] = useState<Record<number, { bezig?: boolean; melding?: string; ok?: boolean }>>({});
  const opgehaaldVoor = useRef<Record<number, string>>({});

  /** Link geplakt: gegevens van de advertentiepagina ophalen en alleen lege velden aanvullen. */
  async function haalOp(i: number, url: string) {
    if (!/^https:\/\/\S+\.\S+/.test(url) || opgehaaldVoor.current[i] === url) return;
    opgehaaldVoor.current[i] = url;
    setOphalen((o) => ({ ...o, [i]: { bezig: true } }));
    const r = await fetch(`/api/beheer/dossier/${dossierId}/advertentie`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url }),
    }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (!r?.ok || !j?.gegevens) {
      setOphalen((o) => ({ ...o, [i]: { melding: j?.melding ?? "De advertentie kon niet worden opgehaald. Vul de gegevens zelf in." } }));
      return;
    }
    const g = j.gegevens as Omit<Gelezen, "url">;
    const leeg = (v?: string | number) => v === undefined || v === null || String(v).trim() === "";
    setRijen((oud) =>
      oud.map((rij, k) => {
        if (k !== i) return rij;
        const n: Rij = { ...rij };
        if (g.omschrijving && leeg(rij.omschrijving)) n.omschrijving = g.omschrijving;
        if (g.bron && leeg(rij.bron)) n.bron = g.bron;
        if (g.bouwjaar && leeg(rij.bouwjaar)) n.bouwjaar = g.bouwjaar;
        if (g.km && leeg(rij.km)) n.km = g.km;
        if (g.prijs && leeg(rij.prijsTekst ?? rij.prijs)) n.prijsTekst = g.prijs;
        return n;
      }),
    );
    const gevonden = [g.omschrijving, g.bouwjaar, g.km, g.prijs].filter(Boolean).length;
    setOphalen((o) => ({
      ...o,
      [i]: gevonden
        ? { ok: true, melding: "Gegevens uit de advertentie ingevuld. Controleer ze en voeg de schermafbeelding toe." }
        : { melding: "De pagina gaf geen bruikbare gegevens. Vul ze zelf in." },
    }));
  }

  const wijzig = (i: number, deel: Partial<Rij>) => setRijen(rijen.map((r, j) => (j === i ? { ...r, ...deel } : r)));

  async function schermafbeelding(i: number, bestand: Blob | null | undefined) {
    if (!bestand || !bestand.type.startsWith("image/")) return;
    setUpload(i);
    setFout(null);
    const fd = new FormData();
    fd.set("soort", "advertentie");
    if (lezen) fd.set("lezen", "1");
    fd.set("bestand", new File([await verklein(bestand, 2000, 0.85)], "advertentie.jpg", { type: "image/jpeg" }));
    const r = await fetch(`/api/beheer/dossier/${dossierId}/foto`, { method: "POST", body: fd });
    const j = await r.json().catch(() => null);
    if (r.ok && j?.id) {
      const g: Gelezen | null = j.gelezen ?? null;
      // Uitgelezen gegevens vullen alleen lege velden aan; wat de taxateur al typte blijft staan.
      setRijen((oud) =>
        oud.map((rij, k) => {
          if (k !== i) return rij;
          const leeg = (v?: string | number) => v === undefined || v === null || String(v).trim() === "";
          const n: Rij = { ...rij, fotoId: j.id };
          if (g) {
            if (g.omschrijving && leeg(rij.omschrijving)) n.omschrijving = g.omschrijving;
            if (g.bron && leeg(rij.bron)) n.bron = g.bron;
            if (g.bouwjaar && leeg(rij.bouwjaar)) n.bouwjaar = g.bouwjaar;
            if (g.km && leeg(rij.km)) n.km = g.km;
            if (g.prijs && leeg(rij.prijsTekst ?? rij.prijs)) n.prijsTekst = g.prijs;
            if (g.url && leeg(rij.url)) n.url = g.url;
          }
          return n;
        }),
      );
      if (lezen) setUitgelezen((u) => ({ ...u, [i]: g ? "ok" : "niets" }));
    } else setFout(j?.melding ?? "De schermafbeelding kon niet worden opgeslagen.");
    setUpload(null);
  }

  return (
    <fieldset className="rounded-md border border-line px-4 py-4">
      <legend className="px-1 font-semibold">Marktonderzoek: vergelijkbare aanbiedingen</legend>

      <div className="rounded-md bg-mist px-3 py-3">
        <p className="text-sm font-semibold">Zoeken op advertentiesites</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <label className="text-sm">
            Merk
            <input value={zoek.merk} onChange={(e) => setZoek({ ...zoek, merk: e.target.value })} className={invoer} />
          </label>
          <label className="text-sm">
            Model
            <input value={zoek.model} onChange={(e) => setZoek({ ...zoek, model: e.target.value })} className={invoer} />
          </label>
          <label className="text-sm">
            Bouwjaar van
            <input
              inputMode="numeric"
              value={zoek.van ?? ""}
              onChange={(e) => setZoek({ ...zoek, van: Number(e.target.value) || undefined })}
              className={invoer}
            />
          </label>
          <label className="text-sm">
            Bouwjaar tot
            <input
              inputMode="numeric"
              value={zoek.tot ?? ""}
              onChange={(e) => setZoek({ ...zoek, tot: Number(e.target.value) || undefined })}
              className={invoer}
            />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {ZOEKSITES.map((s) => (
            <a
              key={s.naam}
              href={s.link(zoek)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border-2 border-ink bg-white px-3 py-1.5 text-sm font-semibold hover:bg-white/70"
            >
              {s.naam} <span className="font-normal text-ink-soft">({s.land})</span>
            </a>
          ))}
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          Elke knop opent de zoekresultaten in een nieuw tabblad. Plak bij een passende advertentie de link: omschrijving, bron, bouwjaar, km-stand en prijs
          worden dan opgehaald. Voeg daarna een schermafbeelding toe met Ctrl+V of Cmd+V.{lezen && " Omschrijving, bron, bouwjaar, km-stand en prijs worden dan automatisch uitgelezen."}
        </p>
      </div>

      {fout && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {fout}
        </p>
      )}

      <ol className="mt-4 space-y-4">
        {rijen.map((r, i) => (
          <li key={i} className="rounded-md border border-line px-3 py-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Aanbieding {i + 1}</p>
              <button
                type="button"
                onClick={() => {
                  setRijen(rijen.filter((_, j) => j !== i));
                  setUitgelezen({});
                  setOphalen({});
                  opgehaaldVoor.current = {};
                }}
                className="rounded-md px-2 py-1 text-sm text-ink-soft hover:bg-mist hover:text-ink"
              >
                Verwijderen
              </button>
            </div>
            {ophalen[i]?.bezig && <p className="mt-1 text-sm text-ink-soft">Gegevens van de advertentie ophalen…</p>}
            {ophalen[i]?.melding && <p className={`mt-1 text-sm ${ophalen[i].ok ? "text-ok" : "text-ink-soft"}`}>{ophalen[i].melding}</p>}
            {uitgelezen[i] === "ok" && (
              <p className="mt-1 text-sm text-ok">Schermafbeelding uitgelezen: lege velden zijn aangevuld. Controleer ze voordat u ondertekent.</p>
            )}
            {uitgelezen[i] === "niets" && <p className="mt-1 text-sm text-ink-soft">Uitlezen lukte niet bij deze afbeelding. Vul de gegevens zelf in.</p>}
            <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_12rem]">
              <div className="space-y-2">
                <input
                  value={r.url ?? ""}
                  onChange={(e) => {
                    const url = e.target.value.trim();
                    wijzig(i, { url, bron: r.bron || bronVanLink(url) || r.bron });
                    // Geplakt (in één keer een hele link): direct ophalen. Getypt: bij verlaten van het veld.
                    if (url.length - (r.url ?? "").length > 15) haalOp(i, url);
                  }}
                  onBlur={(e) => haalOp(i, e.target.value.trim())}
                  placeholder="Link naar de advertentie (plakken)"
                  aria-label={`Aanbieding ${i + 1}: link`}
                  className={invoer}
                />
                <input
                  value={r.omschrijving}
                  onChange={(e) => wijzig(i, { omschrijving: e.target.value })}
                  placeholder="Omschrijving, bijvoorbeeld 911 Carrera 3.2 coupé, G50"
                  aria-label={`Aanbieding ${i + 1}: omschrijving`}
                  className={invoer}
                />
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <label className="text-xs text-ink-soft">
                    Bron
                  <input
                      value={r.bron ?? ""}
                      onChange={(e) => wijzig(i, { bron: e.target.value })}
                      placeholder="Bron"
                      aria-label={`Aanbieding ${i + 1}: bron`}
                      className={invoer}
                      list="bronnen"
                    />
                  </label>
                  <label className="text-xs text-ink-soft">
                    Bouwjaar
                  <input
                      value={r.bouwjaar ?? ""}
                      onChange={(e) => wijzig(i, { bouwjaar: e.target.value })}
                      placeholder="Bouwjaar"
                      inputMode="numeric"
                      aria-label={`Aanbieding ${i + 1}: bouwjaar`}
                      className={invoer}
                    />
                  </label>
                  <label className="text-xs text-ink-soft">
                    Tellerstand
                  <span className="flex gap-1">
                    <input
                      value={r.km ?? ""}
                      onChange={(e) => wijzig(i, { km: e.target.value })}
                      placeholder="Tellerstand"
                      inputMode="numeric"
                      aria-label={`Aanbieding ${i + 1}: tellerstand`}
                      className={invoer}
                    />
                    <EenheidKeuze
                      waarde={r.kmEenheid === "mijl" ? "mijl" : "km"}
                      onWijzig={(e) => wijzig(i, { kmEenheid: e })}
                      label={`Aanbieding ${i + 1}: eenheid tellerstand`}
                      className="px-1 py-1 text-sm"
                    />
                  </span>
                  </label>
                  <label className="text-xs text-ink-soft">
                    Prijs
                  <input
                      value={r.prijsTekst ?? (r.prijs ? String(r.prijs) : "")}
                      onChange={(e) => wijzig(i, { prijsTekst: e.target.value })}
                      placeholder="Prijs"
                      inputMode="numeric"
                      aria-label={`Aanbieding ${i + 1}: prijs`}
                      className={invoer}
                    />
                  </label>
                </div>
              </div>
              <div
                tabIndex={0}
                role="button"
                aria-label={`Aanbieding ${i + 1}: schermafbeelding plakken of kiezen`}
                onPaste={(e) => {
                  const f = Array.from(e.clipboardData.items).find((x) => x.type.startsWith("image/"))?.getAsFile();
                  if (f) {
                    e.preventDefault();
                    schermafbeelding(i, f);
                  }
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  schermafbeelding(i, e.dataTransfer.files[0]);
                }}
                className="relative flex min-h-28 flex-col items-center justify-center rounded-md border-2 border-dashed border-line bg-white p-2 text-center text-sm text-ink-soft focus:border-eu focus:outline-none"
              >
                {upload === i ? (
                  <span>{lezen ? "Bezig met opslaan en uitlezen…" : "Bezig met opslaan…"}</span>
                ) : r.fotoId ? (
                  <>
                    <a href={`/api/foto/${r.fotoId}`} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/api/foto/${r.fotoId}`} alt={`Schermafbeelding aanbieding ${i + 1}`} className="max-h-32 rounded object-contain" />
                    </a>
                    <button type="button" onClick={() => wijzig(i, { fotoId: undefined })} className="mt-1 underline">
                      Andere kiezen
                    </button>
                  </>
                ) : (
                  <>
                    <span>Klik hier en plak (Ctrl+V), of sleep een afbeelding</span>
                    <label className="mt-1 cursor-pointer underline">
                      of kies een bestand
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          schermafbeelding(i, e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <datalist id="bronnen">
        {ZOEKSITES.map((s) => (
          <option key={s.naam} value={s.naam} />
        ))}
        <option value="Veilingresultaat" />
      </datalist>

      {rijen.length < MAX && (
        <button type="button" onClick={() => setRijen([...rijen, leegRij()])} className="mt-3 rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist">
          Aanbieding toevoegen
        </button>
      )}

      {/* De rijen gaan als gewone formuliervelden mee met Concept opslaan en Ondertekenen. */}
      <input type="hidden" name="vg_aantal" value={rijen.length} />
      {rijen.map((r, i) => (
        <span key={i} hidden>
          <input type="hidden" name={`vg_oms_${i}`} value={r.omschrijving} />
          <input type="hidden" name={`vg_bron_${i}`} value={r.bron ?? ""} />
          <input type="hidden" name={`vg_prijs_${i}`} value={r.prijsTekst ?? (r.prijs ? String(r.prijs) : "")} />
          <input type="hidden" name={`vg_url_${i}`} value={r.url ?? ""} />
          <input type="hidden" name={`vg_bouwjaar_${i}`} value={r.bouwjaar ?? ""} />
          <input type="hidden" name={`vg_km_${i}`} value={r.km ?? ""} />
          <input type="hidden" name={`vg_kmeenheid_${i}`} value={r.kmEenheid ?? "km"} />
          <input type="hidden" name={`vg_foto_${i}`} value={r.fotoId ?? ""} />
        </span>
      ))}
    </fieldset>
  );
}

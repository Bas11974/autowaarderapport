"use client";
import { meet } from "@/lib/meten";
import { stapInBeeld } from "@/lib/stap-in-beeld";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { controleerKortingscode, dienDossierIn, slaAntwoordenOp } from "@/app/acties";
import { verklein } from "@/lib/verklein";
import { EenheidKeuze } from "@/components/EenheidKeuze";
import { euroPrecies } from "@/lib/afspraak-kalender";
import type { Eenheid } from "@/lib/tellerstand";
import { FOTO_TIPS, foutenInStap, fotosVoor, ontbreekt, vragenVoor, zichtbaar, type Antwoorden, type Product, type Vraag } from "@/lib/vragenlijst";
import { LOCATIE_NODIG } from "@/lib/aanbod";

type Foto = { id: string; soort: string };

const invoer = "w-full rounded-md border border-line bg-white px-3 py-2.5 text-lg";

function VraagVeld({
  v,
  waarde,
  onWijzig,
  fout,
  eenheid,
  onEenheid,
}: {
  v: Vraag;
  waarde: string;
  onWijzig: (w: string) => void;
  fout?: string;
  eenheid?: string;
  onEenheid?: (e: Eenheid) => void;
}) {
  const foutId = `fout-${v.id}`;
  const melding = fout && (
    <span id={foutId} className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-red-700">
      <span aria-hidden="true">⚠</span>
      {fout}
    </span>
  );
  const rand = fout ? "border-red-700 ring-2 ring-red-700/25" : "";
  const label = (
    <span className="block font-semibold">
      {v.vraag}
      {!v.verplicht && <span className="font-normal text-ink-soft"> (optioneel)</span>}
    </span>
  );
  const hint = v.hint && <span className="block text-sm text-ink-soft">{v.hint}</span>;
  if (v.soort === "keuze")
    return (
      <fieldset data-veld={v.id} aria-invalid={fout ? true : undefined} aria-describedby={fout ? foutId : undefined} className={fout ? "rounded-md border-2 border-red-700 bg-red-50 px-4 py-3" : ""}>
        <legend className="mb-1 px-1">{label}</legend>
        {hint}
        <div className="mt-2 flex flex-wrap gap-2">
          {v.opties.map((o) => (
            <label
              key={o}
              className={`cursor-pointer rounded-md border px-4 py-2 ${waarde === o ? "border-ink bg-plate/25 font-semibold" : "border-line bg-white hover:bg-mist/60"}`}
            >
              <input type="radio" name={v.id} value={o} checked={waarde === o} onChange={() => onWijzig(o)} className="sr-only" />
              {o}
            </label>
          ))}
        </div>
        {melding}
      </fieldset>
    );
  return (
    <label className="block">
      {label}
      {hint}
      <span className="mt-1.5 flex items-center gap-2">
        {v.soort === "lang" ? (
          <textarea data-veld={v.id} aria-invalid={fout ? true : undefined} aria-describedby={fout ? foutId : undefined} rows={3} maxLength={2000} value={waarde} onChange={(e) => onWijzig(e.target.value)} className={`${invoer} ${rand}`} />
        ) : (
          <input
            data-veld={v.id}
            aria-invalid={fout ? true : undefined}
            aria-describedby={fout ? foutId : undefined}
            inputMode={v.soort === "getal" ? "numeric" : undefined}
            value={waarde}
            onChange={(e) => onWijzig(v.soort === "getal" ? e.target.value.replace(/\D/g, "") : e.target.value)}
            maxLength={v.soort === "getal" ? 7 : 200}
            className={`${invoer} ${rand} ${v.soort === "getal" ? "max-w-48" : ""}`}
          />
        )}
        {v.soort === "getal" && v.eenheid === "km" && onEenheid ? (
          <EenheidKeuze waarde={eenheid === "mijl" ? "mijl" : "km"} onWijzig={onEenheid} className="text-lg" />
        ) : (
          v.soort === "getal" && v.eenheid && <span className="text-ink-soft">{v.eenheid}</span>
        )}
      </span>
      {melding}
    </label>
  );
}

function FotoVak({
  token,
  def,
  verplicht,
  toonFout,
  fotos,
  onToegevoegd,
  onVerwijderd,
}: {
  token: string;
  def: ReturnType<typeof fotosVoor>[number];
  verplicht: boolean;
  toonFout?: boolean;
  fotos: Foto[];
  onToegevoegd: (f: Foto) => void;
  onVerwijderd: (id: string) => void;
}) {
  const [bezig, setBezig] = useState(0);
  const [fout, setFout] = useState<string | null>(null);
  const invoerRef = useRef<HTMLInputElement>(null);

  async function upload(bestanden: FileList | null) {
    if (!bestanden?.length) return;
    setFout(null);
    const lijst = def.meerdere ? [...bestanden] : [bestanden[0]];
    setBezig(lijst.length);
    for (const b of lijst) {
      try {
        const blob = await verklein(b);
        const form = new FormData();
        form.set("soort", def.id);
        form.set("bestand", new File([blob], "foto.jpg", { type: blob.type || "image/jpeg" }));
        const res = await fetch(`/api/dossier/${token}/foto`, { method: "POST", body: form });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.melding ?? "Uploaden is niet gelukt. Probeer het opnieuw.");
        onToegevoegd({ id: data.id, soort: def.id });
      } catch (e) {
        setFout(e instanceof Error ? e.message : "Uploaden is niet gelukt.");
      }
      setBezig((n) => n - 1);
    }
    if (invoerRef.current) invoerRef.current.value = "";
  }

  async function verwijder(id: string) {
    const res = await fetch(`/api/dossier/${token}/foto?id=${id}`, { method: "DELETE" });
    if (res.ok) onVerwijderd(id);
  }

  const klaar = fotos.length > 0;
  const rood = toonFout && verplicht && !klaar;
  return (
    <li className={`rounded-lg border bg-white px-5 py-4 ${klaar ? "border-ok/50" : rood ? "border-2 border-red-700 bg-red-50" : "border-line"}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1">
          <p className="font-semibold">
            {def.label}
            {klaar && <span className="ml-2 text-sm font-normal text-ok">Gelukt</span>}
            {!klaar && verplicht && <span className={`ml-2 text-sm ${rood ? "font-semibold text-red-700" : "font-normal text-ink-soft"}`}>{rood ? "⚠ Deze foto is verplicht." : "Verplicht"}</span>}
          </p>
          <p className="text-sm text-ink-soft">{def.uitleg}</p>
        </div>
        <label className="shrink-0 cursor-pointer self-start whitespace-nowrap rounded-md border-2 border-ink px-4 py-2 text-center font-semibold hover:bg-mist sm:self-center">
          {bezig > 0 ? "Bezig met uploaden…" : klaar && !def.meerdere ? "Vervang foto" : def.meerdere && klaar ? "Nog een foto" : "Foto maken of kiezen"}
          <input
            ref={invoerRef}
            type="file"
            accept="image/*"
            multiple={def.meerdere}
            disabled={bezig > 0}
            onChange={(e) => upload(e.target.files)}
            className="sr-only"
            aria-label={`Foto ${def.label.toLowerCase()}`}
          />
        </label>
      </div>
      {fotos.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {fotos.map((f) => (
            <li key={f.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/foto/${f.id}?t=${token}`} alt={def.label} className="h-24 w-32 rounded-md object-cover" />
              <button
                type="button"
                onClick={() => verwijder(f.id)}
                className="mt-1 block text-sm text-ink-soft underline underline-offset-2 hover:text-alert"
                aria-label={`Verwijder foto ${def.label.toLowerCase()}`}
              >
                Verwijderen
              </button>
            </li>
          ))}
        </ul>
      )}
      {fout && (
        <p role="alert" className="mt-2 text-alert">
          {fout}
        </p>
      )}
    </li>
  );
}

function Kortingscode({ token, toegepast, onWijzig }: { token: string; toegepast: { code: string; prijs: number } | null; onWijzig: (k: { code: string; prijs: number } | null) => void }) {
  const [code, setCode] = useState("");
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);

  async function pasToe() {
    if (!code.trim() || bezig) return;
    setBezig(true);
    setFout(null);
    const r = await controleerKortingscode(token, code).catch(() => ({ status: "fout" as const, melding: "Controleren lukte niet. Controleer uw internetverbinding." }));
    setBezig(false);
    if (r.status === "fout") return setFout(r.melding);
    onWijzig({ code, prijs: r.prijs });
  }

  if (toegepast)
    return (
      <p role="status" className="mt-5 border-t border-line pt-4">
        Kortingscode toegepast. U betaalt <strong>{euroPrecies(toegepast.prijs)}</strong> (incl. btw).{" "}
        <button type="button" onClick={() => onWijzig(null)} className="text-eu underline underline-offset-4">
          Code weghalen
        </button>
      </p>
    );
  return (
    <details className="mt-5 border-t border-line pt-4">
      <summary className="cursor-pointer font-semibold text-eu">Heeft u een kortingscode?</summary>
      <div className="mt-3 flex flex-wrap gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              pasToe();
            }
          }}
          aria-label="Kortingscode"
          aria-invalid={fout ? true : undefined}
          maxLength={40}
          autoComplete="off"
          className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-lg uppercase sm:w-64"
        />
        <button type="button" onClick={pasToe} disabled={bezig || !code.trim()} className="rounded-md border-2 border-ink px-5 py-2 font-semibold hover:bg-mist disabled:opacity-60">
          {bezig ? "Controleren…" : "Toepassen"}
        </button>
      </div>
      {fout && (
        <p role="alert" className="mt-2 text-alert">
          {fout}
        </p>
      )}
    </details>
  );
}

export function DossierFormulier({
  token,
  product,
  begin,
  beginFotos,
  bericht,
}: {
  token: string;
  product: Product;
  begin: Antwoorden;
  beginFotos: Foto[];
  bericht?: string | null;
}) {
  const router = useRouter();
  const onderdelen = useMemo(() => vragenVoor(product), [product]);
  const fotoDefs = useMemo(() => fotosVoor(product), [product]);
  const stappen = [...onderdelen.map((o) => o.titel), "Foto's", "Controleren en indienen"];
  const [stap, setStap] = useState(0);
  const [antwoorden, setAntwoorden] = useState<Antwoorden>(begin);
  const [fotos, setFotos] = useState<Foto[]>(beginFotos);
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);
  const [veldFouten, setVeldFouten] = useState<Record<string, string>>({});
  const [fotoFout, setFotoFout] = useState(false);
  const [korting, setKorting] = useState<{ code: string; prijs: number } | null>(null);
  const kop = useRef<HTMLHeadingElement>(null);

  const mist = ontbreekt(product, antwoorden, fotos.map((f) => f.soort));

  useEffect(() => {
    if (!bericht) meet("vragenlijst_gestart", { product });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function naar(nieuw: number) {
    setFout(null);
    // Vooruit kan pas als alle verplichte velden van deze stap goed zijn ingevuld.
    if (nieuw > stap) {
      const o = onderdelen[stap];
      const f = o ? foutenInStap(o.vragen, antwoorden) : {};
      setVeldFouten(f);
      const eerste = Object.keys(f)[0];
      if (eerste) {
        meet("vragenlijst_fout", { product, stap: stap + 1, stapnaam: stappen[stap], veld: eerste });
        requestAnimationFrame(() => {
          const el = document.querySelector<HTMLElement>(`[data-veld="${eerste}"]`);
          el?.scrollIntoView({ block: "center", behavior: "smooth" });
          (el?.matches("input,textarea") ? el : el?.querySelector<HTMLElement>("input"))?.focus({ preventScroll: true });
        });
        return;
      }
      if (stap === onderdelen.length && mist.fotos.length) {
        setFotoFout(true);
        meet("vragenlijst_fout", { product, stap: stap + 1, stapnaam: stappen[stap], veld: "fotos" });
        return;
      }
    }
    setFotoFout(false);
    setBezig(true);
    const r = await slaAntwoordenOp(token, antwoorden).catch(() => ({ status: "fout" as const, melding: "Opslaan is niet gelukt. Controleer uw internetverbinding." }));
    setBezig(false);
    if (r.status === "fout") return setFout(r.melding ?? "Opslaan lukte niet.");
    if (nieuw > stap) meet("vragenlijst_stap", { product, stap: stap + 1, stapnaam: stappen[stap] });
    setStap(nieuw);
    requestAnimationFrame(() => stapInBeeld(kop.current, kop.current));
  }

  async function indienen() {
    setFout(null);
    setBezig(true);
    const r = await dienDossierIn(token, antwoorden, korting?.code).catch(() => ({ status: "fout" as const, melding: "Indienen is niet gelukt. Controleer uw internetverbinding." }));
    setBezig(false);
    if (r.status === "fout") return setFout(r.melding ?? "Indienen lukte niet.");
    meet("dossier_ingediend", { product });
    if (r.naar) {
      meet("betaling_gestart", { product });
      setBezig(true);
      window.location.href = r.naar;
      return;
    }
    router.refresh();
  }

  const onderdeel = onderdelen[stap];
  return (
    <div>
      {bericht && (
        <div className="mb-6 rounded-lg border border-plate bg-plate/15 px-5 py-4">
          <p className="font-semibold">De beoordelaar vraagt u om iets aan te vullen</p>
          <p className="mt-1 whitespace-pre-line">{bericht}</p>
        </div>
      )}
      <ol className="mb-6 flex flex-wrap gap-1.5" aria-label="Voortgang">
        {stappen.map((t, i) => (
          <li key={t} className={`h-1.5 flex-1 rounded-full ${i <= stap ? "bg-ink" : "bg-line"}`} title={t}>
            <span className="sr-only">
              Stap {i + 1}: {t}
              {i === stap ? " (huidige stap)" : ""}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-sm text-ink-soft">
        Stap {stap + 1} van {stappen.length}
      </p>
      <h2 ref={kop} tabIndex={-1} className="mt-1 scroll-mt-6 font-display text-2xl font-bold outline-none">
        {stappen[stap]}
      </h2>

      {product === "uitgebreid" && stap === 0 && (
        <p className="mt-5 rounded-lg border-2 border-ink bg-white px-5 py-4">
          <strong>Wie beoordeelt uw auto?</strong> Een ervaren autowaardespecialist bepaalt de waarde op basis van uw gegevens en foto&apos;s. Het rapport is geen taxatie door een beëdigd taxateur. Heeft u het nodig voor
          uw verzekeraar of de Belastingdienst, kies dan een taxatie op locatie.
          <br />
          <strong>Niet elke auto is op foto&apos;s te beoordelen.</strong> Bij {LOCATIE_NODIG} is een fysieke inspectie op locatie nodig. Geldt dat voor uw auto?{" "}
          <a href="/taxatie/fysiek" target="_blank" rel="noopener" className="font-semibold text-eu underline underline-offset-4">Kies dan een taxatie op locatie</a>.
        </p>
      )}

      {onderdeel && (
        <div className="mt-5 space-y-7 rounded-lg border border-line bg-white px-6 py-6">
          {onderdeel.uitleg && <p className="text-ink-soft">{onderdeel.uitleg}</p>}
          {onderdeel.vragen
            .filter((v) => zichtbaar(v.id, antwoorden))
            .map((v) => (
              <VraagVeld
                key={v.id}
                v={v}
                waarde={antwoorden[v.id] ?? ""}
                fout={veldFouten[v.id]}
                eenheid={antwoorden[`${v.id}_eenheid`]}
                onEenheid={(e) => setAntwoorden((a) => ({ ...a, [`${v.id}_eenheid`]: e }))}
                onWijzig={(w) => {
                  setAntwoorden((a) => ({ ...a, [v.id]: w }));
                  if (veldFouten[v.id])
                    setVeldFouten((f) => {
                      const rest = { ...f };
                      delete rest[v.id];
                      return rest;
                    });
                }}
              />
            ))}
        </div>
      )}

      {stap === onderdelen.length && (
        <div className="mt-5">
          <div className="rounded-lg bg-mist px-5 py-4">
            <p className="font-semibold">Zo maakt u goede foto&apos;s</p>
            <ul className="mt-1 list-disc pl-5 text-ink/85">
              {FOTO_TIPS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a href="/fotos-voor-taxatie" target="_blank" rel="noopener" className="mt-2 inline-block font-semibold text-eu underline underline-offset-4">
              Bekijk per foto een voorbeeld
            </a>
            <a href="/voorbereiding-taxatie" target="_blank" rel="noopener" className="ml-4 mt-2 inline-block font-semibold text-eu underline underline-offset-4">
              Welke papieren legt u klaar?
            </a>
          </div>
          <ul className="mt-5 space-y-3">
            {fotoDefs.map((def) => (
              <FotoVak
                key={def.id}
                token={token}
                def={def}
                verplicht={def.verplicht.includes(product)}
                toonFout={fotoFout}
                fotos={fotos.filter((f) => f.soort === def.id)}
                onToegevoegd={(f) => setFotos((l) => [...l.filter((x) => def.meerdere || x.soort !== f.soort), f])}
                onVerwijderd={(id) => setFotos((l) => l.filter((x) => x.id !== id))}
              />
            ))}
          </ul>
          {fotoFout && mist.fotos.length > 0 && (
            <p role="alert" className="mt-4 rounded-md border-2 border-red-700 bg-red-50 px-4 py-3 font-semibold text-red-700">
              ⚠ Deze foto&apos;s zijn verplicht: {mist.fotos.map((f) => f.toLowerCase()).join(", ")}.
            </p>
          )}
        </div>
      )}

      {stap === onderdelen.length + 1 && (
        <div className="mt-5 rounded-lg border border-line bg-white px-6 py-6">
          {mist.vragen.length + mist.fotos.length === 0 ? (
            <p>Alles is compleet. Na het indienen gaat de beoordelaar aan de slag. U kunt daarna niets meer wijzigen, tenzij de beoordelaar u om een aanvulling vraagt.</p>
          ) : (
            <>
              <p className="font-semibold">Dit ontbreekt nog:</p>
              <ul className="mt-2 list-disc pl-5">
                {mist.vragen.map((v) => (
                  <li key={v}>{v}</li>
                ))}
                {mist.fotos.map((f) => (
                  <li key={f}>Foto: {f.toLowerCase()}</li>
                ))}
              </ul>
            </>
          )}
          {product === "basis" && !bericht && <Kortingscode token={token} toegepast={korting} onWijzig={setKorting} />}
        </div>
      )}

      {fout && (
        <p role="alert" className="mt-4 text-alert">
          {fout}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {stap > 0 && (
          <button type="button" onClick={() => naar(stap - 1)} disabled={bezig} className="rounded-md border-2 border-ink px-6 py-3 font-semibold hover:bg-mist disabled:opacity-60">
            Vorige
          </button>
        )}
        {stap < stappen.length - 1 ? (
          <button type="button" onClick={() => naar(stap + 1)} disabled={bezig} className="rounded-md bg-ink px-7 py-3 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60">
            {bezig ? "Bezig met opslaan…" : "Opslaan en verder"}
          </button>
        ) : (
          <button
            type="button"
            onClick={indienen}
            disabled={bezig || mist.vragen.length + mist.fotos.length > 0}
            className="rounded-md bg-plate px-7 py-3 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep disabled:opacity-60"
          >
            {bezig ? "Bezig met indienen…" : "Indienen bij de beoordelaar"}
          </button>
        )}
      </div>
      <p className="mt-4 text-sm text-ink-soft">Uw antwoorden worden bij elke stap bewaard. U kunt stoppen en later verdergaan via de link in uw e-mail.</p>
    </div>
  );
}

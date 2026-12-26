"use client";

import { meet } from "@/lib/meten";
import { useEffect, useMemo, useState, useTransition } from "react";
import { vraagAfspraakAan } from "@/app/afspraak/[token]/acties";
import {
  DAGDEEL_NAAM,
  datumVoluit,
  euroPrecies,
  EXTRA_KORTING,
  MAX_EXTRA,
  totaalPrijs,
  type Dagdeel,
  type KalenderDag,
} from "@/lib/afspraak-kalender";
import { isGeldigKentekenFormaat, normaliseerKenteken } from "@/lib/vehicle";

const invoer = "w-full rounded-md border border-line bg-white px-3 py-2.5 text-lg";
const WEEKDAGEN = ["ma", "di", "wo", "do", "vr", "za", "zo"];

type Adres = { straat: string; postcode: string; plaats: string };
type Extra = { id: number; kenteken: string; omschrijving: string; zoeken?: boolean };

/** Kleur per prijs, zoals bij vliegtickets: groen is de voordeligste dag. */
const KLEUR: Record<KalenderDag["soort"], string> = {
  standaard: "text-ok",
  spoed: "text-amber-700",
  zaterdag: "text-amber-700",
  gesloten: "text-ink-soft",
};

const kortePrijs = (n: number) => (Number.isInteger(n) ? `€${n}` : `€${n.toFixed(2).replace(".", ",")}`);

function Veld({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block font-semibold">{label}</span>
      {hint && <span className="block text-sm text-ink-soft">{hint}</span>}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

function AdresVelden({ waarde, onWijzig, naam }: { waarde: Adres; onWijzig: (a: Adres) => void; naam: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1.4fr]">
      <Veld label="Straat en huisnummer">
        <input autoComplete={`${naam} address-line1`} value={waarde.straat} onChange={(e) => onWijzig({ ...waarde, straat: e.target.value })} className={invoer} />
      </Veld>
      <Veld label="Postcode">
        <input autoComplete={`${naam} postal-code`} maxLength={7} value={waarde.postcode} onChange={(e) => onWijzig({ ...waarde, postcode: e.target.value })} className={`${invoer} uppercase`} />
      </Veld>
      <Veld label="Plaats">
        <input autoComplete={`${naam} address-level2`} value={waarde.plaats} onChange={(e) => onWijzig({ ...waarde, plaats: e.target.value })} className={invoer} />
      </Veld>
    </div>
  );
}

function Kalender({ dagen, gekozen, onKies }: { dagen: KalenderDag[]; gekozen: string | null; onKies: (d: string) => void }) {
  const maanden = useMemo(() => {
    const per = new Map<string, KalenderDag[]>();
    for (const d of dagen) {
      const m = d.datum.slice(0, 7);
      if (!per.has(m)) per.set(m, []);
      per.get(m)!.push(d);
    }
    return [...per.entries()];
  }, [dagen]);
  const [index, setIndex] = useState(0);
  const lijst = maanden[index][1];
  const eerste = new Date(`${lijst[0].datum}T00:00:00Z`);
  const dagNr = Number(lijst[0].datum.slice(8, 10));
  // Lege vakjes: dagen van deze maand die al voorbij zijn, plus de weekdag-verschuiving van de 1e.
  const startWeekdag = (new Date(Date.UTC(eerste.getUTCFullYear(), eerste.getUTCMonth(), 1)).getUTCDay() + 6) % 7;
  const voorbij = Array.from({ length: dagNr - 1 }, (_, i) => i + 1);
  const titel = eerste.toLocaleDateString("nl-NL", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIndex((i) => i - 1)}
          disabled={index === 0}
          aria-label="Vorige maand"
          className="rounded-md border border-line px-3 py-1.5 text-lg disabled:opacity-30"
        >
          ‹
        </button>
        <p className="font-display text-xl font-bold capitalize" aria-live="polite">
          {titel}
        </p>
        <button
          type="button"
          onClick={() => setIndex((i) => i + 1)}
          disabled={index === maanden.length - 1}
          aria-label="Volgende maand"
          className="rounded-md border border-line px-3 py-1.5 text-lg disabled:opacity-30"
        >
          ›
        </button>
      </div>
      <div role="grid" aria-label={`Beschikbare dagen in ${titel}`} className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAGEN.map((w) => (
          <div key={w} className="pb-1 text-sm font-semibold text-ink-soft">
            {w}
          </div>
        ))}
        {Array.from({ length: startWeekdag }, (_, i) => (
          <div key={`leeg${i}`} />
        ))}
        {voorbij.map((n) => (
          <div key={`v${n}`} className="rounded-md py-2 text-ink-soft/40">
            <span className="block">{n}</span>
            <span className="block text-xs">&nbsp;</span>
          </div>
        ))}
        {lijst.map((d) => {
          const n = Number(d.datum.slice(8, 10));
          const dicht = d.prijs === null;
          const actief = gekozen === d.datum;
          return (
            <button
              key={d.datum}
              type="button"
              disabled={dicht}
              onClick={() => onKies(d.datum)}
              aria-pressed={actief}
              aria-label={`${datumVoluit(d.datum)}: ${dicht ? `niet beschikbaar (${d.reden})` : euroPrecies(d.prijs!)}`}
              title={dicht ? d.reden : undefined}
              className={`rounded-md border py-2 transition-colors ${
                actief ? "border-ink bg-plate font-bold" : dicht ? "cursor-not-allowed border-transparent bg-mist/50 text-ink-soft/60" : "border-line hover:border-ink hover:bg-plate/20"
              }`}
            >
              <span className={`block ${dicht ? "line-through" : "font-semibold"}`}>{n}</span>
              <span className={`block text-[0.7rem] leading-tight sm:text-xs ${actief ? "text-ink" : KLEUR[d.soort]}`}>{dicht ? "–" : kortePrijs(d.prijs!)}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-ink-soft">Zoekt u de voordeligste dag? Kijk ook in de volgende maand.</p>
    </div>
  );
}

export function AfspraakPlanner({ token, dagen, woonplaats, voertuig }: { token: string; dagen: KalenderDag[]; woonplaats: string; voertuig: string }) {
  const [datum, setDatum] = useState<string | null>(null);
  // Dagprijzen voor dit voertuig, uit de kalender die de server meegeeft.
  const prijzen = {
    standaard: dagen.find((d) => d.soort === "standaard")?.prijs ?? 0,
    spoed: dagen.find((d) => d.soort === "spoed")?.prijs ?? 0,
    zaterdag: dagen.find((d) => d.soort === "zaterdag")?.prijs ?? 0,
  };
  const [dagdeel, setDagdeel] = useState<Dagdeel | null>(null);
  const [adres, setAdres] = useState<Adres>({ straat: "", postcode: "", plaats: woonplaats });
  const [anderAdres, setAnderAdres] = useState(false);
  const [taxatieAdres, setTaxatieAdres] = useState<Adres>({ straat: "", postcode: "", plaats: "" });
  const [extra, setExtra] = useState<Extra[]>([]);
  const [toelichting, setToelichting] = useState("");
  const [fout, setFout] = useState<string | null>(null);
  const [klaar, setKlaar] = useState(false);
  const [bezig, start] = useTransition();
  useEffect(() => meet("planner_gestart", { product: "fysiek" }), []);

  const dag = dagen.find((d) => d.datum === datum) ?? null;
  const prijs = dag?.prijs != null ? totaalPrijs(dag.prijs, extra.filter((x) => x.kenteken || x.omschrijving).length || extra.length) : null;

  const nieuwId = () => Math.max(0, ...extra.map((x) => x.id)) + 1;
  const wijzigExtra = (id: number, w: Partial<Extra>) => setExtra((l) => l.map((x) => (x.id === id ? { ...x, ...w } : x)));

  // Merk en model opzoeken bij de RDW zodra er een geldig kenteken staat.
  async function zoekKenteken(x: Extra) {
    if (!isGeldigKentekenFormaat(x.kenteken) || x.omschrijving) return;
    wijzigExtra(x.id, { zoeken: true });
    try {
      const res = await fetch(`/api/kenteken/${normaliseerKenteken(x.kenteken)}`);
      const data = (await res.json()) as { status: string; vehicle?: { merk: string; model: string; bouwjaar?: number } };
      if (data.status === "gevonden" && data.vehicle)
        wijzigExtra(x.id, { omschrijving: `${data.vehicle.merk} ${data.vehicle.model}${data.vehicle.bouwjaar ? ` (${data.vehicle.bouwjaar})` : ""}`, zoeken: false });
      else wijzigExtra(x.id, { zoeken: false });
    } catch {
      wijzigExtra(x.id, { zoeken: false });
    }
  }

  function verstuur(e: React.FormEvent) {
    e.preventDefault();
    if (!datum) return setFout("Kies een datum in de kalender.");
    if (!dagdeel) return setFout("Kies of u de voorkeur geeft aan de ochtend of de middag.");
    if (!adres.straat.trim() || !adres.postcode.trim() || !adres.plaats.trim()) return setFout("Vul uw adres in.");
    if (anderAdres && (!taxatieAdres.straat.trim() || !taxatieAdres.postcode.trim() || !taxatieAdres.plaats.trim()))
      return setFout("Vul het adres in waar de taxatie plaatsvindt.");
    setFout(null);
    start(async () => {
      const u = await vraagAfspraakAan(token, {
        datum,
        dagdeel,
        adres,
        taxatieAdres: anderAdres ? taxatieAdres : null,
        extra: extra.map((x) => ({ kenteken: x.kenteken.trim() || undefined, omschrijving: x.omschrijving.trim() || undefined })),
        toelichting: toelichting.trim() || undefined,
      }).catch(() => ({ status: "fout" as const, melding: "Versturen lukte niet. Probeer het opnieuw." }));
      if (u.status === "ok") {
        meet("afspraak_aangevraagd", { product: "fysiek", value: prijs ? Math.round((prijs.totaal / 1.21) * 100) / 100 : 0, currency: "EUR", dagsoort: dag?.soort });
        setKlaar(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else setFout(u.melding);
    });
  }

  if (klaar)
    return (
      <div role="status" className="mt-8 rounded-lg border border-ok/40 bg-white px-6 py-6">
        <h2 className="font-display text-2xl font-bold">Uw afspraakverzoek is ontvangen</h2>
        <p className="mt-2 text-lg">
          Uw voorkeur: <strong>{datum && datumVoluit(datum)}</strong>, {dagdeel && DAGDEEL_NAAM[dagdeel].toLowerCase()}.
        </p>
        <p className="mt-2 text-ink-soft">
          Wij controleren onze planning en bevestigen zo snel mogelijk of dit lukt. U ontvangt een e-mail met de bevestiging van uw aanvraag. Bij vragen nemen wij
          contact met u op.
        </p>
      </div>
    );

  return (
    <form onSubmit={verstuur} noValidate className="mt-8 space-y-10">
      <section>
        <h2 className="font-display text-2xl font-bold">1. Kies een datum</h2>
        <p className="mt-1 text-ink-soft">De prijs verschilt per dag. Alle prijzen zijn inclusief btw.</p>
        <div className="mt-4">
          <Kalender dagen={dagen} gekozen={datum} onKies={(d) => {
            meet("datum_gekozen", { product: "fysiek", dagsoort: dagen.find((x) => x.datum === d)?.soort });
            setDatum(d);
          }} />
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <li>
            <span className="font-semibold text-ok">{euroPrecies(prijzen.standaard)}</span> werkdag
          </li>
          <li>
            <span className="font-semibold text-amber-700">{euroPrecies(prijzen.spoed)}</span> eerstvolgende 2 werkdagen
          </li>
          <li>
            <span className="font-semibold text-amber-700">{euroPrecies(prijzen.zaterdag)}</span> zaterdag
          </li>
          <li className="text-ink-soft">Zon- en feestdagen gesloten</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold">2. Welk dagdeel heeft uw voorkeur?</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {(Object.keys(DAGDEEL_NAAM) as Dagdeel[]).map((d) => (
            <label
              key={d}
              className="cursor-pointer rounded-md border border-line bg-white px-5 py-3 text-lg has-[:checked]:border-ink has-[:checked]:bg-plate/25 has-[:checked]:font-semibold"
            >
              <input type="radio" name="dagdeel" value={d} checked={dagdeel === d} onChange={() => setDagdeel(d)} className="sr-only" />
              {DAGDEEL_NAAM[d]}
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold">3. Uw adres</h2>
        <AdresVelden naam="home" waarde={adres} onWijzig={setAdres} />
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={anderAdres} onChange={(e) => setAnderAdres(e.target.checked)} className="mt-1 h-5 w-5 accent-ink" />
          <span>De taxatie vindt plaats op een ander adres (bijvoorbeeld een stalling of garage)</span>
        </label>
        {anderAdres && (
          <div className="rounded-lg border border-line bg-mist/40 p-4">
            <p className="mb-3 font-semibold">Adres van de taxatie</p>
            <AdresVelden naam="shipping" waarde={taxatieAdres} onWijzig={setTaxatieAdres} />
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold">4. Meer voertuigen laten taxeren?</h2>
        <p className="mt-1 text-ink-soft">
          Staan er op hetzelfde adres meer voertuigen die getaxeerd moeten worden? Voeg ze toe. Elk extra voertuig krijgt {Math.round(EXTRA_KORTING * 100)}% korting
          {prijs ? ` (${euroPrecies(prijs.perExtra)} op de gekozen dag)` : ""}.
        </p>
        <p className="mt-3 rounded-md bg-mist/50 px-4 py-2">
          <span className="text-ink-soft">Voertuig 1:</span> <strong>{voertuig}</strong>
        </p>
        {extra.length > 0 && (
          <ul className="mt-3 space-y-3">
            {extra.map((x, i) => (
              <li key={x.id} className="grid items-end gap-3 rounded-md border border-line bg-white p-3 sm:grid-cols-[1fr_2fr_auto]">
                <Veld label={`Voertuig ${i + 2}: kenteken`}>
                  <input
                    value={x.kenteken}
                    onChange={(e) => wijzigExtra(x.id, { kenteken: e.target.value })}
                    onBlur={() => zoekKenteken(x)}
                    maxLength={10}
                    placeholder="bijv. 12-AB-34"
                    className={`${invoer} uppercase`}
                  />
                </Veld>
                <Veld label="Merk en model">
                  <input
                    value={x.omschrijving}
                    onChange={(e) => wijzigExtra(x.id, { omschrijving: e.target.value })}
                    placeholder={x.zoeken ? "Opzoeken bij de RDW…" : "Wordt ingevuld bij een kenteken"}
                    className={invoer}
                  />
                </Veld>
                <button type="button" onClick={() => setExtra((l) => l.filter((y) => y.id !== x.id))} className="py-2.5 text-eu underline underline-offset-4">
                  Verwijderen
                </button>
              </li>
            ))}
          </ul>
        )}
        {extra.length < MAX_EXTRA && (
          <button
            type="button"
            onClick={() => setExtra((l) => [...l, { id: nieuwId(), kenteken: "", omschrijving: "" }])}
            className="mt-3 rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist"
          >
            + Voertuig toevoegen
          </button>
        )}
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold">5. Toelichting (optioneel)</h2>
        <Veld label="Is er iets dat wij moeten weten?" hint="Bijvoorbeeld: de auto staat in een gesloten loods, of u bent alleen na 10.00 uur thuis.">
          <textarea value={toelichting} onChange={(e) => setToelichting(e.target.value)} rows={4} maxLength={1500} className={invoer} />
        </Veld>
      </section>

      <section className="rounded-lg border-2 border-ink bg-white px-6 py-5">
        <h2 className="font-display text-xl font-bold">Overzicht</h2>
        {dag && prijs ? (
          <dl className="mt-3 divide-y divide-mist">
            <div className="flex justify-between gap-4 py-2">
              <dt>
                {datumVoluit(dag.datum)}
                {dagdeel ? `, ${dagdeel}` : ""}
              </dt>
              <dd className="font-medium">{euroPrecies(prijs.hoofd)}</dd>
            </div>
            {extra.length > 0 && (
              <div className="flex justify-between gap-4 py-2">
                <dt>
                  {extra.length} extra {extra.length === 1 ? "voertuig" : "voertuigen"} × {euroPrecies(prijs.perExtra)}
                </dt>
                <dd className="font-medium">{euroPrecies(prijs.extra)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 py-2 text-lg font-bold">
              <dt>Totaal inclusief btw</dt>
              <dd>{euroPrecies(prijs.totaal)}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-ink-soft">Kies een datum om de prijs te zien.</p>
        )}
        <p className="mt-4 border-l-4 border-plate pl-4">
          <strong>Wij nemen snel contact met u op.</strong> Hier geeft u aan wat uw voorkeur heeft; wij controleren onze planning en bevestigen zo snel mogelijk of dit
          lukt. Bij vragen nemen wij contact met u op.
        </p>
        {fout && (
          <p role="alert" className="mt-4 text-alert">
            {fout}
          </p>
        )}
        <button
          type="submit"
          disabled={bezig}
          className="mt-5 rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep disabled:opacity-60"
        >
          {bezig ? "Bezig met versturen…" : "Afspraak aanvragen"}
        </button>
      </section>
    </form>
  );
}

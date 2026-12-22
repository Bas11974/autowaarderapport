"use client";

import { useActionState, useState } from "react";
import { bewaarAfspraak, bewaarGebruikerActie, bewaarProfielActie, bewaarSjabloonActie, maakAfspraakActie, type BeheerUitkomst } from "@/app/beheer/acties";

const START: BeheerUitkomst = { status: "leeg" };
export const invoer = "w-full rounded-md border border-line bg-white px-3 py-2";

function Melding({ u }: { u: BeheerUitkomst }) {
  if (u.status === "leeg" || !u.melding) return null;
  return (
    <p role={u.status === "fout" ? "alert" : "status"} className={`rounded-md border px-4 py-2 ${u.status === "fout" ? "border-alert/40 text-alert" : "border-ok/40 text-ok"} bg-white`}>
      {u.melding}
    </p>
  );
}

function Veld({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold">{label}</span>
      {hint && <span className="block text-xs text-ink-soft">{hint}</span>}
      <span className="mt-1 block">{children}</span>
    </label>
  );
}

export type PlanWaarden = {
  id: string;
  status: string;
  datum: string;
  tijd_van: string;
  tijd_tot: string;
  totaal: string;
  eigenaar: string;
  notities_intern: string;
  dagdeel: string;
};

const SNEL = { ochtend: [["08:30", "09:30"], ["10:00", "11:00"], ["11:00", "12:00"]], middag: [["12:30", "13:30"], ["14:00", "15:00"], ["15:30", "16:30"]] } as const;

export function PlanFormulier({ w, gebruikers, prijzen }: { w: PlanWaarden; gebruikers: { email: string; naam: string }[]; prijzen: Record<string, number> }) {
  const [u, actie, bezig] = useActionState(bewaarAfspraak, START);
  const [datum, setDatum] = useState(w.datum);
  const [van, setVan] = useState(w.tijd_van);
  const [tot, setTot] = useState(w.tijd_tot);
  const dagprijs = prijzen[datum];
  const snel = SNEL[(w.dagdeel as keyof typeof SNEL) || "ochtend"] ?? SNEL.ochtend;
  return (
    <form action={actie} className="space-y-4">
      <input type="hidden" name="id" value={w.id} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Veld label="Datum" hint={dagprijs ? `Tarief op deze dag: € ${dagprijs.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}` : "Klantprijs blijft zoals aangevraagd"}>
          <input type="date" name="datum" value={datum} onChange={(e) => setDatum(e.target.value)} className={invoer} />
        </Veld>
        <Veld label="Van">
          <input type="time" name="tijd_van" value={van} onChange={(e) => setVan(e.target.value)} step={900} className={invoer} />
        </Veld>
        <Veld label="Tot">
          <input type="time" name="tijd_tot" value={tot} onChange={(e) => setTot(e.target.value)} step={900} className={invoer} />
        </Veld>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-ink-soft">Snel kiezen ({w.dagdeel || "ochtend"}):</span>
        {snel.map(([a, b]) => (
          <button
            key={a}
            type="button"
            onClick={() => {
              setVan(a);
              setTot(b);
            }}
            className="rounded-md border border-line bg-white px-2 py-1 hover:bg-mist"
          >
            {a}-{b}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Veld label="Totaalprijs incl. btw">
          <input name="totaal" inputMode="decimal" defaultValue={w.totaal} className={invoer} />
        </Veld>
        <Veld label="Taxateur / eigenaar">
          <select name="eigenaar" defaultValue={w.eigenaar} className={invoer}>
            <option value="">Nog niemand</option>
            {gebruikers.map((g) => (
              <option key={g.email} value={g.email}>
                {g.naam}
              </option>
            ))}
          </select>
        </Veld>
        <Veld label="Status">
          <select name="status" defaultValue={w.status} className={invoer}>
            <option value="open">Wacht op klant</option>
            <option value="aangevraagd">Te plannen</option>
            <option value="bevestigd">Ingepland</option>
            <option value="uitgevoerd">Uitgevoerd</option>
            <option value="geannuleerd">Geannuleerd</option>
          </select>
        </Veld>
      </div>
      <Veld label="Interne notities" hint="Alleen zichtbaar in het beheer.">
        <textarea name="notities_intern" rows={4} defaultValue={w.notities_intern} className={invoer} />
      </Veld>
      <Melding u={u} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" name="actie" value="opslaan" disabled={bezig} className="rounded-md border-2 border-ink bg-white px-5 py-2 font-semibold hover:bg-mist disabled:opacity-60">
          Opslaan
        </button>
        <button type="submit" name="actie" value="bevestigen" disabled={bezig} className="rounded-md bg-ink px-5 py-2 font-semibold text-white hover:bg-ink/90 disabled:opacity-60">
          {bezig ? "Bezig…" : w.status === "bevestigd" ? "Opslaan en nieuwe bevestiging sturen" : "Opslaan en afspraakbevestiging sturen"}
        </button>
      </div>
    </form>
  );
}

export function NieuweAanvraagFormulier({ dagen }: { dagen: { datum: string; label: string }[] }) {
  const [u, actie, bezig] = useActionState(maakAfspraakActie, START);
  const [vervolg, setVervolg] = useState<"link" | "zelf">("link");
  return (
    <form action={actie} className="max-w-2xl space-y-4 rounded-xl border border-line bg-white p-6">
      <p className="font-semibold">Taxatie op locatie</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Veld label="Naam">
          <input name="naam" className={invoer} />
        </Veld>
        <Veld label="E-mailadres">
          <input name="email" type="email" className={invoer} />
        </Veld>
        <Veld label="Telefoonnummer">
          <input name="telefoon" type="tel" className={invoer} />
        </Veld>
        <Veld label="Woonplaats">
          <input name="woonplaats" className={invoer} />
        </Veld>
        <Veld label="Kenteken" hint="Merk en model halen we bij de RDW op.">
          <input name="kenteken" className={`${invoer} uppercase`} />
        </Veld>
        <Veld label="Merk en model (zonder kenteken)">
          <div className="flex gap-2">
            <input name="merk" placeholder="Merk" className={invoer} />
            <input name="model" placeholder="Model" className={invoer} />
          </div>
        </Veld>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold">Vervolg</legend>
        <label className="flex items-center gap-2">
          <input type="radio" name="vervolg" value="link" checked={vervolg === "link"} onChange={() => setVervolg("link")} className="accent-ink" />
          Klant kiest zelf een datum: stuur de mail met de plannerlink
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="vervolg" value="zelf" checked={vervolg === "zelf"} onChange={() => setVervolg("zelf")} className="accent-ink" />
          Ik plan zelf in (telefonisch afgesproken)
        </label>
      </fieldset>
      {vervolg === "zelf" && (
        <Veld label="Afgesproken dag" hint="Bepaalt de prijs. Tijd en bevestiging stelt u in op de volgende pagina.">
          <select name="datum" className={invoer}>
            {dagen.map((d) => (
              <option key={d.datum} value={d.datum}>
                {d.label}
              </option>
            ))}
          </select>
        </Veld>
      )}
      <Melding u={u} />
      <button type="submit" disabled={bezig} className="rounded-md bg-eu px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : "Aanvraag aanmaken"}
      </button>
    </form>
  );
}

export function SjabloonFormulier({ sleutel, onderwerp, tekst, variabelen, blokken }: { sleutel: string; onderwerp: string; tekst: string; variabelen: string[]; blokken: string[] }) {
  const [u, actie, bezig] = useActionState(bewaarSjabloonActie, START);
  const [t, setT] = useState(tekst);
  const voegIn = (v: string) => setT((x) => `${x}${x.endsWith("\n") || !x ? "" : " "}{{${v}}}`);
  return (
    <form action={actie} className="space-y-4">
      <input type="hidden" name="sleutel" value={sleutel} />
      <Veld label="Onderwerp">
        <input name="onderwerp" defaultValue={onderwerp} className={invoer} />
      </Veld>
      <Veld label="Tekst" hint="Lege regel = nieuwe alinea. **tekst** wordt vet, [tekst](/pagina) wordt een link naar de site. Zet {{knop}} of {{gegevens}} op een eigen regel.">
        <textarea name="tekst" value={t} onChange={(e) => setT(e.target.value)} rows={16} className={`${invoer} font-mono text-sm`} />
      </Veld>
      <div className="flex flex-wrap gap-2 text-sm">
        <span className="text-ink-soft">Invoegen:</span>
        {[...variabelen, ...blokken].map((v) => (
          <button key={v} type="button" onClick={() => voegIn(v)} className="rounded border border-line bg-white px-2 py-0.5 font-mono hover:bg-mist">
            {`{{${v}}}`}
          </button>
        ))}
      </div>
      <Melding u={u} />
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : "Opslaan"}
      </button>
    </form>
  );
}

export function GebruikerFormulier({
  rechten,
  rollen,
  waarde,
}: {
  rechten: Record<string, string>;
  rollen: Record<string, { naam: string; rechten: string[] }>;
  waarde?: { email: string; naam: string; rol: string; rechten: string[]; actief: boolean; extra_email?: string | null };
}) {
  const [u, actie, bezig] = useActionState(bewaarGebruikerActie, START);
  const [rol, setRol] = useState(waarde?.rol ?? "planner");
  const [aan, setAan] = useState<string[]>(waarde?.rechten ?? rollen.planner.rechten);
  return (
    <form action={actie} className="space-y-4">
      {waarde && <input type="hidden" name="bestaand" value="ja" />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Veld label="Naam">
          <input name="naam" defaultValue={waarde?.naam} className={invoer} />
        </Veld>
        <Veld label="E-mailadres">
          <input name="email" type="email" defaultValue={waarde?.email} readOnly={!!waarde} className={`${invoer} ${waarde ? "bg-mist" : ""}`} />
        </Veld>
        <Veld label="Tweede e-mailadres (optioneel)">
          <input name="extra_email" type="email" defaultValue={waarde?.extra_email ?? ""} className={invoer} />
        </Veld>
        <Veld label="Rol">
          <select
            name="rol"
            value={rol}
            onChange={(e) => {
              setRol(e.target.value);
              if (e.target.value !== "eigen") setAan(rollen[e.target.value].rechten);
            }}
            className={invoer}
          >
            {Object.entries(rollen).map(([k, r]) => (
              <option key={k} value={k}>
                {r.naam}
              </option>
            ))}
          </select>
        </Veld>
      </div>
      <fieldset>
        <legend className="text-sm font-semibold">Rechten</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {Object.entries(rechten).map(([k, label]) => (
            <label key={k} className="flex items-start gap-2">
              <input
                type="checkbox"
                name="rechten"
                value={k}
                checked={aan.includes(k)}
                onChange={(e) => {
                  setRol("eigen");
                  setAan((l) => (e.target.checked ? [...l, k] : l.filter((x) => x !== k)));
                }}
                className="mt-1 h-4 w-4 accent-ink"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {waarde && (
        <label className="flex items-center gap-2">
          <input type="checkbox" name="actief" value="ja" defaultChecked={waarde.actief} className="h-4 w-4 accent-ink" />
          Actief (kan inloggen)
        </label>
      )}
      <Melding u={u} />
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : waarde ? "Opslaan" : "Gebruiker toevoegen en uitnodigen"}
      </button>
    </form>
  );
}

export function ProfielFormulier({ waarde }: { waarde: { email: string; naam: string; extra_email?: string | null } }) {
  const [u, actie, bezig] = useActionState(bewaarProfielActie, START);
  return (
    <form action={actie} className="max-w-xl space-y-4 rounded-xl border border-line bg-white p-6">
      <Veld label="Naam">
        <input name="naam" defaultValue={waarde.naam} className={invoer} />
      </Veld>
      <Veld label="E-mailadres">
        <input value={waarde.email} readOnly className={`${invoer} bg-mist`} />
      </Veld>
      <Veld label="Tweede e-mailadres (optioneel)">
        <input name="extra_email" type="email" defaultValue={waarde.extra_email ?? ""} className={invoer} />
      </Veld>
      <p className="text-sm text-ink-soft">Inloglinks en meldingen gaan naar beide adressen. U kunt met beide adressen een inloglink aanvragen.</p>
      <Melding u={u} />
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : "Opslaan"}
      </button>
    </form>
  );
}

"use client";

import { startTransition, useActionState } from "react";
import { bewaarProfessionalActie, voegNotitieToeActie, type BeheerUitkomst } from "@/app/beheer/acties";
import type { Aanbrenger } from "@/lib/opslag";

const START: BeheerUitkomst = { status: "leeg" };
const invoer = "w-full rounded-md border border-line bg-white px-3 py-2";
const SOORTEN = ["Accountant", "Boekhouder", "Belastingadviseur", "Autodealer", "Anders"];

function Melding({ u }: { u: BeheerUitkomst }) {
  if (u.status === "leeg") return null;
  return (
    <p role={u.status === "fout" ? "alert" : "status"} className={u.status === "fout" ? "text-alert" : "text-ok"}>
      {u.melding}
    </p>
  );
}

function Veld({ label, hint, breed, children }: { label: string; hint?: string; breed?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${breed ? "sm:col-span-2" : ""}`}>
      <span className="block text-sm font-semibold">{label}</span>
      <span className="mt-1 block">{children}</span>
      {hint && <span className="mt-1 block text-sm text-ink-soft">{hint}</span>}
    </label>
  );
}

export function ProfessionalFormulier({ a, standaard }: { a: Aanbrenger; standaard: number }) {
  const [u, actie, bezig] = useActionState(bewaarProfessionalActie, START);
  // Na opslaan komt de pagina met verse gegevens terug; de sleutel zorgt dat de velden die overnemen.
  return (
    <form
      key={JSON.stringify(a)}
      // Niet via action: dan zou React de velden leegmaken als er een fout in zit.
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => actie(fd));
      }}
      className="space-y-8 rounded-xl border border-line bg-white p-5">
      <input type="hidden" name="id" value={a.id} />
      <fieldset>
        <legend className="font-display text-xl font-bold">Gegevens onderneming</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Veld label="Bedrijfsnaam">
            <input name="kantoor" defaultValue={a.kantoor} className={invoer} />
          </Veld>
          <Veld label="Soort">
            <select name="soort" defaultValue={a.soort} className={invoer}>
              {SOORTEN.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Veld>
          <Veld label="Contactpersoon">
            <input name="naam" defaultValue={a.naam} className={invoer} />
          </Veld>
          <Veld label="Telefoonnummer">
            <input name="telefoon" type="tel" defaultValue={a.telefoon ?? ""} className={invoer} />
          </Veld>
          <Veld label="E-mailadres" hint="Hiermee logt de professional in; niet te wijzigen." breed>
            <input value={a.email} readOnly className={`${invoer} bg-mist`} />
          </Veld>
          <Veld label="Straat en huisnummer" breed>
            <input name="straat" defaultValue={a.straat ?? ""} className={invoer} />
          </Veld>
          <Veld label="Postcode">
            <input name="postcode" defaultValue={a.postcode ?? ""} className={invoer} />
          </Veld>
          <Veld label="Plaats">
            <input name="plaats" defaultValue={a.plaats ?? ""} className={invoer} />
          </Veld>
          <Veld label="KvK-nummer">
            <input name="kvk" inputMode="numeric" defaultValue={a.kvk ?? ""} className={invoer} />
          </Veld>
          <Veld label="Btw-nummer">
            <input name="btw_nummer" defaultValue={a.btw_nummer ?? ""} className={invoer} />
          </Veld>
          <Veld label="Website" breed>
            <input name="website" defaultValue={a.website ?? ""} className={invoer} />
          </Veld>
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-display text-xl font-bold">Provisieafspraken</legend>
        <div className="mt-4 grid gap-4">
          <Veld label="Provisie per uitgevoerde taxatie op locatie (€)" hint={`Leeg is de standaard van € ${standaard}. De professional ziet dit bedrag in het portaal.`}>
            <input name="provisie_fysiek" inputMode="decimal" defaultValue={a.provisie_fysiek == null ? "" : String(a.provisie_fysiek).replace(".", ",")} className={`${invoer} max-w-40`} />
          </Veld>
          <Veld label="Overige afspraken" hint="Alleen zichtbaar in het beheer.">
            <textarea name="provisie_afspraken" rows={4} defaultValue={a.provisie_afspraken ?? ""} className={invoer} />
          </Veld>
        </div>
      </fieldset>
      <label className="flex items-start gap-2">
        <input type="checkbox" name="actief" value="ja" defaultChecked={a.actief !== false} className="mt-1 h-4 w-4 accent-ink" />
        <span>
          <strong>Actief</strong>
          <span className="block text-sm text-ink-soft">Zonder vinkje kan de professional geen klanten meer uitnodigen. Links van bestaande klanten blijven werken.</span>
        </span>
      </label>
      <Melding u={u} />
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : "Opslaan"}
      </button>
    </form>
  );
}

export function NotitieFormulier({ id }: { id: string }) {
  const [u, actie, bezig] = useActionState(voegNotitieToeActie, START);
  return (
    <form action={actie} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <label className="block">
        <span className="sr-only">Nieuwe notitie</span>
        <textarea name="tekst" rows={3} maxLength={4000} placeholder="Wat is er besproken?" className={invoer} />
      </label>
      <Melding u={u} />
      <button type="submit" disabled={bezig} className="rounded-md border-2 border-ink px-4 py-1.5 font-semibold hover:bg-mist disabled:opacity-60">
        {bezig ? "Bezig…" : "Notitie toevoegen"}
      </button>
    </form>
  );
}

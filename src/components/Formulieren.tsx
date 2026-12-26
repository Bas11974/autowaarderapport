"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import {
  boekVerzoek,
  plaatsReview,
  maakKlantVerzoek,
  meldAanbrengerAan,
  vraagInloglinkAan,
  vraagBeheerInloglinkAan,
  voegGarageAutoToe,
  werkGarageAutoBijActie,
  type Uitkomst,
} from "@/app/acties";
import { EenheidKeuze } from "@/components/EenheidKeuze";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

type Poging = Uitkomst & { n: number };
const START: Poging = { status: "leeg", n: 0 };

/**
 * React zet een formulier na versturen terug naar de beginwaarden. Bij een foutmelding willen we
 * de ingevulde waarden houden, dus tellen we de pogingen en bouwen we het formulier per poging
 * opnieuw op (key), met de waarden van de vorige poging als beginwaarde.
 */
function useFormulier(actie: (u: Uitkomst, fd: FormData) => Promise<Uitkomst>) {
  return useActionState<Poging, FormData>(async (vorige, fd) => ({ ...(await actie(vorige, fd)), n: vorige.n + 1 }), START);
}
const invoer = "w-full rounded-md border border-line bg-white px-3 py-2.5 text-lg";
const knop = "rounded-md bg-ink px-6 py-3 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60";

export function Veld({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block font-semibold">{label}</span>
      {hint && <span className="block text-sm text-ink-soft">{hint}</span>}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

function Fout({ u }: { u: Uitkomst }) {
  if (u.status !== "fout") return null;
  return (
    <p role="alert" className="text-alert">
      {u.melding}
    </p>
  );
}

function Akkoord() {
  return (
    <label className="flex items-start gap-3">
      <input type="checkbox" name="akkoord" value="ja" className="mt-1 h-5 w-5 accent-ink" />
      <span>
        Ik ga akkoord met de{" "}
        <Link href="/voorwaarden" target="_blank" className="text-eu underline underline-offset-4">
          voorwaarden
        </Link>{" "}
        en de{" "}
        <Link href="/privacy" target="_blank" className="text-eu underline underline-offset-4">
          privacyverklaring
        </Link>
        .
      </span>
    </label>
  );
}

// ---------- inloggen ----------

export function InlogFormulier({ doel }: { doel: "portaal" | "garage" | "beheer" }) {
  const [u, actie, bezig] = useFormulier(doel === "beheer" ? vraagBeheerInloglinkAan : vraagInloglinkAan);
  if (u.status === "ok")
    return (
      <div role="status" className="rounded-lg border border-ok/40 bg-white px-6 py-6">
        <h2 className="font-display text-2xl font-bold">Kijk in uw mailbox</h2>
        <p className="mt-2 text-ink-soft">
          Als dit adres bij ons bekend is, staat er binnen een minuut een inloglink in uw mailbox. De link is 30 minuten geldig. Geen mail? Kijk
          ook in uw map met ongewenste mail.
        </p>
      </div>
    );
  return (
    <form key={u.n} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <input type="hidden" name="doel" value={doel} />
      <Veld label="E-mailadres" hint="We sturen u een link waarmee u direct inlogt. U heeft geen wachtwoord nodig.">
        <input name="email" type="email" autoComplete="email" required defaultValue={u.velden?.email} className={invoer} />
      </Veld>
      <Fout u={u} />
      <button type="submit" disabled={bezig} className={knop}>
        {bezig ? "Bezig met versturen…" : "Stuur mij een inloglink"}
      </button>
    </form>
  );
}

// ---------- portaal ----------

export function AanmeldFormulier() {
  const [u, actie, bezig] = useFormulier(meldAanbrengerAan);
  if (u.status === "ok")
    return (
      <div role="status" className="rounded-lg border border-ok/40 bg-white px-6 py-6">
        <h2 className="font-display text-2xl font-bold">U bent aangemeld</h2>
        <p className="mt-2 text-ink-soft">We hebben u een inloglink gestuurd. Daarmee komt u direct in het portaal en kunt u uw eerste klant uitnodigen.</p>
      </div>
    );
  const v = u.velden ?? {};
  return (
    <form key={u.n} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Uw naam">
          <input name="naam" autoComplete="name" defaultValue={v.naam} className={invoer} />
        </Veld>
        <Veld label="Kantoor of bedrijf">
          <input name="kantoor" autoComplete="organization" defaultValue={v.kantoor} className={invoer} />
        </Veld>
      </div>
      <Veld label="Ik ben">
        <select name="soort" defaultValue={v.soort ?? ""} className={`${invoer} bg-white`}>
          <option value="" disabled>
            Kies…
          </option>
          {["Accountant", "Boekhouder", "Belastingadviseur", "Autodealer", "Anders"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Veld>
      <Veld label="Zakelijk e-mailadres" hint="Hier ontvangt u uw inloglink en meldingen over uw klanten.">
        <input name="email" type="email" autoComplete="email" defaultValue={v.email} className={invoer} />
      </Veld>
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Telefoon (optioneel)">
          <input name="telefoon" type="tel" autoComplete="tel" defaultValue={v.telefoon} className={invoer} />
        </Veld>
        <Veld label="KvK-nummer (optioneel)" hint="Voor onze administratie.">
          <input name="kvk" inputMode="numeric" maxLength={8} defaultValue={v.kvk} className={invoer} />
        </Veld>
      </div>
      <Akkoord />
      <Fout u={u} />
      <button type="submit" disabled={bezig} className={knop}>
        {bezig ? "Bezig met aanmelden…" : "Aanmelden"}
      </button>
    </form>
  );
}

export function VerzoekFormulier() {
  const [u, actie, bezig] = useFormulier(maakKlantVerzoek);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (u.status === "ok") formRef.current?.reset();
  }, [u]);
  const v = u.status === "fout" ? (u.velden ?? {}) : {};
  return (
    <form key={u.n} ref={formRef} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <h2 className="font-display text-2xl font-bold">Klant uitnodigen</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Naam klant">
          <input name="klant_naam" defaultValue={v.klant_naam} className={invoer} />
        </Veld>
        <Veld label="E-mailadres klant">
          <input name="klant_email" type="email" defaultValue={v.klant_email} className={invoer} />
        </Veld>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Kenteken (optioneel)">
          <input name="kenteken" defaultValue={v.kenteken} className={`${invoer} uppercase`} />
        </Veld>
        <Veld label="Wat heeft uw klant nodig?">
          <select name="dienst" defaultValue={v.dienst ?? "fysiek"} className={invoer}>
            <option value="fysiek">Taxatie op locatie</option>
            {UITGEBREID_TE_KOOP && <option value="uitgebreid">Uitgebreid waarderapport (op basis van foto&apos;s)</option>}
            <option value="basis">Online waarderapport</option>
          </select>
        </Veld>
      </div>
      <Veld label="Notitie voor uw klant (optioneel)" hint="Bijvoorbeeld waarvoor de taxatie nodig is.">
        <textarea name="notitie" rows={3} maxLength={500} defaultValue={v.notitie} className={invoer} />
      </Veld>
      <Fout u={u} />
      {u.status === "ok" && (
        <p role="status" className="font-semibold text-ok">
          {u.melding}
        </p>
      )}
      <button type="submit" disabled={bezig} className={knop}>
        {bezig ? "Bezig met versturen…" : "Stuur uitnodiging"}
      </button>
    </form>
  );
}

export function BoekFormulier({ token, dienst }: { token: string; dienst: "fysiek" | "uitgebreid" | "basis" }) {
  const [u, actie, bezig] = useFormulier(boekVerzoek);
  if (u.status === "ok")
    return (
      <div role="status" className="rounded-lg border border-ok/40 bg-white px-6 py-6">
        <h2 className="font-display text-2xl font-bold">Uw aanvraag is ontvangen</h2>
        <p className="mt-2 text-ink-soft">
          {dienst === "fysiek"
            ? "Een beëdigd taxateur van Motorvoertuigentaxaties Nederland neemt binnen 2 werkdagen contact met u op om de afspraak te bevestigen."
            : "U ontvangt binnen 1 werkdag een e-mail met de volgende stap."}{" "}
          U ontvangt ook een bevestiging per e-mail.
        </p>
      </div>
    );
  const v = u.velden ?? {};
  return (
    <form key={u.n} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <input type="hidden" name="token" value={token} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Postcode" hint={dienst === "fysiek" ? "Waar staat de auto?" : "Uw eigen postcode."}>
          <input name="postcode" autoComplete="postal-code" maxLength={7} defaultValue={v.postcode} className={`${invoer} uppercase`} />
        </Veld>
        <Veld label="Telefoonnummer">
          <input name="telefoon" type="tel" autoComplete="tel" defaultValue={v.telefoon} className={invoer} />
        </Veld>
      </div>
      {dienst === "fysiek" && (
        <>
          <fieldset>
            <legend className="font-semibold">Wanneer komt het u het best uit?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Ochtend", "Middag", "Avond", "Zaterdag", "Maakt niet uit"].map((d) => (
                <label key={d} className="cursor-pointer rounded-md border border-line bg-white px-4 py-2 has-[:checked]:border-ink has-[:checked]:bg-plate/25 has-[:checked]:font-semibold">
                  <input type="radio" name="dagdeel" value={d} defaultChecked={v.dagdeel === d} className="sr-only" />
                  {d}
                </label>
              ))}
            </div>
          </fieldset>
          <Veld label="Opmerking over de planning (optioneel)" hint="Bijvoorbeeld: niet in de week van 15 december.">
            <input name="voorkeur" maxLength={150} defaultValue={v.voorkeur} className={invoer} />
          </Veld>
        </>
      )}
      <Akkoord />
      <Fout u={u} />
      <button type="submit" disabled={bezig} className={knop}>
        {bezig ? "Bezig met versturen…" : dienst === "fysiek" ? "Vraag de afspraak aan" : "Bevestig mijn aanvraag"}
      </button>
    </form>
  );
}

// ---------- Mijn Garage ----------

export function AutoToevoegenFormulier() {
  const [u, actie, bezig] = useFormulier(voegGarageAutoToe);
  const [handmatig, setHandmatig] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (u.status === "ok") {
      formRef.current?.reset();
      setHandmatig(false);
    }
    if (u.velden?.handmatig) setHandmatig(true);
  }, [u]);
  const v = u.status === "fout" ? (u.velden ?? {}) : {};
  return (
    <form key={u.n} ref={formRef} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <h2 className="font-display text-2xl font-bold">Auto toevoegen</h2>
      <Veld label="Kenteken" hint={handmatig ? "Optioneel bij zelf invullen. Buitenlands kenteken of chassisnummer mag ook." : "We halen merk, model en bouwjaar op bij de RDW."}>
        <input name="kenteken" defaultValue={v.kenteken} className={`${invoer} uppercase`} />
      </Veld>
      {handmatig ? (
        <div className="grid gap-5 sm:grid-cols-3">
          <Veld label="Merk">
            <input name="merk" defaultValue={v.merk} className={invoer} />
          </Veld>
          <Veld label="Model">
            <input name="model" defaultValue={v.model} className={invoer} />
          </Veld>
          <Veld label="Bouwjaar">
            <input name="bouwjaar" inputMode="numeric" maxLength={4} defaultValue={v.bouwjaar} className={invoer} />
          </Veld>
        </div>
      ) : (
        <button type="button" onClick={() => setHandmatig(true)} className="text-eu underline underline-offset-4">
          Geen Nederlands kenteken? Vul merk en model zelf in
        </button>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Tellerstand (optioneel)">
          <span className="flex gap-2">
            <input name="kilometerstand" inputMode="numeric" defaultValue={v.kilometerstand} className={invoer} />
            <EenheidKeuze name="kilometerstand_eenheid" waarde={v.kilometerstand_eenheid === "mijl" ? "mijl" : "km"} />
          </span>
        </Veld>
        <Veld label="Laatste taxatie (optioneel)" hint="Dan rekenen we uit wanneer u weer moet hertaxeren.">
          <input name="laatste_taxatie" type="date" defaultValue={v.laatste_taxatie} className={invoer} />
        </Veld>
      </div>
      <Fout u={u} />
      {u.status === "ok" && (
        <p role="status" className="font-semibold text-ok">
          {u.melding}
        </p>
      )}
      <button type="submit" disabled={bezig} className={knop}>
        {bezig ? "Bezig met toevoegen…" : "Voeg toe aan mijn garage"}
      </button>
    </form>
  );
}

export function AutoBewerkenFormulier({
  id,
  kilometerstand,
  laatsteTaxatie,
  notities,
}: {
  id: string;
  kilometerstand?: number | null;
  laatsteTaxatie?: string | null;
  notities?: string | null;
}) {
  const [u, actie, bezig] = useFormulier(werkGarageAutoBijActie);
  return (
    <form key={u.n} action={actie} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Veld label="Tellerstand" hint="Wordt opgeslagen in kilometers.">
          <span className="flex gap-2">
            <input name="kilometerstand" inputMode="numeric" defaultValue={kilometerstand ?? ""} className={invoer} />
            <EenheidKeuze name="kilometerstand_eenheid" />
          </span>
        </Veld>
        <Veld label="Laatste taxatie">
          <input name="laatste_taxatie" type="date" defaultValue={laatsteTaxatie ?? ""} className={invoer} />
        </Veld>
      </div>
      <Veld label="Notities" hint="Onderhoud, restauraties, bijzonderheden. Alleen u ziet dit.">
        <textarea name="notities" rows={3} maxLength={2000} defaultValue={notities ?? ""} className={invoer} />
      </Veld>
      <div className="flex items-center gap-4">
        <button type="submit" disabled={bezig} className="rounded-md border-2 border-ink px-5 py-2 font-semibold hover:bg-mist disabled:opacity-60">
          {bezig ? "Bezig met opslaan…" : "Opslaan"}
        </button>
        {u.status !== "leeg" && (
          <span role="status" className={u.status === "ok" ? "text-ok" : "text-alert"}>
            {u.melding}
          </span>
        )}
      </div>
    </form>
  );
}

// ---------- reviews ----------

export function ReviewFormulier({ taxateur, naam }: { taxateur: string; naam: string }) {
  const [u, actie, bezig] = useFormulier(plaatsReview);
  if (u.status === "ok")
    return (
      <div role="status" className="rounded-lg border border-ok/40 bg-white px-6 py-6">
        <h3 className="font-display text-xl font-bold">Kijk in uw mailbox</h3>
        <p className="mt-2 text-ink-soft">
          Wij hebben u een e-mail gestuurd. Bevestig daarin uw review. Daarna bekijken wij hem en plaatsen wij hem op deze pagina.
        </p>
      </div>
    );
  const v = u.velden ?? {};
  return (
    <form key={u.n} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <input type="hidden" name="taxateur" value={taxateur} />
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <fieldset>
        <legend className="block text-[1.0625rem] font-semibold">Uw score voor {naam}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[5, 4, 3, 2, 1].map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="radio" name="score" value={n} defaultChecked={v.score === String(n)} className="peer sr-only" />
              <span className="block rounded-md border border-line px-3 py-2 peer-checked:border-ink peer-checked:bg-plate peer-focus-visible:outline-2 peer-focus-visible:outline-eu">
                <span aria-hidden="true">{"★".repeat(n)}</span>
                <span className="ml-1 text-sm">{n} van 5</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Veld label="Uw ervaring" hint="Hoe verliep de afspraak, hoe was het rapport, en werd het geaccepteerd door uw verzekeraar of de Belastingdienst?">
        <textarea name="tekst" rows={5} maxLength={1500} defaultValue={v.tekst} className={invoer} />
      </Veld>
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Uw naam" hint="Zoals hij bij de review komt te staan, bijvoorbeeld Jan K.">
          <input name="naam" autoComplete="name" defaultValue={v.naam} className={invoer} />
        </Veld>
        <Veld label="Woonplaats (optioneel)">
          <input name="plaats" autoComplete="address-level2" defaultValue={v.plaats} className={invoer} />
        </Veld>
      </div>
      <Veld label="E-mailadres" hint="Alleen om uw review te bevestigen. Wij tonen het niet.">
        <input name="email" type="email" autoComplete="email" defaultValue={v.email} className={invoer} />
      </Veld>
      <label className="flex items-start gap-3">
        <input type="checkbox" name="akkoord" value="ja" defaultChecked={v.akkoord === "ja"} className="mt-1.5 h-5 w-5" />
        <span>Ik ben zelf klant geweest van {naam} en schrijf deze review naar waarheid.</span>
      </label>
      <Fout u={u} />
      <button type="submit" disabled={bezig} className={knop}>
        {bezig ? "Bezig met versturen…" : "Review versturen"}
      </button>
    </form>
  );
}

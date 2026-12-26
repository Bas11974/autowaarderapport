"use client";

import { haalHerkomst } from "@/lib/herkomst-browser";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { meet } from "@/lib/meten";
import { stapInBeeld } from "@/lib/stap-in-beeld";
import { bepaalDoelgroep, type DoelgroepInfo } from "@/lib/doelgroep";
import { isCamper, prijsOpLocatie } from "@/lib/tarieven";
import { Prijs } from "./Prijs";
import { BtwSchakelaar } from "./BtwSchakelaar";
import { AutoKaart } from "./AutoKaart";
import { NieuwsbriefKeuze, type Frequentie } from "./NieuwsbriefKeuze";
import { PrivacyRegel } from "./PrivacyRegel";
import { Kentekenplaat } from "./Kentekenplaat";
import { EenheidKeuze } from "./EenheidKeuze";
import { naarKm, type Eenheid } from "@/lib/tellerstand";
import { AANBOD, PRODUCTEN, type ProductId } from "@/lib/producten";
import { GRATIS_NAAM_KLEIN } from "@/lib/gratis-rapport";
import { isGeldigKentekenFormaat, kentekenMetStreepjes, normaliseerKenteken, type Vehicle } from "@/lib/vehicle";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

type Stap = "kenteken" | "storing" | "handmatig" | "keuze" | "gegevens" | "klaar" | "wachtrij";

const MERKEN = [
  "Alfa Romeo", "Audi", "BMW", "Citroën", "Fiat", "Ford", "Honda", "Jaguar", "Land Rover", "Lancia",
  "Mazda", "Mercedes-Benz", "MG", "Mini", "Nissan", "Opel", "Peugeot", "Porsche", "Renault", "Saab",
  "Toyota", "Triumph", "Volkswagen", "Volvo",
];

export function WaardeFlow() {
  const [stap, setStap] = useState<Stap>("kenteken");
  const [kenteken, setKenteken] = useState("");
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [product, setProduct] = useState<Keuze>("gratis");
  const [dossierPad, setDossierPad] = useState<string | null>(null);
  const [afspraakPad, setAfspraakPad] = useState<string | null>(null);
  const plaatRef = useRef<HTMLInputElement>(null);
  // Elke kentekenzoekopdracht krijgt een nummer. Kiest iemand intussen voor zelf invullen,
  // dan negeren we het late antwoord van de RDW, zodat de invoer niet wordt weggegooid.
  const zoekNr = useRef(0);

  function naarHandmatig() {
    meet("zelf_invullen");
    zoekNr.current++;
    setBezig(false);
    setFout(null);
    setStap("handmatig");
  }

  async function zoek(e: React.FormEvent) {
    e.preventDefault();
    await zoekKenteken(kenteken);
  }

  async function zoekKenteken(kenteken: string, bron: "formulier" | "balk_of_link" = "formulier") {
    setFout(null);
    if (!isGeldigKentekenFormaat(kenteken)) {
      meet("kenteken_fout", { reden: "ongeldig_formaat" });
      setFout("Een Nederlands kenteken heeft 6 letters en cijfers, bijvoorbeeld 12-ABC-3.");
      plaatRef.current?.focus();
      return;
    }
    setBezig(true);
    const nr = ++zoekNr.current;
    try {
      const res = await fetch(`/api/kenteken/${normaliseerKenteken(kenteken)}`);
      const data = await res.json();
      if (nr !== zoekNr.current) return;
      if (data.status === "gevonden") {
        setVehicle(data.vehicle);
        setProduct(voorkeur(bepaalDoelgroep(data.vehicle), data.vehicle));
        meet("kenteken_gezocht", { doelgroep: bepaalDoelgroep(data.vehicle).doelgroep, bron });
        setKenteken(data.vehicle.kentekenWeergave);
        setStap("keuze");
      } else if (data.status === "niet_gevonden") {
        meet("kenteken_fout", { reden: "niet_gevonden" });
        setFout("Dit kenteken staat niet in het register van de RDW. Controleer het, of vul uw auto zelf in.");
      } else if (data.status === "fout") {
        meet("kenteken_fout", { reden: "storing_rdw" });
        setStap("storing");
      } else {
        setFout(data.melding ?? "Het ophalen lukte niet. Probeer het opnieuw of vul uw auto zelf in.");
      }
    } catch {
      if (nr === zoekNr.current) meet("kenteken_fout", { reden: "geen_verbinding" });
      if (nr === zoekNr.current) setFout("Geen verbinding. Controleer uw internet en probeer het opnieuw.");
    } finally {
      if (nr === zoekNr.current) setBezig(false);
    }
  }

  function opnieuw() {
    zoekNr.current++;
    setBezig(false);
    setVehicle(null);
    setKenteken("");
    setFout(null);
    setStap("kenteken");
    requestAnimationFrame(() => plaatRef.current?.focus());
  }

  // Start vanuit de vaste kentekenbalk onderin of via ?kenteken= in de link (bijvoorbeeld vanuit een advertentie).
  useEffect(() => {
    const w = window as unknown as { __waardeFlow?: number };
    w.__waardeFlow = (w.__waardeFlow ?? 0) + 1;
    const start = (k: string) => {
      setKenteken(k);
      setStap("kenteken");
      requestAnimationFrame(() => stapInBeeld(blokRef.current));
      void zoekKenteken(k, "balk_of_link");
    };
    const opEvent = (e: Event) => start((e as CustomEvent<string>).detail);
    window.addEventListener("kenteken-start", opEvent);
    const uitLink = new URLSearchParams(window.location.search).get("kenteken");
    if (uitLink && isGeldigKentekenFormaat(uitLink)) start(uitLink.toUpperCase());
    return () => {
      window.removeEventListener("kenteken-start", opEvent);
      w.__waardeFlow = Math.max(0, (w.__waardeFlow ?? 1) - 1);
    };
  }, []);

  // Laat de vaste kentekenbalk weten of de bezoeker al in het formulier bezig is.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("waardeflow-stap", { detail: stap }));
  }, [stap]);

  // Bij elke stapwissel: formulier bovenaan in beeld en focus op de kop van de nieuwe stap.
  const blokRef = useRef<HTMLDivElement>(null);
  const eersteStap = useRef(true);
  useEffect(() => {
    if (eersteStap.current) {
      eersteStap.current = false;
      return;
    }
    requestAnimationFrame(() => stapInBeeld(blokRef.current));
  }, [stap]);

  return (
    <div ref={blokRef} id="start" className="scroll-mt-4">
      {stap === "kenteken" && (
        <form onSubmit={zoek} noValidate className="space-y-4" data-kenteken-hoofd>
          <Kentekenplaat
            ref={plaatRef}
            value={kenteken}
            onChange={setKenteken}
            disabled={bezig}
            invalid={!!fout}
            describedBy={fout ? "kenteken-fout" : undefined}
          />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="submit"
              disabled={bezig}
              className="rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60"
            >
              {bezig ? "Gegevens ophalen bij de RDW…" : "Bekijk de waarde"}
            </button>
            <button
              type="button"
              onClick={naarHandmatig}
              className="rounded-md bg-white/90 text-left px-3 py-2 font-medium text-eu underline underline-offset-4 shadow-[0_1px_4px_rgba(21,32,43,0.15)] hover:bg-white"
            >
              Geen Nederlands kenteken? Vul uw auto zelf in
            </button>
          </div>
          {fout && (
            <p id="kenteken-fout" role="alert" className="max-w-xl text-alert">
              {fout}
            </p>
          )}
        </form>
      )}

      {stap === "storing" && (
        <Storing
          kenteken={kenteken}
          onHandmatig={naarHandmatig}
          onLater={() => setStap("wachtrij")}
          onOpnieuw={() => setStap("kenteken")}
        />
      )}

      {stap === "wachtrij" && (
        <div role="status" className="max-w-xl rounded-lg border border-ok/40 bg-white px-6 py-8">
          <h2 data-stapkop tabIndex={-1} className="font-display text-2xl font-bold outline-none">We sturen uw rapport zodra de RDW weer werkt</h2>
          <p className="mt-2 text-ink-soft">
            Zodra de gegevens van {kenteken} weer op te halen zijn, maken wij uw rapport en sturen wij het naar uw
            mailbox. U hoeft niets meer te doen.
          </p>
          <button type="button" onClick={opnieuw} className="mt-6 block text-eu underline underline-offset-4">
            Nog een auto opzoeken
          </button>
        </div>
      )}

      {stap === "handmatig" && (
        <HandmatigeInvoer
          beginKenteken={kenteken}
          onAnnuleer={opnieuw}
          onKlaar={(v) => {
            setVehicle(v);
            setProduct(voorkeur(bepaalDoelgroep(v), v));
            setStap("keuze");
          }}
        />
      )}

      {stap === "keuze" && vehicle && (
        <div className="space-y-8">
          <AutoKaart vehicle={vehicle} onWijzig={opnieuw} />
          <ProductKeuze
            info={bepaalDoelgroep(vehicle)}
            vehicle={vehicle}
            gekozen={product}
            onKies={setProduct}
            onVerder={() => {
              meet("rapport_gekozen", { product });
              setStap("gegevens");
            }}
          />
        </div>
      )}

      {stap === "gegevens" && vehicle && (
        <Gegevens
          vehicle={vehicle}
          product={product as ProductId}
          onTerug={() => setStap("keuze")}
          onKlaar={(pad, afspraak) => {
            const pr = PRODUCTEN.find((x) => x.id === product);
            meet("aanvraag_verstuurd", { product, value: pr && "ex" in pr && pr.ex ? pr.ex : 0, currency: "EUR" });
            setDossierPad(pad ?? null);
            setAfspraakPad(afspraak ?? null);
            setStap("klaar");
          }}
        />
      )}

      {stap === "klaar" && vehicle && (
        <div role="status" className="rounded-lg border border-ok/40 bg-white px-6 py-8">
          <h2 data-stapkop tabIndex={-1} className="font-display text-2xl font-bold outline-none">Uw aanvraag is ontvangen</h2>
          <p className="mt-2 max-w-prose text-ink-soft">
            {product === "gratis"
              ? `Uw ${GRATIS_NAAM_KLEIN} voor uw ${vehicle.merk} ${vehicle.model} staat binnen een paar minuten in uw mailbox.`
              : afspraakPad
                ? "Volgende stap: kies de dag en het dagdeel die u het best uitkomen. De link staat ook in uw mail, zodat u later verder kunt."
                : dossierPad
                ? "Volgende stap: vul de vragenlijst in en upload foto's van uw auto. De link staat ook in uw mail, zodat u later verder kunt."
                : "We sturen u een bevestiging per mail met de volgende stap."}
          </p>
          {afspraakPad && (
            <a href={afspraakPad} className="mt-5 inline-block rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep">
              Afspraak compleet maken
            </a>
          )}
          {dossierPad && (
            <a href={dossierPad} className="mt-5 inline-block rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90">
              Naar de vragenlijst
            </a>
          )}
          <button type="button" onClick={opnieuw} className="mt-6 block text-eu underline underline-offset-4">
            Nog een auto opzoeken
          </button>
        </div>
      )}
    </div>
  );
}

/** Verkopen is geen rapport: als tekstlink onder de keuze, naar partner ikwilvanmijnautoaf.nl (we sturen door, we bewaren niets). */
type Keuze = ProductId;
const VERKOOP_URL =
  "https://www.ikwilvanmijnautoaf.nl/auto-verkopen?utm_source=autowaarderapport&utm_medium=referral&utm_campaign=keuze";

/** Het rapport dat wij per funnel aanraden: klassieker taxatie op locatie, youngtimer uitgebreid, anders het online waarderapport. */
/** Bij een camper alleen een echte taxatie op locatie (besluit Bas 21-12-2026). */
const voorkeur = (info: DoelgroepInfo, v?: Vehicle): ProductId => (v && isCamper(v) ? "fysiek" : (info.aanbevolen ?? "basis"));

/** Uitleg bovenaan de keuze voor een klassieker of youngtimer, met de aanbevolen route. */
function DoelgroepUitleg({ info, camper }: { info: DoelgroepInfo; camper?: boolean }) {
  if (camper)
    return (
      <section aria-labelledby="doelgroep-kop" className="mb-6 rounded-lg border-2 border-ink border-l-[10px] border-l-plate bg-white px-5 py-4">
        <h3 id="doelgroep-kop" className="font-display text-xl font-bold">Uw voertuig is een camper</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.98rem] leading-relaxed">
          <li>Bij een camper bepalen de opbouw, de inrichting en de staat van de installaties een groot deel van de waarde. Dat is op foto&apos;s niet goed te beoordelen.</li>
          <li>Daarom taxeren wij campers alleen op locatie: een beëdigd taxateur bekijkt de camper bij u, inclusief vocht, gas- en elektra-installaties en de ombouw.</li>
          <li>Het taxatierapport is geschikt voor uw verzekeraar en, als u de camper zakelijk gebruikt, voor de Belastingdienst.</li>
        </ul>
        <p className="mt-3 text-[0.95rem]">
          <Link href="/taxatie/fysiek" className="font-semibold underline underline-offset-2">
            Meer over de taxatie op locatie
          </Link>
        </p>
      </section>
    );
  if (info.doelgroep === "overig" || info.leeftijd === null) return null;
  const klassieker = info.doelgroep === "klassieker";
  return (
    <section aria-labelledby="doelgroep-kop" className="mb-6 rounded-lg border-2 border-ink border-l-[10px] border-l-plate bg-white px-5 py-4">
      <h3 id="doelgroep-kop" className="font-display text-xl font-bold">
        {klassieker ? `Uw auto is ${info.leeftijd} jaar oud: een klassieker` : `Uw auto is ${info.leeftijd} jaar oud: een youngtimer`}
      </h3>
      {klassieker ? (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.98rem] leading-relaxed">
          <li>Voor een cascoverzekering vragen verzekeraars meestal een taxatierapport. Staat de getaxeerde waarde op uw polis, dan is die het uitgangspunt bij diefstal of total loss.</li>
          <li>Veel verzekeraars accepteren een rapport tot maximaal 3 jaar oud. Is uw rapport ouder, dan krijgt u bij schade vaak alleen de dagwaarde.</li>
          <li>Bij een taxatie op locatie beoordeelt een beëdigd taxateur de staat, de originaliteit en de historie ter plekke.{UITGEBREID_TE_KOOP && " Het uitgebreid waarderapport is geen taxatie door een beëdigd taxateur."}</li>
        </ul>
      ) : (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.98rem] leading-relaxed">
          <li>Rijdt u deze auto zakelijk? Met de youngtimerregeling betaalt u bijtelling over de waarde in het economisch verkeer (WEV), niet over de cataloguswaarde. In 2026 is dat 35% voor auto&apos;s van 16 jaar en ouder.</li>
          <li>Die waarde moet u kunnen onderbouwen met een rapport dat is ondertekend door een taxateur. Een indicatie is niet genoeg.</li>
          <li>Per 2027 gaat de grens naar 17 jaar en daarna stap voor stap naar 20 jaar in 2030. Dat is definitief sinds de Eerste Kamer op 15 december 2026 het Belastingplan 2027 aannam. Reed u de auto uiterlijk 31 december 2025 al zakelijk, dan geldt overgangsrecht.</li>
        </ul>
      )}
      <p className="mt-3 text-[0.95rem]">
        <a href={klassieker ? "/taxatie/oldtimer" : "/taxatie/belastingdienst"} className="font-semibold underline underline-offset-2">
          {klassieker ? "Meer over de oldtimer taxatie" : "Meer over het WEV-rapport voor de Belastingdienst"}
        </a>
      </p>
    </section>
  );
}

function ProductKeuze({
  info,
  vehicle,
  gekozen,
  onKies,
  onVerder,
}: {
  info: DoelgroepInfo;
  vehicle: Vehicle;
  gekozen: Keuze;
  onKies: (p: Keuze) => void;
  onVerder: () => void;
}) {
  // Van goedkoop naar duur; het rapport dat wij voor deze funnel aanraden krijgt het label.
  const locatie = prijsOpLocatie(vehicle, info);
  const prijsVan = (p: (typeof PRODUCTEN)[number]) =>
    p.id === "fysiek" ? (locatie.ex.length ? Math.min(...locatie.ex) : Infinity) : "ex" in p && p.ex ? p.ex : 0;
  const camper = isCamper(vehicle);
  const volgorde = [...AANBOD].filter((p) => !camper || p.id === "fysiek").sort((a, b) => prijsVan(a) - prijsVan(b));
  const label = volgorde.length > 1 ? voorkeur(info, vehicle) : null;
  return (
    <fieldset>
      <DoelgroepUitleg info={info} camper={camper} />
      <legend className="font-display text-2xl font-bold">Welk rapport wilt u?</legend>
      <div className="mt-4 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
        {volgorde.map((p) => {
          const actief = gekozen === p.id;
          const aanbevolen = label === p.id;
          return (
            <label
              key={p.id}
              className={`grid cursor-pointer grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[auto_1fr_auto] ${
                actief ? "bg-plate/15" : "hover:bg-mist/60"
              }`}
            >
              <input
                type="radio"
                name="product"
                value={p.id}
                checked={actief}
                onChange={() => onKies(p.id)}
                className="mt-1.5 h-5 w-5 accent-ink"
              />
              <span>
                {aanbevolen && (
                  <span className="mb-1 inline-block rounded bg-plate px-2 py-0.5 text-sm font-bold text-ink">Meest gekozen</span>
                )}
                <span className="block text-lg font-semibold">
                  {p.naam}
                  {p.ondertekend && (
                    <span className="ml-2 align-middle text-sm font-normal text-ok">ondertekend door taxateur</span>
                  )}
                </span>
                <span className="block text-ink-soft">{p.voorWie}</span>
                {actief && (
                  <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.95rem]">
                    {p.bevat.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {actief && p.letop && <span className="mt-2 block text-[0.95rem]"><strong>Let op:</strong> {p.letop}</span>}
              </span>
              <span className="col-start-2 sm:col-start-3 sm:text-right">
                <span className="block font-display text-xl font-bold">
                  {p.id === "fysiek" ? (
                    locatie.ex.length === 0 ? (
                      "Op aanvraag"
                    ) : (
                      locatie.ex.map((ex, i) => (
                        <span key={ex}>
                          {i > 0 && <span className="font-normal"> of </span>}
                          <Prijs ex={ex} label={i === locatie.ex.length - 1} />
                        </span>
                      ))
                    )
                  ) : "ex" in p && p.ex ? (
                    <Prijs ex={p.ex} vanaf={p.vanaf} />
                  ) : (
                    p.prijs
                  )}
                </span>
                <span className="block text-sm text-ink-soft">
                  {p.id === "fysiek" ? locatie.toelichting : p.levertijd}
                  {"spoedEx" in p && p.spoedEx ? (
                    <>
                      , spoed <Prijs ex={p.spoedEx} label={false} />
                    </>
                  ) : null}
                </span>
              </span>
            </label>
          );
        })}
        <div className="flex flex-col-reverse gap-3 bg-mist/40 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-soft">
            Wilt u deze auto verkopen?{" "}
            <a href={VERKOOP_URL} target="_blank" rel="noopener" className="font-semibold text-ink underline underline-offset-2">
              Vraag gratis een bod aan bij ikwilvanmijnautoaf.nl
            </a>
          </p>
          <div className="flex items-center justify-end gap-3">
            <span className="hidden text-sm text-ink-soft sm:inline">Prijzen tonen</span>
            <BtwSchakelaar />
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onVerder}
        className="mt-6 rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep"
      >
        {gekozen === "fysiek" ? "Afspraak aanvragen" : "Verder"}
      </button>
    </fieldset>
  );
}

function Gegevens({
  vehicle,
  product,
  onTerug,
  onKlaar,
}: {
  vehicle: Vehicle;
  product: ProductId;
  onTerug: () => void;
  onKlaar: (dossierPad?: string, afspraakPad?: string) => void;
}) {
  const [km, setKm] = useState("");
  const [email, setEmail] = useState("");
  const [eenheid, setEenheid] = useState<Eenheid>("km");
  const [naam, setNaam] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [woonplaats, setWoonplaats] = useState("");
  const fysiek = product === "fysiek";
  const [frequentie, setFrequentie] = useState<Frequentie>("geen");
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);
  const p = PRODUCTEN.find((x) => x.id === product)!;

  async function verstuur(e: React.FormEvent) {
    e.preventDefault();
    const kilometerstand = Number(km.replace(/\D/g, ""));
    if (fysiek) {
      if (naam.trim().length < 2) return setFout("Vul uw naam in.");
      if (!/^[+0-9 ()-]{8,20}$/.test(telefoon.trim())) return setFout("Vul een geldig telefoonnummer in.");
      if (woonplaats.trim().length < 2) return setFout("Vul uw woonplaats in.");
    } else if (!km || !Number.isFinite(kilometerstand)) return setFout("Vul de kilometerstand in zoals die op de teller staat.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setFout("Vul een geldig e-mailadres in.");
    setFout(null);
    setBezig(true);
    try {
      const res = await fetch("/api/aanvraag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          herkomst: haalHerkomst(),
          email,
          nieuwsbrief: frequentie !== "geen",
          frequentie: frequentie === "geen" ? undefined : frequentie,
          ...(fysiek ? { naam: naam.trim(), telefoon: telefoon.trim(), woonplaats: woonplaats.trim() } : { kilometerstand, eenheid }),
          vehicle: {
            kenteken: vehicle.kenteken,
            merk: vehicle.merk,
            model: vehicle.model,
            bouwjaar: vehicle.bouwjaar,
            brandstof: vehicle.brandstof,
            bron: vehicle.bron,
          },
        }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json().catch(() => ({}))) as { dossier?: string; afspraak?: string };
      onKlaar(data.dossier, data.afspraak);
    } catch {
      setFout("Versturen lukte niet. Probeer het opnieuw.");
    } finally {
      setBezig(false);
    }
  }

  return (
    <form onSubmit={verstuur} noValidate className="max-w-xl space-y-6 rounded-lg border border-line bg-white px-6 py-6">
      <div>
        <p className="text-ink-soft">
          {vehicle.merk} {vehicle.model} · {vehicle.kentekenWeergave}
        </p>
        <h2 data-stapkop tabIndex={-1} className="font-display text-2xl font-bold outline-none">{p.naam}</h2>
      </div>
      {fysiek ? (
        <>
          <Veld label="Naam">
            <input autoComplete="name" value={naam} onChange={(e) => setNaam(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
          </Veld>
          <Veld label="Telefoonnummer" hint="Zodat de taxateur u kan bellen over de afspraak.">
            <input type="tel" autoComplete="tel" value={telefoon} onChange={(e) => setTelefoon(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
          </Veld>
          <Veld label="Woonplaats">
            <input autoComplete="address-level2" value={woonplaats} onChange={(e) => setWoonplaats(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
          </Veld>
        </>
      ) : (
        <Veld label="Tellerstand" hint="Zoals op de teller, afgerond mag. Staat de teller in mijlen? Kies dan mijl.">
          <span className="flex gap-2">
            <input
              inputMode="numeric"
              value={km}
              onChange={(e) => setKm(e.target.value)}
              placeholder="bijv. 148000"
              className="w-full rounded-md border border-line px-3 py-2.5 text-lg"
            />
            <EenheidKeuze waarde={eenheid} onWijzig={setEenheid} className="text-lg" />
          </span>
        </Veld>
      )}
      <Veld label="E-mailadres" hint={product === "gratis" ? "Hier sturen we uw rapport naartoe." : fysiek ? "Hier sturen we de link om uw afspraak compleet te maken." : "Voor uw bevestiging en rapport."}>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-line px-3 py-2.5 text-lg"
        />
      </Veld>
      <NieuwsbriefKeuze waarde={frequentie} onKies={setFrequentie} />
      <PrivacyRegel />
      {fout && (
        <p role="alert" className="text-alert">
          {fout}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={bezig}
          className="rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60"
        >
          {bezig ? "Bezig met versturen…" : product === "gratis" ? "Stuur mijn rapport" : fysiek ? "Afspraak aanvragen" : "Vraag het rapport aan"}
        </button>
        <button type="button" onClick={onTerug} className="text-eu underline underline-offset-4">
          Ander rapport kiezen
        </button>
      </div>
    </form>
  );
}

function Storing({
  kenteken,
  onHandmatig,
  onLater,
  onOpnieuw,
}: {
  kenteken: string;
  onHandmatig: () => void;
  onLater: () => void;
  onOpnieuw: () => void;
}) {
  const [email, setEmail] = useState("");
  const [km, setKm] = useState("");
  const [eenheid, setEenheid] = useState<Eenheid>("km");
  const [frequentie, setFrequentie] = useState<Frequentie>("geen");
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);

  async function zetInWachtrij(e: React.FormEvent) {
    e.preventDefault();
    const kilometerstand = Number(km.replace(/\D/g, ""));
    if (!km || !Number.isFinite(kilometerstand)) return setFout("Vul de kilometerstand in zoals die op de teller staat.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setFout("Vul een geldig e-mailadres in.");
    setFout(null);
    setBezig(true);
    try {
      const res = await fetch("/api/wachtrij", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kenteken: normaliseerKenteken(kenteken), email, kilometerstand: naarKm(kilometerstand, eenheid), nieuwsbrief: frequentie !== "geen", frequentie: frequentie === "geen" ? undefined : frequentie }),
      });
      if (!res.ok) throw new Error();
      onLater();
    } catch {
      setFout("Versturen lukte niet. Probeer het opnieuw.");
    } finally {
      setBezig(false);
    }
  }

  return (
    <div className="max-w-xl rounded-lg border border-line bg-white px-6 py-6" role="alert">
      <h2 data-stapkop tabIndex={-1} className="font-display text-2xl font-bold outline-none">De RDW heeft op dit moment een storing</h2>
      <p className="mt-2 text-ink-soft">
        We kunnen de gegevens van {kenteken} nu niet ophalen. Kies hoe u verder wilt.
      </p>

      <form onSubmit={zetInWachtrij} noValidate className="mt-6 space-y-4 border-t border-line pt-5">
        <h3 className="text-lg font-semibold">Stuur mijn {GRATIS_NAAM_KLEIN} later</h3>
        <Veld label="Tellerstand">
          <span className="flex gap-2">
            <input inputMode="numeric" value={km} onChange={(e) => setKm(e.target.value)} placeholder="bijv. 148000" className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
            <EenheidKeuze waarde={eenheid} onWijzig={setEenheid} className="text-lg" />
          </span>
        </Veld>
        <Veld label="E-mailadres" hint="U ontvangt het rapport zodra de RDW weer werkt.">
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
        </Veld>
        <NieuwsbriefKeuze waarde={frequentie} onKies={setFrequentie} />
      <PrivacyRegel />
        {fout && <p className="text-alert">{fout}</p>}
        <button type="submit" disabled={bezig} className="rounded-md bg-ink px-6 py-3 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60">
          {bezig ? "Bezig met versturen…" : "Stuur mijn rapport later"}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5">
        <button type="button" onClick={onHandmatig} className="text-eu underline underline-offset-4">
          Vul uw auto zelf in
        </button>
        <button type="button" onClick={onOpnieuw} className="text-eu underline underline-offset-4">
          Opnieuw proberen
        </button>
      </div>
    </div>
  );
}

function HandmatigeInvoer({
  beginKenteken = "",
  onAnnuleer,
  onKlaar,
}: {
  beginKenteken?: string;
  onAnnuleer: () => void;
  onKlaar: (v: Vehicle) => void;
}) {
  const [merk, setMerk] = useState("");
  const [model, setModel] = useState("");
  const [bouwjaar, setBouwjaar] = useState("");
  const [brandstof, setBrandstof] = useState("Benzine");
  const [kenteken, setKenteken] = useState(beginKenteken);
  const [fout, setFout] = useState<string | null>(null);

  function verder(e: React.FormEvent) {
    e.preventDefault();
    const jaar = Number(bouwjaar);
    if (!merk.trim() || !model.trim()) return setFout("Vul merk en model in.");
    if (!jaar || jaar < 1885 || jaar > new Date().getFullYear() + 1) return setFout("Vul een geldig bouwjaar in.");
    const k = normaliseerKenteken(kenteken);
    onKlaar({
      kenteken: k,
      kentekenWeergave: k.length === 6 ? kentekenMetStreepjes(k) : k || "Zonder Nederlands kenteken",
      bron: "handmatig",
      merk: merk.trim(),
      model: model.trim(),
      bouwjaar: jaar,
      brandstof,
    });
  }

  return (
    <form onSubmit={verder} noValidate className="max-w-xl space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <h2 data-stapkop tabIndex={-1} className="font-display text-2xl font-bold outline-none">Vul uw auto zelf in</h2>
      <Veld label="Merk">
        <input list="merken" value={merk} onChange={(e) => setMerk(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
        <datalist id="merken">
          {MERKEN.map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>
      </Veld>
      <Veld label="Model en uitvoering" hint="Bijvoorbeeld 911 Carrera 3.2 of Golf GTI">
        <input value={model} onChange={(e) => setModel(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
      </Veld>
      <div className="grid gap-5 sm:grid-cols-2">
        <Veld label="Bouwjaar">
          <input inputMode="numeric" maxLength={4} value={bouwjaar} onChange={(e) => setBouwjaar(e.target.value)} className="w-full rounded-md border border-line px-3 py-2.5 text-lg" />
        </Veld>
        <Veld label="Brandstof">
          <select value={brandstof} onChange={(e) => setBrandstof(e.target.value)} className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-lg">
            {["Benzine", "Diesel", "Elektrisch", "Hybride", "LPG"].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Veld>
      </div>
      <Veld label="Kenteken (optioneel)" hint="Buitenlands kenteken of chassisnummer mag ook.">
        <input value={kenteken} onChange={(e) => setKenteken(e.target.value.toUpperCase())} className="w-full rounded-md border border-line px-3 py-2.5 text-lg uppercase" />
      </Veld>
      {fout && (
        <p role="alert" className="text-alert">
          {fout}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90">
          Verder
        </button>
        <button type="button" onClick={onAnnuleer} className="text-eu underline underline-offset-4">
          Toch kenteken invoeren
        </button>
      </div>
    </form>
  );
}

function Veld({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block font-semibold">{label}</span>
      {hint && <span className="block text-sm text-ink-soft">{hint}</span>}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

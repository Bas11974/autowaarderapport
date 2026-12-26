"use client";

import { EIGEN_BEOORDELAARS, isBeoordelaar, MTN_TAXATEURS } from "@/lib/beoordelaar";
import { useActionState, useRef, useState } from "react";
import { voorstelToelichting } from "@/lib/toelichting-voorstel";
import { beoordeelDossier, type Uitkomst } from "@/app/acties";
import type { Waarde } from "@/lib/opslag";
import { leegRij, VergelijkbaarLijst, type Rij } from "@/components/VergelijkbaarLijst";
import { CORRECTIE_LABEL, CORRECTIE_VELDEN, rapportTekst } from "@/lib/vragenlijst";

const invoer = "w-full rounded-md border border-line bg-white px-3 py-2.5 text-lg";

const STAAT_NAAR_KLASSE: Record<string, string> = {
  Uitstekend: "Zeer goede staat (2)",
  Goed: "Goede staat (3)",
  Redelijk: "Redelijke staat (4)",
  Matig: "Matige staat (5)",
  Slecht: "Slechte staat (5)",
};

function standaardWaarde(doel?: string) {
  if (doel?.startsWith("Verzekering")) return "Vervangingswaarde";
  if (doel?.startsWith("Verkoop")) return "Marktwaarde";
  return "Waarde in het economisch verkeer";
}

export function BeoordelingFormulier({
  id,
  antwoorden = {},
  merk = "",
  model,
  bouwjaar,
  bestaand,
  taxateur,
  rapportUrl,
  lezen = false,
}: {
  id: string;
  antwoorden?: Record<string, string>;
  merk?: string;
  model: string;
  bouwjaar?: number;
  bestaand?: Waarde | null;
  taxateur?: string | null;
  rapportUrl: string;
  lezen?: boolean;
}) {
  const [u, actie, bezig] = useActionState<Uitkomst & { n?: number }, FormData>(
    async (vorige, fd) => ({ ...(await beoordeelDossier(vorige, fd)), n: (vorige.n ?? 0) + 1 }),
    { status: "leeg", n: 0 },
  );
  const [modus, setModus] = useState<"rapport" | "aanvulling">("rapport");
  // Buiten het formulier bewaard, zodat ingevulde advertenties blijven staan na opslaan of een foutmelding.
  const [rijen, setRijen] = useState<Rij[]>(() => (bestaand?.vergelijkbaar?.length ? bestaand.vergelijkbaar : [leegRij()]));
  const toelichtingRef = useRef<HTMLTextAreaElement>(null);
  const [voorstelMelding, setVoorstelMelding] = useState("");
  const maakVoorstel = () => {
    const veld = toelichtingRef.current;
    if (!veld?.form) return;
    if (veld.value.trim() && !window.confirm("Het voorstel vervangt de tekst die er nu staat. Doorgaan?")) return;
    const fd = new FormData(veld.form);
    const t = (n: string) => String(fd.get(n) ?? "").trim() || undefined;
    veld.value = voorstelToelichting({
      soortWaarde: t("soortWaarde"),
      economisch: Number(t("economisch")?.replace(/\D/g, "")) || undefined,
      doel: antwoorden.doel,
      bouwjaar,
      kmTekst: t("c_kilometerstand"),
      klasse: t("klasse"),
      tellerstand: t("tellerstand"),
      onderhoud: t("c_onderhoud"),
      documentatie: t("c_documentatie"),
      schade: t("c_schade"),
      gebreken: t("c_gebreken"),
      restauratie: t("c_restauratie"),
      vergelijkbaar: rijen,
    });
    veld.focus();
    setVoorstelMelding("Voorstel ingevuld. Controleer de tekst en vul de punten tussen [ ] aan of haal ze weg.");
  };
  const v = u.status === "fout" ? (u.velden ?? {}) : {};
  const b = bestaand ?? undefined;
  const bedrag = (n?: number) => (n ? String(n) : "");
  // Waarde in het veld: eerst wat net is ingevuld (bij een foutmelding), dan het opgeslagen concept, dan de standaard.
  const w = (naam: string, opgeslagen?: string, standaard = "") => v[naam] ?? opgeslagen ?? standaard;

  if (u.status === "ok" && !u.melding?.startsWith("Concept"))
    return (
      <p role="status" className="rounded-lg border border-ok/40 bg-white px-5 py-4 font-semibold text-ok">
        {u.melding}
      </p>
    );

  return (
    <form key={u.n} action={actie} className="space-y-5 rounded-lg border border-line bg-white px-6 py-6">
      <input type="hidden" name="id" value={id} />
      {modus === "aanvulling" && <input type="hidden" name="actie" value="aanvulling" />}
      <div className="flex gap-2" role="radiogroup" aria-label="Wat wilt u doen?">
        {(
          [
            ["rapport", "Rapport opstellen"],
            ["aanvulling", "Om aanvulling vragen"],
          ] as const
        ).map(([m, l]) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={modus === m}
            onClick={() => setModus(m)}
            className={`rounded-md border px-4 py-2 ${modus === m ? "border-ink bg-plate/25 font-semibold" : "border-line"}`}
          >
            {l}
          </button>
        ))}
      </div>

      {u.status === "ok" && (
        <p role="status" className="rounded-md bg-ok/10 px-4 py-3 font-semibold text-ok">
          {u.melding}{" "}
          <a href={rapportUrl} target="_blank" rel="noopener" className="text-eu underline underline-offset-4">
            Bekijk het voorbeeld
          </a>
        </p>
      )}
      {b?.conceptOpgeslagenOp && u.status !== "ok" && (
        <p className="rounded-md bg-mist px-4 py-3">
          Er is een concept opgeslagen. Pas het aan of onderteken het.{" "}
          <a href={rapportUrl} target="_blank" rel="noopener" className="text-eu underline underline-offset-4">
            Bekijk het voorbeeld
          </a>
        </p>
      )}

      {modus === "rapport" ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="block font-semibold">Soort waarde</span>
              <select name="soortWaarde" defaultValue={w("soortWaarde", b?.soortWaarde, standaardWaarde(antwoorden.doel))} className={`${invoer} mt-1`}>
                <option>Vervangingswaarde</option>
                <option>Waarde in het economisch verkeer</option>
                <option>Marktwaarde</option>
                <option>Dagwaarde</option>
              </select>
            </label>
            <label className="block">
              <span className="block font-semibold">Kwaliteitsklasse</span>
              <select name="klasse" defaultValue={w("klasse", b?.klasse)} className={`${invoer} mt-1`}>
                <option value="">Niet van toepassing</option>
                <option value="1">1 Excellent</option>
                <option value="2">2 Zeer goed</option>
                <option value="3">3 Goed</option>
                <option value="4">4 Voldoende</option>
                <option value="5">5 Matig</option>
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["economisch", "Getaxeerde waarde (verplicht)", b?.economisch],
                ["verkoopadvies", "Verkoopadviesprijs", b?.verkoopadvies],
                ["handel", "Handelswaarde", b?.handel],
                ["inruil", "Inruilwaarde", b?.inruil],
              ] as const
            ).map(([n, l, opgeslagen]) => (
              <label key={n} className="block">
                <span className="block font-semibold">{l}</span>
                <span className="mt-1 flex items-center gap-2">
                  <span className="text-ink-soft">€</span>
                  <input name={n} inputMode="numeric" defaultValue={w(n, bedrag(opgeslagen) || undefined)} className={invoer} />
                </span>
              </label>
            ))}
          </div>
          <label className="block">
            <span className="block font-semibold">Samengevat oordeel</span>
            <input
              name="oordeel"
              defaultValue={w("oordeel", b?.oordeel)}
              placeholder="Bijvoorbeeld: Gedeeltelijk gerestaureerd voertuig in goede staat (3)."
              className={`${invoer} mt-1`}
            />
          </label>

          <fieldset className="rounded-md border border-line px-4 py-4">
            <legend className="px-1 font-semibold">Gegevens in het rapport</legend>
            <p className="text-sm text-ink-soft">Overgenomen van de klant. Corrigeer wat niet klopt; de klant ziet alleen de versie in het rapport.</p>
            <div className="mt-3 space-y-3">
              {CORRECTIE_VELDEN.map((k) => (
                <label key={k} className="grid gap-1 sm:grid-cols-[13rem_1fr] sm:items-center">
                  <span className="font-medium">{CORRECTIE_LABEL[k]}</span>
                  <input name={`c_${k}`} defaultValue={w(`c_${k}`, b?.correcties?.[k], rapportTekst(k, antwoorden, model))} className={invoer} />
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="rounded-md border border-line px-4 py-4">
            <legend className="px-1 font-semibold">Uiterlijke en technische staat</legend>
            <p className="text-sm text-ink-soft">Ingevuld met het oordeel van de klant. Pas aan op basis van de foto&apos;s.</p>
            <div className="mt-3 space-y-3">
              {(
                [
                  ["carrosserie", "Carrosserie", antwoorden.roest ? `${STAAT_NAAR_KLASSE[antwoorden.staat_lak] ?? ""}. Roest volgens opgave: ${antwoorden.roest.toLowerCase()}.` : STAAT_NAAR_KLASSE[antwoorden.staat_lak]],
                  ["lakwerk", "Lakwerk", STAAT_NAAR_KLASSE[antwoorden.staat_lak]],
                  ["interieur", "Interieur", STAAT_NAAR_KLASSE[antwoorden.staat_interieur]],
                  ["techniek", "Motor en techniek", STAAT_NAAR_KLASSE[antwoorden.staat_techniek]],
                  ["onderstel", "Onderstel, velgen en banden", antwoorden.banden ? `Banden: ${antwoorden.banden.toLowerCase()}.` : ""],
                ] as const
              ).map(([k, l, standaard]) => (
                <label key={k} className="grid gap-1 sm:grid-cols-[13rem_1fr] sm:items-center">
                  <span className="font-medium">{l}</span>
                  <input name={`staat_${k}`} defaultValue={w(`staat_${k}`, b?.staat?.[k], standaard ?? "")} className={invoer} />
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="rounded-md border border-line px-4 py-4">
            <legend className="px-1 font-semibold">Voertuighistorie</legend>
            <p className="text-sm text-ink-soft">Zelf opgezocht in uw eigen abonnement, zoals Autotelex of Finnik Zakelijk.</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="block font-semibold">Aantal eigenaren</span>
                <input name="eigenaren" defaultValue={w("eigenaren", b?.eigenaren, antwoorden.eigenaren)} placeholder="Bijvoorbeeld: 4 particulier" className={`${invoer} mt-1`} />
              </label>
              <label className="block">
                <span className="block font-semibold">Tellerstandoordeel RDW</span>
                <select name="tellerstand" defaultValue={w("tellerstand", b?.tellerstand)} className={`${invoer} mt-1`}>
                  <option value="">Niet opgezocht</option>
                  <option>Logisch</option>
                  <option>Onlogisch</option>
                  <option>Geen oordeel</option>
                </select>
              </label>
            </div>
            <label className="mt-4 block">
              <span className="block font-semibold">Bijzonderheden uit de historie</span>
              <textarea name="historie" rows={2} defaultValue={w("historie", b?.historie)} className={`${invoer} mt-1`} />
            </label>
          </fieldset>

          <label className="block">
            <span className="block font-semibold">Bijzonderheden</span>
            <span className="block text-sm text-ink-soft">Rubriek F: opties, accessoires, aanpassingen.</span>
            <textarea
              name="bijzonderheden"
              rows={2}
              defaultValue={w("bijzonderheden", b?.bijzonderheden, antwoorden.opties ?? "")}
              className={`${invoer} mt-1`}
            />
          </label>

          <VergelijkbaarLijst dossierId={id} merk={merk} model={model} bouwjaar={bouwjaar} rijen={rijen} setRijen={setRijen} lezen={lezen} />

          <label className="block">
            <span className="block font-semibold">Toelichting op de waardebepaling</span>
            <span className="block text-sm text-ink-soft">Rubriek G: hoe de waarde tot stand kwam.</span>
            <textarea ref={toelichtingRef} name="toelichting" rows={10} defaultValue={w("toelichting", b?.toelichting)} className={`${invoer} mt-1`} />
          </label>
          <div className="-mt-3 flex flex-wrap items-center gap-3">
            <button type="button" onClick={maakVoorstel} className="rounded-md border border-ink px-4 py-2 font-semibold">
              Voorstel maken
            </button>
            <span className="text-sm text-ink-soft" role="status">
              {voorstelMelding || "Op basis van het marktonderzoek, de staat en de getaxeerde waarde hierboven."}
            </span>
          </div>
          <label className="block">
            <span className="block font-semibold">Naam beoordelaar</span>
            <span className="block text-sm text-ink-soft">Kies wie de auto echt heeft beoordeeld. Dit bepaalt ook de titel en de tekst van het uitgebreide rapport.</span>
            <select key={`beoordelaar-${u.n}`} name="taxateur" defaultValue={w("taxateur", taxateur ?? undefined)} className={`${invoer} mt-1`}>
              <option value="">Maak een keuze</option>
              <optgroup label="Beëdigde taxateurs van MTN (Taxatierapport)">
                {MTN_TAXATEURS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </optgroup>
              <optgroup label="Eigen beoordelaar (Uitgebreid autowaarderapport)">
                {EIGEN_BEOORDELAARS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </optgroup>
              {taxateur && !isBeoordelaar(taxateur) && <option>{taxateur}</option>}
            </select>
          </label>

          <div className="space-y-4 rounded-md bg-mist px-4 py-4">
            <p>
              <strong>Eerst een concept.</strong> Sla op, bekijk het voorbeeld van de pdf en pas aan waar nodig. Pas als alles klopt, ondertekent u.
            </p>
            <label className="flex items-start gap-3">
              <input type="checkbox" name="gecontroleerd" value="ja" className="mt-1 h-5 w-5 accent-ink" />
              <span>Ik heb het rapport gecontroleerd en onderteken het digitaal. Daarna kan het niet meer worden gewijzigd.</span>
            </label>
          </div>
        </>
      ) : (
        <label className="block">
          <span className="block font-semibold">Wat moet de klant aanvullen?</span>
          <span className="block text-sm text-ink-soft">De klant ontvangt dit per e-mail en kan de gegevens en foto&apos;s daarna aanvullen.</span>
          <textarea name="bericht" rows={4} defaultValue={v.bericht} className={`${invoer} mt-1`} />
        </label>
      )}

      {u.status === "fout" && (
        <p role="alert" className="text-alert">
          {u.melding}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        {modus === "rapport" ? (
          <>
            <button type="submit" name="actie" value="concept" disabled={bezig} className="rounded-md border-2 border-ink px-6 py-3 text-lg font-semibold hover:bg-mist disabled:opacity-60">
              {bezig ? "Bezig…" : "Concept opslaan"}
            </button>
            <button type="submit" name="actie" value="goedkeuren" disabled={bezig} className="rounded-md bg-ink px-6 py-3 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60">
              Ondertekenen en versturen
            </button>
          </>
        ) : (
          <button type="submit" disabled={bezig} className="rounded-md bg-ink px-6 py-3 text-lg font-semibold text-white hover:bg-ink/90 disabled:opacity-60">
            {bezig ? "Bezig…" : "Vraag versturen"}
          </button>
        )}
      </div>
    </form>
  );
}

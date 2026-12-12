import "server-only";
import { normaliseerKenteken, kentekenMetStreepjes } from "@/lib/vehicle";
import { zin } from "@/lib/rdw";

/**
 * Alle RDW Open Data die per kenteken beschikbaar is, voor de pdf bij het gratis autorapport.
 * Elk onderdeel mag mislukken; dan blijft dat blok leeg en staat er in de pdf dat het niet beschikbaar was.
 */
const BASE = process.env.RDW_BASIS || "https://opendata.rdw.nl/resource";
type Rij = Record<string, string | undefined>;

async function rdw(dataset: string, query: string): Promise<Rij[]> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (process.env.RDW_APP_TOKEN) headers["X-App-Token"] = process.env.RDW_APP_TOKEN;
  // Eén herhaling: de RDW geeft af en toe een time-out op een enkele dataset.
  for (let poging = 1; ; poging++) {
    try {
      const res = await fetch(`${BASE}/${dataset}.json?${query}`, { headers, signal: AbortSignal.timeout(10_000), cache: "no-store" });
      if (!res.ok) throw new Error(`RDW ${dataset} gaf status ${res.status}`);
      return (await res.json()) as Rij[];
    } catch (e) {
      if (poging >= 2) throw e;
    }
  }
}

const datum = (v?: string) => {
  if (!v) return undefined;
  const iso = /^\d{8}$/.test(v) ? `${v.slice(0, 4)}-${v.slice(4, 6)}-${v.slice(6, 8)}` : v.slice(0, 10);
  const d = new Date(iso);
  return isNaN(d.getTime()) ? undefined : d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });
};
const hoofd = (s?: string) => (s ? s.toLowerCase().replace(/(^|[\s-])([a-zà-ÿ])/g, (_m, p, c) => p + c.toUpperCase()) : undefined);
const getal = (v?: string, eenheid = "") => {
  if (v === undefined || v === "" || !Number.isFinite(Number(v)) || Number(v) <= 0) return undefined;
  return `${Number(v).toLocaleString("nl-NL")}${eenheid}`;
};
const geldig = (v?: string) => (v && !/^(niet geregistreerd|geen verstrekking)/i.test(v) ? v : undefined);

export type Regel = [string, string];
export type ApkMelding = { datum: string; soort: string; vervaldatum?: string; gebreken: string[] };
export type Terugroep = { referentie: string; status: string; defect?: string; herstel?: string; publicatie?: string };

export type RdwVolledig = {
  kentekenWeergave: string;
  basis: Regel[];
  brandstof: Regel[][]; // per brandstof (bij hybride meer dan één)
  assen: Regel[][];
  carrosserie: Regel[];
  apk: ApkMelding[] | null;
  terugroep: Terugroep[] | null;
  tellerstand: { oordeel: string; jaar?: string } | null;
  fouten: string[];
};

const regels = (r: [string, string | undefined][]): Regel[] => r.filter((x): x is Regel => !!x[1]);

export async function haalRdwVolledig(input: string): Promise<RdwVolledig | null> {
  const k = normaliseerKenteken(input);
  const q = `kenteken=${encodeURIComponent(k)}`;
  const fouten: string[] = [];
  const poging = async <T,>(naam: string, f: () => Promise<T>): Promise<T | null> => {
    try {
      return await f();
    } catch (e) {
      fouten.push(naam);
      console.error("[rdw-volledig]", naam, e instanceof Error ? e.message : e);
      return null;
    }
  };

  const [basisRijen, brandstofRijen, asRijen, carrRijen, meldingen, gebreken, terugStatus] = await Promise.all([
    poging("basisgegevens", () => rdw("m9d7-ebf2", q)),
    poging("brandstof en emissie", () => rdw("8ys7-d773", q)),
    poging("assen", () => rdw("3huj-srit", `${q}&$order=as_nummer`)),
    poging("carrosserie", () => rdw("vezc-m2t6", q)),
    poging("APK-historie", () => rdw("sgfe-77wx", `${q}&$order=meld_datum_door_keuringsinstantie DESC&$limit=50`)),
    poging("APK-gebreken", () => rdw("a34c-vvps", `${q}&$limit=500`)),
    poging("terugroepacties", () => rdw("t49b-isb7", q)),
  ]);
  const v = basisRijen?.[0];
  if (!v) return null;

  // Omschrijvingen van gebreken en details van terugroepacties in één keer ophalen.
  const gebrekIds = [...new Set((gebreken ?? []).map((g) => g.gebrek_identificatie).filter(Boolean))] as string[];
  const refs = [...new Set((terugStatus ?? []).map((t) => t.referentiecode_rdw).filter(Boolean))] as string[];
  const inLijst = (veld: string, waarden: string[]) =>
    `$where=${encodeURIComponent(`${veld} in (${waarden.map((w) => `'${w.replace(/'/g, "''")}'`).join(",")})`)}`;
  const [gebrekTekst, terugDetail] = await Promise.all([
    gebrekIds.length ? poging("gebrekomschrijvingen", () => rdw("hx2c-gt7k", `${inLijst("gebrek_identificatie", gebrekIds.slice(0, 100))}&$limit=500`)) : Promise.resolve([]),
    refs.length ? poging("terugroepdetails", () => rdw("j9yg-7rg9", inLijst("referentiecode_rdw", refs.slice(0, 50)))) : Promise.resolve([]),
  ]);
  const omschrijving = new Map((gebrekTekst ?? []).map((g) => [g.gebrek_identificatie, g.gebrek_omschrijving]));

  const basis = regels([
    ["Kenteken", kentekenMetStreepjes(k)],
    ["Voertuigsoort", v.voertuigsoort],
    ["Merk", hoofd(v.merk)],
    ["Handelsbenaming", hoofd(v.handelsbenaming)],
    ["Type / variant / uitvoering", [v.type, v.variant, v.uitvoering].filter(Boolean).join(" / ") || undefined],
    ["Europese voertuigcategorie", v.europese_voertuigcategorie],
    ["Inrichting", zin(v.inrichting)],
    ["Kleur", [zin(v.eerste_kleur), zin(geldig(v.tweede_kleur))].filter(Boolean).join(" / ") || undefined],
    ["Datum eerste toelating", datum(v.datum_eerste_toelating)],
    ["Eerste tenaamstelling in Nederland", datum(v.datum_eerste_tenaamstelling_in_nederland)],
    ["Laatste tenaamstelling", datum(v.datum_tenaamstelling)],
    ["Vervaldatum APK", datum(v.vervaldatum_apk)],
    ["Nieuwprijs (catalogusprijs)", getal(v.catalogusprijs) ? `€ ${getal(v.catalogusprijs)}` : undefined],
    ["Bruto BPM", getal(v.bruto_bpm) ? `€ ${getal(v.bruto_bpm)}` : undefined],
    ["Aantal cilinders", getal(v.aantal_cilinders)],
    ["Cilinderinhoud", getal(v.cilinderinhoud, " cc")],
    ["Massa ledig voertuig", getal(v.massa_ledig_voertuig, " kg")],
    ["Massa rijklaar", getal(v.massa_rijklaar, " kg")],
    ["Toegestane maximum massa", getal(v.toegestane_maximum_massa_voertuig, " kg")],
    ["Max. trekgewicht geremd", getal(v.maximum_trekken_massa_geremd, " kg")],
    ["Max. trekgewicht ongeremd", getal(v.maximum_massa_trekken_ongeremd, " kg")],
    ["Zitplaatsen", getal(v.aantal_zitplaatsen)],
    ["Deuren", getal(v.aantal_deuren)],
    ["Wielen", getal(v.aantal_wielen)],
    ["Lengte", getal(v.lengte, " cm")],
    ["Breedte", getal(v.breedte, " cm")],
    ["Wielbasis", getal(v.wielbasis, " cm")],
    ["Typegoedkeuringsnummer", geldig(v.typegoedkeuringsnummer)],
    ["WAM-verzekerd", v.wam_verzekerd],
    ["Taxi", v.taxi_indicator],
    ["Export", v.export_indicator],
    ["Openstaande terugroepactie", v.openstaande_terugroepactie_indicator],
  ]);

  const brandstof = (brandstofRijen ?? []).map((b) =>
    regels([
      ["Brandstof", b.brandstof_omschrijving],
      ["Vermogen", getal(b.nettomaximumvermogen) ? `${getal(b.nettomaximumvermogen)} kW (${Math.round(Number(b.nettomaximumvermogen) * 1.36)} pk)` : undefined],
      ["Verbruik gecombineerd", getal(b.brandstofverbruik_gecombineerd, " l/100 km")],
      ["CO2-uitstoot gecombineerd", getal(b.co2_uitstoot_gecombineerd, " g/km")],
      ["Emissieklasse", b.uitlaatemissieniveau],
      ["Emissiecode", b.emissiecode_omschrijving],
      ["Milieuklasse EG-goedkeuring", b.milieuklasse_eg_goedkeuring_licht],
      ["Roetuitstoot", getal(b.roetuitstoot)],
      ["Geluidsniveau rijdend", getal(b.geluidsniveau_rijdend, " dB(A)")],
      ["Geluidsniveau stationair", getal(b.geluidsniveau_stationair, " dB(A)")],
      ["Actieradius elektrisch", getal(b.actieradius_extern_oplaadbaar, " km")],
    ]),
  );

  const assen = (asRijen ?? []).map((a) =>
    regels([
      ["As", a.as_nummer ? `${a.as_nummer}${a.plaatscode_as ? ` (${a.plaatscode_as === "V" ? "voor" : a.plaatscode_as === "A" ? "achter" : a.plaatscode_as})` : ""}` : undefined],
      ["Spoorbreedte", getal(a.spoorbreedte, " cm")],
      ["Max. aslast (wettelijk)", getal(a.wettelijk_toegestane_maximum_aslast, " kg")],
      ["Max. aslast (technisch)", getal(a.technisch_toegestane_maximum_aslast, " kg")],
      ["Aangedreven", a.aangedreven_as],
    ]),
  );

  const carrosserie = regels(
    (carrRijen ?? []).flatMap((c): [string, string | undefined][] => [["Carrosserietype", c.type_carrosserie_europese_omschrijving ?? c.carrosserietype]]),
  );

  const apk: ApkMelding[] | null = meldingen
    ? meldingen.map((m) => {
        const dag = m.meld_datum_door_keuringsinstantie;
        const bij = (gebreken ?? []).filter((g) => g.meld_datum_door_keuringsinstantie === dag && g.meld_tijd_door_keuringsinstantie === m.meld_tijd_door_keuringsinstantie);
        return {
          datum: datum(dag) ?? "onbekend",
          soort: [m.soort_erkenning_omschrijving, m.soort_melding_ki_omschrijving].filter(Boolean).join(", "),
          vervaldatum: datum(m.vervaldatum_keuring),
          gebreken: bij.map((g) => `${omschrijving.get(g.gebrek_identificatie) ?? `Gebrek ${g.gebrek_identificatie}`}${Number(g.aantal_gebreken_geconstateerd) > 1 ? ` (${g.aantal_gebreken_geconstateerd}x)` : ""}`),
        };
      })
    : null;

  const detail = new Map((terugDetail ?? []).map((t) => [t.referentiecode_rdw, t]));
  const terugroep: Terugroep[] | null = terugStatus
    ? terugStatus.map((t) => {
        const d = detail.get(t.referentiecode_rdw);
        return {
          referentie: t.referentiecode_rdw ?? "",
          status: t.status ?? "onbekend",
          defect: d?.omschrijving_defect,
          herstel: d?.beschrijving_van_het_herstel,
          publicatie: datum(d?.publicatiedatum_rdw),
        };
      })
    : null;

  return {
    kentekenWeergave: kentekenMetStreepjes(k),
    basis,
    brandstof,
    assen,
    carrosserie,
    apk,
    terugroep,
    tellerstand: v.tellerstandoordeel ? { oordeel: v.tellerstandoordeel, jaar: v.jaar_laatste_registratie_tellerstand } : null,
    fouten,
  };
}

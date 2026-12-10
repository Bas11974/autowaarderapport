/**
 * Informatie per klassieker: historie, uitvoeringen, tijdlijn, actiemodellen, veilingrecords.
 * Eén bestand per model in deze map; registreren in index.ts.
 * Regels: alleen feiten met een bron in `bronnen`; twijfel = weglaten. Geen em dashes. Op de site "u".
 */
export type Tijdlijnpunt = { jaar: string; titel: string; tekst: string };
export type Motor = { naam: string; cc?: number; pk?: string; jaren: string; opmerking?: string };
export type Actiemodel = { naam: string; jaar: string; aantal?: string; tekst: string };
export type Veiling = { datum: string; auto: string; bedrag: string; veiling: string; bron: string };
export type Bron = { titel: string; url: string };

/** Een beeld dat Bas met Midjourney maakt en in beheer uploadt (slot = bestandsnaam). */
/** ai: false bij een eigen foto of ander beeld; dan geen AI-vermelding onder het beeld. */
export type Beeldslot = { slot: string; onderschrift: string; prompt: string; ai?: boolean };

export type ModelInfo = {
  /** Gelijk aan pad(g).join("/") van de generatie in modellen.ts. */
  sleutel: string;
  /** Naam in lopende tekst als die afwijkt, bijvoorbeeld "Fiat 500" voor fiat/500/klassiek. */
  weergave?: string;
  /** Datum waarop de tekst is geschreven of bijgewerkt (JJJJ-MM-DD). */
  bijgewerkt: string;
  /** Titel boven het informatiedeel, bijvoorbeeld "Geschiedenis van de Volkswagen Kever". */
  kop: string;
  intro: string[];
  /** Kerncijfers in een blok bovenaan: [label, waarde]. */
  kerncijfers: [string, string][];
  historie: { kop: string; tekst: string[] }[];
  /** Modellen en generaties van oud naar nieuw. */
  tijdlijn: Tijdlijnpunt[];
  carrosserie: [string, string][];
  motoren: Motor[];
  /** Herkenning per periode: facelifts en zichtbare wijzigingen. */
  facelifts: Tijdlijnpunt[];
  actiemodellen: Actiemodel[];
  mijlpalen: Tijdlijnpunt[];
  veilingen: Veiling[];
  /** Aanbod op autokopen.nl: pad zoals /auto/volkswagen/kever, eventueel met ?year_min=&year_max=. */
  autokopen?: { pad: string; momentopname?: { aantal: number; mediaan?: number; datum: string } };
  /** YouTube-video van een officieel kanaal (merk, museum) of rechtenvrij. */
  video?: { youtube: string; titel: string; kanaal: string };
  beelden: Beeldslot[];
  /** Extra veelgestelde vragen voor dit model. */
  faq?: [string, string][];
  bronnen: Bron[];
};

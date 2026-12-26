/**
 * Informatie per klassieker: historie, uitvoeringen, tijdlijn, actiemodellen, veilingrecords.
 * Eén bestand per model in deze map; registreren in index.ts.
 * Regels: alleen feiten met een bron in `bronnen`; twijfel = weglaten. Geen em dashes. Op de site "u".
 */
export type Tijdlijnpunt = { jaar: string; titel: string; tekst: string };
export type Motor = { naam: string; cc?: number; pk?: string; jaren: string; opmerking?: string };
export type Actiemodel = { naam: string; jaar: string; aantal?: string; tekst: string };
/** bedrag in euro; origineel: het bedrag in de valuta van de veiling, omgerekend met de ECB-koers van de veilingdatum. */
export type Veiling = { datum: string; auto: string; bedrag: string; origineel?: string; veiling: string; bron: string };
export type Bron = { titel: string; url: string };

/** Een beeld dat Bas met Midjourney maakt en in beheer uploadt (slot = bestandsnaam). */
/** ai: false bij een eigen foto of ander beeld; dan geen AI-vermelding onder het beeld. */
export type Beeldslot = { slot: string; onderschrift: string; prompt: string; ai?: boolean; foto?: Stockfoto };

/**
 * Stockfoto als er geen eigen beeld is geüpload. Een geüpload beeld in beheer gaat altijd voor.
 * Alleen toevoegen als zeker is dat de foto het juiste model en de juiste generatie toont.
 * Elke foto staat ook in FOTOLICENTIES.md (bewijs van de licentie op het moment van ophalen).
 * Regels per bron: zie FOTOLICENTIES.md. Geen Unsplash+, geen CC-licentie met NC of ND.
 */
export type Stockfoto = {
  src: string;
  /** Beschrijving van deze foto (alt-tekst en onderschrift); het onderschrift van het slot hoort bij het eigen beeld. */
  onderschrift: string;
  fotograaf: string;
  fotograafUrl?: string;
  /** Pagina van de foto bij de bron. */
  pagina: string;
  bron: "Unsplash" | "Pexels" | "Pixabay" | "Wikimedia Commons" | "Flickr";
  /** Bijvoorbeeld "Unsplash-licentie", "Pexels-licentie", "CC BY-SA 4.0". */
  licentie: string;
  licentieUrl: string;
  /** Titel van het werk bij de bron; verplicht voor CC-licenties. */
  titel?: string;
  /** Verplicht bij CC BY(-SA) als het beeld is aangepast, bijvoorbeeld "bijgesneden". */
  wijzigingen?: string;
  /** Datum (JJJJ-MM-DD) waarop licentie en maker op de bronpagina zijn gecontroleerd. */
  gecontroleerd: string;
};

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

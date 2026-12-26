import "server-only";
import { db } from "@/lib/db";
import { esc, layout } from "@/lib/mail";

/**
 * E-mailsjablonen die in het beheer te wijzigen zijn.
 * Tekst: alinea's gescheiden door een lege regel. {{variabele}} wordt ingevuld; **tekst** wordt vet; [tekst](/pagina) wordt een link naar onze site.
 * Een regel met alleen {{knop}} of {{gegevens}} wordt vervangen door de knop of de gegevenstabel.
 * Staat er geen eigen versie in de database, dan gebruiken we de standaardtekst hieronder.
 */

export type SjabloonDef = {
  sleutel: string;
  naam: string;
  groep: "Taxatie op locatie" | "Waarderapporten" | "Reviews" | "Nieuwsbrief" | "Intern";
  wanneer: string;
  titel: string; // kop boven in de mail
  onderwerp: string;
  tekst: string;
  variabelen: string[];
  blokken: ("knop" | "gegevens")[];
};

const GROET = "Met vriendelijke groet,\nAutoWaardeRapport";

export const SJABLONEN: SjabloonDef[] = [
  {
    sleutel: "fysiek_aanvraag",
    naam: "Aanvraag taxatie op locatie ontvangen",
    groep: "Taxatie op locatie",
    wanneer: "Direct nadat de klant op de site een taxatie op locatie aanvraagt. Bevat de link naar de planner.",
    titel: "Wij hebben uw aanvraag ontvangen",
    onderwerp: "Wij hebben uw aanvraag ontvangen",
    tekst: "Hartelijk dank voor uw aanvraag voor een fysieke taxatie van uw {{auto}}. Klik op de link om de afspraak compleet te maken.\n\n{{knop}}\n\n**Goed voorbereid:** bekijk [wat u klaarlegt voor de taxateur](/voorbereiding-taxatie).\n\nDeze link is persoonlijk. Stuur deze e-mail niet door.",
    variabelen: ["naam", "auto"],
    blokken: ["knop"],
  },
  {
    sleutel: "afspraak_aangevraagd",
    naam: "Afspraakverzoek ontvangen",
    groep: "Taxatie op locatie",
    wanneer: "Nadat de klant in de planner een voorkeursdatum heeft gekozen.",
    titel: "Wij hebben uw afspraakverzoek ontvangen",
    onderwerp: "Uw afspraakverzoek voor een taxatie op locatie",
    tekst: `Geachte {{naam}},\n\nHartelijk dank. Hieronder ziet u uw voorkeur. Wij controleren onze planning en bevestigen zo snel mogelijk of deze datum en dit dagdeel lukken. Daarna ontvangt u een afspraakbevestiging met het tijdstip.\n\n{{gegevens}}\n\nHeeft u vragen, of past het toch niet? Beantwoord dan deze e-mail. Bij vragen over uw aanvraag nemen wij contact met u op.\n\n${GROET}`,
    variabelen: ["naam", "auto", "voorkeursdatum", "dagdeel", "adres", "prijs", "referentie"],
    blokken: ["gegevens"],
  },
  {
    sleutel: "afspraak_bevestigd",
    naam: "Afspraakbevestiging",
    groep: "Taxatie op locatie",
    wanneer: "Als een beheerder in het beheer op 'Bevestiging naar klant sturen' klikt.",
    titel: "Uw afspraak staat vast",
    onderwerp: "Afspraakbevestiging taxatie op locatie: {{datum}}",
    tekst: `Geachte {{naam}},\n\nHierbij bevestigen wij de afspraak voor de taxatie op locatie. De taxateur komt op het onderstaande adres.\n\n{{gegevens}}\n\nWilt u ervoor zorgen dat de auto bereikbaar is en dat het kentekenbewijs en eventuele onderhoudshistorie klaarliggen? In onze [checklist](/voorbereiding-taxatie) ziet u wat verder van pas komt. U ontvangt een dag van tevoren en drie uur van tevoren een herinnering.\n\nPast het toch niet? Beantwoord dan deze e-mail, dan zoeken wij samen een ander moment.\n\n${GROET}`,
    variabelen: ["naam", "auto", "datum", "tijd", "adres", "prijs", "referentie"],
    blokken: ["gegevens"],
  },
  {
    sleutel: "herinnering_dag",
    naam: "Herinnering een dag van tevoren",
    groep: "Taxatie op locatie",
    wanneer: "Automatisch 24 uur voor een bevestigde afspraak.",
    titel: "Morgen komt de taxateur",
    onderwerp: "Herinnering: morgen komt de taxateur",
    tekst: `Geachte {{naam}},\n\nMorgen komt de taxateur bij u langs voor de taxatie op locatie.\n\n{{gegevens}}\n\nWilt u ervoor zorgen dat de auto bereikbaar is en dat het kentekenbewijs klaarligt? In onze [checklist](/voorbereiding-taxatie) ziet u wat verder van pas komt. Komt er iets tussen? Beantwoord dan zo snel mogelijk deze e-mail.\n\n${GROET}`,
    variabelen: ["naam", "auto", "datum", "tijd", "adres", "referentie"],
    blokken: ["gegevens"],
  },
  {
    sleutel: "herinnering_uur",
    naam: "Herinnering drie uur van tevoren",
    groep: "Taxatie op locatie",
    wanneer: "Automatisch drie uur voor een bevestigde afspraak.",
    titel: "Vandaag komt de taxateur",
    onderwerp: "Herinnering: vandaag om {{tijd_van}} uur komt de taxateur",
    tekst: `Geachte {{naam}},\n\nOver ongeveer drie uur komt de taxateur bij u langs voor de taxatie op locatie.\n\n{{gegevens}}\n\nKomt er iets tussen? Beantwoord dan zo snel mogelijk deze e-mail.\n\n${GROET}`,
    variabelen: ["naam", "auto", "datum", "tijd", "tijd_van", "adres", "referentie"],
    blokken: ["gegevens"],
  },
  {
    sleutel: "rapport_vragenlijst",
    naam: "Aanvraag waarderapport ontvangen",
    groep: "Waarderapporten",
    wanneer: "Na een aanvraag voor het online of uitgebreid waarderapport. Bevat de link naar de vragenlijst.",
    titel: "Wij hebben uw aanvraag ontvangen",
    onderwerp: "Wij hebben uw aanvraag ontvangen",
    tekst: "Hartelijk dank voor uw aanvraag voor een {{product}} van uw {{auto}}.\n\n**Volgende stap:** wilt u de vragenlijst invullen en foto's van uw auto uploaden? Op basis daarvan bepaalt de beoordelaar de waarde. U kunt tussendoor stoppen; uw antwoorden worden bewaard.\n\n{{knop}}\n\n**Handig om vooraf te bekijken:**\n[Zo maakt u goede foto's, met voorbeelden](/fotos-voor-taxatie)\n[Dit legt u klaar](/voorbereiding-taxatie)\n[Uitleg over uw rapport]({{rapportpagina}})\n\nDeze link is persoonlijk. Bewaar deze e-mail, dan kunt u later verdergaan.",
    variabelen: ["auto", "product", "rapportpagina"],
    blokken: ["knop"],
  },
  {
    sleutel: "dossier_ingediend",
    naam: "Gegevens ingediend",
    groep: "Waarderapporten",
    wanneer: "Als de klant de vragenlijst heeft ingediend.",
    titel: "Uw gegevens zijn ingediend",
    onderwerp: "Uw gegevens zijn ingediend",
    tekst: `{{aanhef}}\n\nHartelijk dank. De beoordelaar gaat aan de slag met uw {{auto}}. U hoort binnen de afgesproken levertijd van ons. Heeft de beoordelaar nog vragen, dan ontvangt u een e-mail of wordt u gebeld.\n\n{{knop}}\n\n${GROET}`,
    variabelen: ["aanhef", "auto"],
    blokken: ["knop"],
  },
  {
    sleutel: "dossier_aanvulling",
    naam: "Vraag van de beoordelaar",
    groep: "Waarderapporten",
    wanneer: "Als de beoordelaar om aanvulling vraagt.",
    titel: "De beoordelaar heeft een vraag",
    onderwerp: "De beoordelaar heeft een vraag over uw {{auto}}",
    tekst: `{{aanhef}}\n\nBij de beoordeling van uw {{auto}} heeft de beoordelaar de volgende vraag:\n\n{{bericht}}\n\nWilt u uw gegevens via de knop aanvullen en opnieuw indienen?\n\n{{knop}}\n\n${GROET}`,
    variabelen: ["aanhef", "auto", "bericht"],
    blokken: ["knop"],
  },
  {
    sleutel: "review_verzoek",
    naam: "Verzoek om een Google-review",
    groep: "Reviews",
    wanneer: "Eén keer per klant: 4 dagen na een betaald rapport of 7 dagen na een uitgevoerde taxatie op locatie.",
    titel: "Hoe heeft u onze dienst ervaren?",
    onderwerp: "Hoe heeft u AutoWaardeRapport ervaren?",
    tekst: `{{aanhef}}\n\nOnlangs hebben wij de waarde van uw {{auto}} vastgelegd. Wij horen graag hoe u dat heeft ervaren, ook als er iets beter kon.\n\nMet een korte review op Google helpt u andere autobezitters bij hun keuze. Een paar zinnen is genoeg.\n\n{{knop}}\n\nHeeft u nog een vraag of klopt er iets niet? Beantwoord dan deze e-mail, dan kijken wij ernaar.\n\nWij sturen u dit verzoek maar één keer.\n\n${GROET}`,
    variabelen: ["aanhef", "auto"],
    blokken: ["knop"],
  },
  {
    sleutel: "rapport_klaar",
    naam: "Rapport klaar",
    groep: "Waarderapporten",
    wanneer: "Als de beoordelaar het rapport heeft goedgekeurd.",
    titel: "Het rapport van uw {{auto}}",
    onderwerp: "Het rapport van uw {{auto}}",
    tekst: `{{aanhef}}\n\nUw {{product}} is beoordeeld{{beoordeeld_door}}. De uitkomst vindt u hieronder.\n\n{{gegevens}}\n\n{{toelichting}}\n\nHet volledige rapport met de onderbouwing en foto's kunt u online bekijken en als pdf downloaden.\n\n{{knop}}\n\n${GROET}`,
    variabelen: ["aanhef", "auto", "product", "beoordeeld_door", "taxateur", "toelichting"],
    blokken: ["gegevens", "knop"],
  },
  {
    sleutel: "nieuwsbrief_welkom",
    naam: "Aanmelding nieuwsbrief bevestigd",
    groep: "Nieuwsbrief",
    wanneer: "Direct na een nieuwe aanmelding voor de nieuwsbrief, via de site, een aanvraag of de wachtrij. Niet bij een wijziging van de frequentie.",
    titel: "U bent aangemeld voor de nieuwsbrief",
    onderwerp: "U bent aangemeld voor de nieuwsbrief",
    tekst: `Hartelijk dank voor uw aanmelding. U ontvangt {{frequentie}} een overzicht van onze nieuwste berichten over autowaarde, bijtelling en de youngtimerregeling.\n\nHebt u zich niet zelf aangemeld, of wilt u de nieuwsbrief toch niet ontvangen? Dan meldt u zich met de knop hieronder direct af. Afmelden kan ook via de link in elke nieuwsbrief.\n\n{{knop}}\n\nHoe wij met uw gegevens omgaan, leest u in onze [privacyverklaring](/privacy).\n\n${GROET}`,
    variabelen: ["frequentie"],
    blokken: ["knop"],
  },
  {
    sleutel: "intern_afspraak",
    naam: "Melding: afspraak inplannen",
    groep: "Intern",
    wanneer: "Naar alle gebruikers met het recht 'Meldingen ontvangen', zodra een klant een voorkeursdatum kiest.",
    titel: "Nieuwe afspraak inplannen",
    onderwerp: "Taxatie op locatie inplannen: {{auto}}, {{voorkeursdatum}}",
    tekst: "{{naam}} wil een taxatie op locatie.\n\n{{gegevens}}\n\n{{knop}}",
    variabelen: ["naam", "auto", "voorkeursdatum", "dagdeel", "adres", "prijs", "referentie"],
    blokken: ["gegevens", "knop"],
  },
];

export const sjabloonDef = (sleutel: string) => SJABLONEN.find((s) => s.sleutel === sleutel);

export type SjabloonInhoud = { onderwerp: string; tekst: string; gewijzigd_op?: string | null; gewijzigd_door?: string | null };

const g = globalThis as unknown as { __awrSjablonen?: Map<string, SjabloonInhoud> };
const mem = () => (g.__awrSjablonen ??= new Map());

/** Eigen versies uit de database. Ontbreekt de tabel nog, dan gewoon de standaardteksten. */
export async function eigenSjablonen(): Promise<Map<string, SjabloonInhoud>> {
  const c = db();
  if (!c) return mem();
  const { data, error } = await c.from("email_sjablonen").select("sleutel, onderwerp, tekst, gewijzigd_op, gewijzigd_door");
  if (error) return new Map();
  return new Map((data ?? []).map((r) => [r.sleutel as string, r as SjabloonInhoud]));
}

export async function huidigSjabloon(sleutel: string): Promise<SjabloonInhoud & { eigen: boolean }> {
  const def = sjabloonDef(sleutel);
  if (!def) throw new Error(`Onbekend sjabloon ${sleutel}`);
  const eigen = (await eigenSjablonen().catch(() => new Map<string, SjabloonInhoud>())).get(sleutel);
  return eigen ? { ...eigen, eigen: true } : { onderwerp: def.onderwerp, tekst: def.tekst, eigen: false };
}

export async function bewaarSjabloon(sleutel: string, inhoud: { onderwerp: string; tekst: string }, door: string) {
  const rij = { sleutel, ...inhoud, gewijzigd_op: new Date().toISOString(), gewijzigd_door: door };
  const c = db();
  if (!c) return void mem().set(sleutel, rij);
  const { error } = await c.from("email_sjablonen").upsert(rij);
  if (error) throw new Error(error.message);
}

export async function herstelSjabloon(sleutel: string) {
  const c = db();
  if (!c) return void mem().delete(sleutel);
  const { error } = await c.from("email_sjablonen").delete().eq("sleutel", sleutel);
  if (error) throw new Error(error.message);
}

export type Blokken = Partial<Record<"knop" | "gegevens", { html: string; tekst: string }>>;

const vul = (s: string, vars: Record<string, string>) => s.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k: string) => vars[k] ?? "");

/** [tekst](/pagina), alleen naar pagina's op onze eigen site. */
const LINK = /\[([^\]\n]+)\]\((?:https:\/\/autowaarderapport\.nl)?(\/[\w/#-]*)\)/g;
const SITE = "https://autowaarderapport.nl";

/** Zet een sjabloon om in onderwerp, html en platte tekst. */
export function zetOm(def: Pick<SjabloonDef, "titel">, inhoud: { onderwerp: string; tekst: string }, vars: Record<string, string>, blokken: Blokken = {}) {
  const alineas = inhoud.tekst.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  const html: string[] = [];
  const tekst: string[] = [];
  for (const ruw of alineas) {
    const a = ruw.trim();
    const blok = a.match(/^\{\{\s*(knop|gegevens)\s*\}\}$/);
    if (blok) {
      const b = blokken[blok[1] as "knop" | "gegevens"];
      if (b) {
        html.push(b.html);
        tekst.push(b.tekst);
      }
      continue;
    }
    const gevuld = vul(a, vars).trim();
    if (!gevuld) continue;
    tekst.push(gevuld.replace(/\*\*/g, "").replace(LINK, (_, t: string, pad: string) => `${t}: ${SITE}${pad}`));
    // Eerst escapen, dan pas vet en regeleinden, zodat ingevulde waarden nooit als html tellen.
    html.push(`<p>${esc(gevuld).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(LINK, `<a href="${SITE}$2" style="color:#15202b">$1</a>`).replace(/\n/g, "<br>")}</p>`);
  }
  const titel = vul(def.titel, vars);
  return { onderwerp: vul(inhoud.onderwerp, vars).replace(/\s+/g, " ").trim(), html: layout(titel, html.join("\n")), tekst: tekst.join("\n\n") };
}

/** Haal het (eventueel aangepaste) sjabloon op en vul het in. */
export async function maakMail(sleutel: string, vars: Record<string, string>, blokken: Blokken = {}) {
  const def = sjabloonDef(sleutel)!;
  const inhoud = await huidigSjabloon(sleutel).catch(() => ({ onderwerp: def.onderwerp, tekst: def.tekst }));
  return zetOm(def, inhoud, vars, blokken);
}

/** Voorbeeldwaarden voor het voorbeeld in het beheer. */
export const VOORBEELD: Record<string, string> = {
  naam: "Jan de Vries",
  aanhef: "Geachte heer De Vries,",
  auto: "Fiat Nuova 500 (96-09-UD)",
  product: "uitgebreid waarderapport",
  rapportpagina: "/uitgebreid-waarderapport",
  voorkeursdatum: "dinsdag 22 december 2026",
  datum: "dinsdag 22 december 2026",
  dagdeel: "ochtend",
  tijd: "tussen 10:00 en 11:00 uur",
  tijd_van: "10:00",
  adres: "Dorpsstraat 1, 1234 AB Heerde",
  prijs: "€ 217,80",
  referentie: "TOL-20261214-AB12",
  bericht: "Kunt u een foto van de kilometerteller toevoegen?",
  taxateur: ", C. de Klerk,",
  beoordeeld_door: " door C. de Klerk",
  toelichting: "",
  frequentie: "elke maandag",
};

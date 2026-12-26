import "server-only";
import { haalTellerstand } from "@/lib/rdw";
import type { Tellerstand } from "@/lib/vehicle";
import { Link, Document, Image, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { leesFotoBestand, type Dossier, type DossierFoto } from "@/lib/opslag";
import { LOCATIE_NODIG } from "@/lib/aanbod";
import { ervaringVan, isErkendTaxateur, omschrijvingVan, rapportNaam } from "@/lib/beoordelaar";
import { ADVERTENTIE, adresVan, FOTOS, naamVan, NIET_IN_RAPPORT, rapportTekst, type CorrectieVeld } from "@/lib/vragenlijst";
import { zegge } from "@/lib/zegge";
import { LOGO_PDF, LOGO_VERHOUDING } from "@/lib/logo-pdf";

/**
 * Taxatierapport als pdf. Opbouw naar de gangbare Nederlandse indeling (rubrieken A t/m H),
 * met de vermelding dat de beoordeling op afstand plaatsvond.
 */

const INK = "#15202b";
const ZACHT = "#46535e";
const LIJN = "#c8d1d8";
const MIST = "#eef2f4";
const PLAAT = "#f2c200";

const s = StyleSheet.create({
  pagina: { paddingTop: 44, paddingBottom: 64, paddingHorizontal: 48, fontFamily: "Helvetica", fontSize: 9.5, color: INK, lineHeight: 1.4 },
  kop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: LIJN },
  merk: { fontFamily: "Helvetica-Bold", fontSize: 13 },
  merkAccent: { width: 18, height: 10, backgroundColor: PLAAT, borderWidth: 1, borderColor: INK, borderRadius: 2, marginRight: 6 },
  kopRechts: { fontSize: 8, color: ZACHT, textAlign: "right" },
  titel: { fontFamily: "Helvetica-Bold", fontSize: 30, marginTop: 30, lineHeight: 1.15 },
  ondertitel: { fontSize: 10, color: ZACHT, marginTop: 4 },
  label: { fontSize: 8, color: ZACHT, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 2 },
  rubriek: { fontFamily: "Helvetica-Bold", fontSize: 10.5, backgroundColor: MIST, paddingVertical: 5, paddingHorizontal: 8, marginTop: 16, marginBottom: 8 },
  rij: { flexDirection: "row", paddingVertical: 2.5, borderBottomWidth: 0.5, borderBottomColor: MIST },
  sleutel: { width: "34%", color: ZACHT },
  waarde: { width: "66%" },
  tweeKol: { flexDirection: "row", gap: 18 },
  kol: { flex: 1 },
  waardeBlok: { marginTop: 14, marginBottom: 6, paddingVertical: 12, paddingHorizontal: 14, borderWidth: 1.5, borderColor: INK, borderRadius: 3 },
  waardeGroot: { fontFamily: "Helvetica-Bold", fontSize: 20, marginTop: 2, marginBottom: 4, lineHeight: 1.2 },
  alinea: { marginBottom: 6 },
  vet: { fontFamily: "Helvetica-Bold" },
  fotoRaster: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  foto: { width: 241, marginBottom: 8 },
  fotoBeeld: { width: 241, height: 181, objectFit: "cover", borderRadius: 2 },
  fotoLabel: { fontSize: 8, color: ZACHT, marginTop: 3 },
  tabelKop: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: INK, paddingBottom: 3, marginBottom: 2, fontFamily: "Helvetica-Bold" },
});

const euro2 = (n?: number) =>
  n === undefined || n === null ? "" : new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(n);
const datumLang = (iso?: string | null) =>
  iso ? new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" }).format(new Date(iso)) : "";

import { dossiernummer } from "@/lib/opslag";
import { tellerTekst } from "@/lib/tellerstand";
export { dossiernummer };

/** Het doel zoals het in de verklaring van de taxateur staat: "... te waarderen ten behoeve van ...". */
const DOEL_ZIN: Record<string, string> = {
  "Verzekering (taxatiewaarde voor uw polis)": "het aangaan of aanpassen van een verzekering",
  "Belastingdienst: youngtimer of bijtelling": "de vaststelling van de waarde voor de Belastingdienst (youngtimerregeling of bijtelling)",
  "Belastingdienst: auto van de zaak naar privé, of andersom": "de overdracht tussen onderneming en privévermogen",
  "Verkoop of aankoop": "de verkoop of aankoop van het voertuig",
  "Erfenis, scheiding of verdeling": "een erfenis, scheiding of verdeling",
};

const KLASSEN: [string, string][] = [
  ["1 Excellent", "In concoursstaat. Techniek, interieur en exterieur in alle details origineel en in nieuwstaat."],
  ["2 Zeer goed", "In zeer goede staat, zonder noemenswaardige afwijkingen. Eventuele restauratie volgens fabrieksspecificaties."],
  ["3 Goed", "In goede staat met lichte gebruikssporen of kleine optische onvolkomenheden. Rijklaar."],
  ["4 Voldoende", "In redelijke tot voldoende staat met de nodige gebruiks- en slijtagesporen. Lichte werkzaamheden wenselijk."],
  ["5 Matig", "In matige staat, niet compleet of met achterstallig onderhoud. Niet direct geschikt voor het verkeer."],
];

function Rij({ k, w }: { k: string; w?: string | number | null }) {
  if (w === undefined || w === null || w === "") return null;
  return (
    <View style={s.rij} wrap={false}>
      <Text style={s.sleutel}>{k}</Text>
      <Text style={s.waarde}>{String(w)}</Text>
    </View>
  );
}

function Kop({ nummer }: { nummer: string }) {
  return (
    <View style={s.kop} fixed>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image src={LOGO_PDF} style={{ width: 130, height: 130 / LOGO_VERHOUDING }} />
      </View>
      <Text style={s.kopRechts}>Dossiernummer {nummer}</Text>
    </View>
  );
}

function Voet() {
  // Losse elementen: een View met daarin een paginanummer (render) valt in deze versie van react-pdf weg.
  return (
    <>
      <View fixed style={{ position: "absolute", bottom: 40, left: 48, right: 48, borderTopWidth: 0.5, borderTopColor: LIJN }} />
      <Text fixed style={{ position: "absolute", bottom: 26, left: 48, fontSize: 7.5, color: ZACHT }}>
        AutoWaardeRapport · Oude Luttikhuys BV · Blekerstraat 174, 7513 DZ Enschede · KvK 08122060 · autowaarderapport.nl
      </Text>
    </>
  );
}

/** Paginanummer. Moet als laatste element op de pagina staan, anders tekent react-pdf het niet. */
function PaginaNummer() {
  return (
    <Text
      fixed
      style={{ position: "absolute", top: 806, right: 48, fontSize: 7.5, color: ZACHT }}
      render={({ pageNumber, totalPages }) => `${pageNumber} van ${totalPages}`}
    >
      {" "}
    </Text>
  );
}

type Beeld = { foto: DossierFoto; data: Buffer };

/** Korte weergave van een advertentielink voor in het rapport. */
const korteLink = (url: string) => {
  const t = url.replace(/^https?:\/\/(www\.)?/, "");
  return t.length > 70 ? `${t.slice(0, 67)}...` : t;
};

function RapportDocument({ d, beelden: alle, voorbeeld, teller }: { d: Dossier; beelden: Beeld[]; voorbeeld: boolean; teller?: Tellerstand | null }) {
  const beelden = alle.filter((b) => b.foto.soort !== ADVERTENTIE);
  const advertentie = new Map(alle.filter((b) => b.foto.soort === ADVERTENTIE).map((b) => [b.foto.id, b]));
  const a = d.antwoorden ?? {};
  const w = d.waarde;
  const nummer = dossiernummer(d);
  const uitgebreid = d.product === "uitgebreid";
  const taxateur = d.beoordeeld_door ?? "";
  const erkend = isErkendTaxateur(taxateur);
  const ervaring = erkend ? [] : ervaringVan(taxateur);
  const eigenBeoordeling = uitgebreid && !erkend;
  const fiscaal = (a.doel ?? "").startsWith("Belastingdienst");
  const peildatum = d.beoordeeld_op ?? d.ingediend_op ?? d.aangemaakt_op;
  const soortWaarde = w?.soortWaarde ?? "Waarde in het economisch verkeer";
  const doel = DOEL_ZIN[a.doel ?? ""] ?? (a.doel_toelichting ? a.doel_toelichting.charAt(0).toLowerCase() + a.doel_toelichting.slice(1) : "");
  const voorblad = beelden.find((b) => b.foto.soort === "linksvoor") ?? beelden[0];
  const naam = naamVan(a) || d.email;
  // Wat de taxateur heeft gecorrigeerd, gaat voor op de opgave van de klant.
  const g = (veld: CorrectieVeld) => (w?.correcties && veld in w.correcties ? w.correcties[veld] : rapportTekst(veld, a, d.voertuig.model)) || undefined;
  const auto = `${d.voertuig.merk} ${d.voertuig.model}`;

  return (
    <Document title={`${rapportNaam(d)} ${auto}`} author="AutoWaardeRapport" subject={nummer}>
      {/* Voorblad */}
      <Page size="A4" style={s.pagina}>
        <Kop nummer={nummer} />
        <Voet />
        {voorbeeld && <Text style={{ color: "#a3341f", fontFamily: "Helvetica-Bold" }}>CONCEPT: NOG NIET ONDERTEKEND</Text>}
        <Text style={eigenBeoordeling ? [s.titel, { fontSize: 26 }] : s.titel}>{rapportNaam(d)}</Text>
        <Text style={s.ondertitel}>
          {uitgebreid ? (erkend ? "Opgesteld conform artikel 7:960 BW, op afstand beoordeeld" : "Op afstand beoordeeld") : "Online waardebepaling op basis van aangeleverde gegevens en foto's"}
        </Text>
        <View style={[s.tweeKol, { marginTop: 28 }]}>
          <View style={s.kol}>
            <Text style={s.label}>In opdracht van</Text>
            <Text>{naam}</Text>
            {a.straat ? <Text>{a.straat}</Text> : null}
            {a.postcode || a.plaats ? <Text>{adresVan({ postcode: a.postcode, plaats: a.plaats })}</Text> : null}
            <Text>{d.email}</Text>
            {a.telefoon ? <Text>{a.telefoon}</Text> : null}
            <Text style={[s.label, { marginTop: 14 }]}>Inzake</Text>
            <Text style={s.vet}>{auto}</Text>
            {d.voertuig.kenteken ? <Text>Kenteken {d.voertuig.kenteken}</Text> : null}
            {d.voertuig.bouwjaar ? <Text>Bouwjaar {d.voertuig.bouwjaar}</Text> : null}
            <Text style={[s.label, { marginTop: 14 }]}>Beoordeeld en gewaardeerd door</Text>
            <Text>{taxateur || "Nog niet beoordeeld"}</Text>
            <Text style={[s.label, { marginTop: 14 }]}>Datum</Text>
            <Text>{datumLang(peildatum)}</Text>
          </View>
          <View style={s.kol}>
            {voorblad ? <Image src={{ data: voorblad.data, format: "jpg" }} style={{ width: "100%", height: 190, objectFit: "cover", borderRadius: 2 }} /> : null}
          </View>
        </View>
        {w ? (
          <View style={[s.waardeBlok, { marginTop: 36 }]}>
            <Text style={s.label}>{soortWaarde}</Text>
            <Text style={s.waardeGroot}>{euro2(w.economisch)}</Text>
            <Text style={{ color: ZACHT, marginTop: 2 }}>Zegge: {zegge(w.economisch)}</Text>
          </View>
        ) : null}
        <PaginaNummer />
      </Page>

      {/* A t/m H */}
      <Page size="A4" style={s.pagina}>
        <Kop nummer={nummer} />
        <Voet />
        <Text style={s.rubriek}>A/C. Voertuig- en kentekengegevens</Text>
        <Rij k="Merk" w={d.voertuig.merk} />
        <Rij k="Model en type" w={g("model")} />
        <Rij k="Kenteken" w={d.voertuig.kenteken ?? "Geen Nederlands kenteken"} />
        <Rij k="Bouwjaar" w={d.voertuig.bouwjaar} />
        <Rij k="Chassisnummer (VIN)" w={g("chassisnummer")} />
        <Rij k="Tellerstand" w={g("kilometerstand")} />
        {teller ? (
          <Rij
            k="Tellerstandoordeel RDW"
            w={`${teller.oordeel}${teller.jaar ? ` (laatste registratie ${teller.jaar})` : ""}${teller.toelichting && teller.code !== "00" && teller.code !== "03" ? `. ${teller.toelichting}` : ""}`}
          />
        ) : null}
        <Rij k="Transmissie" w={g("transmissie")} />
        <Rij k="Bron voertuiggegevens" w={d.voertuig.bron === "rdw" ? "Kentekenregister RDW" : "Opgave opdrachtgever"} />
        <Rij k="Originaliteit" w={g("originaliteit")} />
        {w?.oordeel ? (
          <Text style={[s.alinea, { marginTop: 8 }]}>
            <Text style={s.vet}>Samengevat oordeel: </Text>
            {w.oordeel}
          </Text>
        ) : null}
        {w ? (
          <>
            <Text style={[s.alinea, { marginTop: 6 }]}>
              Ondergetekende, {taxateur}, in aanmerking nemende dat hij of zij van de opdrachtgever opdracht heeft gekregen om bovenvermelde auto op
              afstand te beoordelen aan de hand van de door de opdrachtgever aangeleverde gegevens en foto&apos;s, ingediend op {datumLang(d.ingediend_op)},
              en te waarderen{doel ? ` ten behoeve van ${doel}` : ""}, kent daaraan de volgende waarde toe.
            </Text>
            <View style={s.waardeBlok} wrap={false}>
              <Text style={s.label}>{soortWaarde}</Text>
              <Text style={s.waardeGroot}>{euro2(w.economisch)}</Text>
              <Text style={{ color: ZACHT }}>Zegge: {zegge(w.economisch)}</Text>
            </View>
            {(w.verkoopadvies || w.handel || w.inruil) ? (
              <View style={{ marginTop: 4 }}>
                <Rij k="Verkoopadviesprijs" w={euro2(w.verkoopadvies)} />
                <Rij k="Handelswaarde" w={euro2(w.handel)} />
                <Rij k="Inruilwaarde" w={euro2(w.inruil)} />
              </View>
            ) : null}
          </>
        ) : null}

        <Text style={s.rubriek}>B. {erkend ? "Taxatie" : "Waardebepaling"} ten behoeve van</Text>
        <Rij k="Opdrachtgever" w={naam} />
        <Rij k="Adres" w={adresVan(a) || undefined} />
        <Rij k="Doel" w={erkend ? a.doel : a.doel?.replace("taxatiewaarde", "waarde")} />
        <Rij k="Toelichting" w={a.doel_toelichting} />

        <Text style={s.rubriek}>D. Diverse informatie</Text>
        <Rij k="Onderhoud" w={g("onderhoud")} />
        <Rij k="Documentatie" w={g("documentatie")} />
        <Rij k="Aankoopnota" w={a.aankoopnota?.startsWith("Ja") ? "Aanwezig volgens opgave" : a.aankoopnota} />
        <Rij k={erkend ? "Eerder taxatierapport" : "Eerder waarderapport"} w={a.eerder_rapport?.startsWith("Ja,") ? (a.eerder_rapport.includes("upload") ? "Ja, rapport aanwezig volgens opgave" : "Ja, rapport niet beschikbaar") : a.eerder_rapport} />
        <Rij k="Aantal sleutels" w={g("sleutels")} />
        <Rij k="Restauratie volgens opgave" w={g("restauratie")} />
        <Rij k="Schadeverleden volgens opgave" w={g("schade")} />
        <Rij k="Aantal eigenaren" w={w?.eigenaren ?? a.eigenaren} />
        <Rij k="Tellerstandoordeel RDW" w={w?.tellerstand} />
        <Rij k="Historie" w={w?.historie} />
        <Rij k="Bekende gebreken" w={g("gebreken")} />

        <Text style={s.rubriek}>E. Uiterlijke en technische staat</Text>
        <Text style={[s.alinea, { color: ZACHT, fontSize: 8.5 }]}>
          Beoordeeld aan de hand van de aangeleverde foto&apos;s en de opgave van de opdrachtgever, zonder fysieke opname of demontage. Cijfers tussen haakjes
          volgen de kwaliteitsklassen onder H.
        </Text>
        <Rij k="Carrosserie" w={w?.staat?.carrosserie ?? a.staat_lak} />
        <Rij k="Lakwerk" w={w?.staat?.lakwerk ?? a.staat_lak} />
        <Rij k="Interieur" w={w?.staat?.interieur ?? a.staat_interieur} />
        <Rij k="Motor en techniek" w={w?.staat?.techniek ?? a.staat_techniek} />
        <Rij k="Onderstel, velgen en banden" w={w?.staat?.onderstel ?? a.banden} />

        {(w?.bijzonderheden || a.opties) ? (
          <>
            <Text style={s.rubriek}>F. Bijzonderheden</Text>
            <Text style={s.alinea}>{w?.bijzonderheden ?? a.opties}</Text>
          </>
        ) : null}

        {w?.toelichting ? (
          <>
            <Text style={s.rubriek} minPresenceAhead={60}>G. Toelichting op de waardebepaling</Text>
            <Text style={s.alinea}>{w.toelichting}</Text>
          </>
        ) : null}

        {w?.klasse ? (
          <View wrap={false}>
            <Text style={s.rubriek}>H. Kwaliteitsnorm</Text>
            <Text style={s.alinea}>
              Volgens de gangbare kwaliteitsnormering voor klassieke voertuigen deelt de {erkend ? "taxateur" : "beoordelaar"} dit voertuig in in <Text style={s.vet}>klasse {w.klasse}</Text>.
            </Text>
            {KLASSEN.map(([k, uitleg]) => (
              <View key={k} style={[s.rij, k.startsWith(w.klasse!) ? { backgroundColor: "#fdf3c4" } : {}]}>
                <Text style={[s.sleutel, { width: "22%" }]}>{k}</Text>
                <Text style={[s.waarde, { width: "78%" }]}>{uitleg}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {eigenBeoordeling ? (
          <>
            <View wrap={false}>
              <Text style={s.rubriek}>{w?.klasse ? "I" : "H"}. Over de beoordelaar en het gebruik van dit rapport</Text>
              {ervaring.length ? (
                <>
                  <Text style={s.alinea}>{taxateur} heeft deze auto op afstand beoordeeld en de waarde bepaald, op basis van ruime ervaring met auto&apos;s, waaronder:</Text>
                  {ervaring.map((e) => (
                    <View key={e} style={{ flexDirection: "row", marginBottom: 2 }}>
                      <Text style={{ width: 12 }}>•</Text>
                      <Text style={{ flex: 1 }}>{e}</Text>
                    </View>
                  ))}
                </>
              ) : null}
              <Text style={[s.alinea, { marginTop: 6 }]}>
                De beoordelaar is geen beëdigd taxateur en staat niet ingeschreven in een taxateursregister, zoals VRT, TMV of RETM. Dit rapport is een onderbouwde
                waardebepaling en geen deskundigenrapport in de zin van artikel 7:960 van het Burgerlijk Wetboek.
              </Text>
            </View>
            <Text style={s.alinea} wrap={false}>
              <Text style={s.vet}>{fiscaal ? "Gebruik voor de Belastingdienst. " : "Gebruik voor uw verzekeraar of de Belastingdienst. "}</Text>
              {fiscaal ? "De wet schrijft voor het bepalen van de waarde in het economisch verkeer geen specifieke beroepsgroep voor. " : ""}
              {omschrijvingVan(taxateur) ? `Dit rapport is opgemaakt door ${omschrijvingVan(taxateur)}. ` : ""}
              Wilt u zekerheid en een waardebepaling door een erkende registertaxateur, vraag dan een{" "}
              <Link src="https://autowaarderapport.nl/taxatie/fysiek" style={{ color: "#1d4ed8", textDecoration: "underline" }}>
                taxatie op locatie
              </Link>{" "}
              aan.
            </Text>
          </>
        ) : null}

        {w ? (
          <View style={{ marginTop: 22 }} wrap={false}>
            <Text>{w.ondertekend ? "Aldus naar beste kennis en wetenschap opgemaakt en digitaal ondertekend." : "Concept, nog niet ondertekend."}</Text>
            <View style={[s.tweeKol, { marginTop: 14 }]}>
              <View style={s.kol}>
                <Text style={s.label}>{erkend ? "Taxateur" : "Beoordelaar"}</Text>
                <Text style={s.vet}>{taxateur}</Text>
              </View>
              <View style={s.kol}>
                <Text style={s.label}>Datum</Text>
                <Text>{datumLang(w.ondertekend?.op ?? d.beoordeeld_op)}</Text>
              </View>
            </View>
            {w.ondertekend ? (
              <Text style={{ marginTop: 10, fontSize: 8, color: ZACHT }}>
                Digitaal ondertekend door {w.ondertekend.door} op{" "}
                {new Intl.DateTimeFormat("nl-NL", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Amsterdam" }).format(new Date(w.ondertekend.op))}. Controlecode{" "}
                {w.ondertekend.code}. De echtheid kunt u laten bevestigen via info@autowaarderapport.nl.
              </Text>
            ) : null}
          </View>
        ) : null}
        <PaginaNummer />
      </Page>

      {/* Marktonderzoek en voorwaarden */}
      <Page size="A4" style={s.pagina}>
        <Kop nummer={nummer} />
        <Voet />
        {w?.vergelijkbaar?.length ? (
          <>
            <Text style={[s.rubriek, { marginTop: 0 }]}>Marktonderzoek</Text>
            <Text style={s.alinea}>De waarde is mede onderbouwd met de volgende vergelijkbare aanbiedingen en verkoopresultaten.</Text>
            <View style={s.tabelKop}>
              <Text style={{ width: "58%" }}>Omschrijving</Text>
              <Text style={{ width: "24%" }}>Bron</Text>
              <Text style={{ width: "18%", textAlign: "right" }}>Prijs</Text>
            </View>
            {w.vergelijkbaar.map((v, i) => (
              <View key={i} style={s.rij} wrap={false}>
                <View style={{ width: "58%", paddingRight: 6 }}>
                  <Text>
                    {i + 1}. {v.omschrijving}
                  </Text>
                  {v.bouwjaar || v.km ? (
                    <Text style={{ color: ZACHT, fontSize: 8 }}>
                      {[v.bouwjaar && `bouwjaar ${v.bouwjaar}`, v.km && tellerTekst(Number(v.km), v.kmEenheid)].filter(Boolean).join(", ")}
                    </Text>
                  ) : null}
                  {v.url ? <Text style={{ color: ZACHT, fontSize: 7 }}>{korteLink(v.url)}</Text> : null}
                </View>
                <Text style={{ width: "24%", color: ZACHT }}>{v.bron ?? ""}</Text>
                <Text style={{ width: "18%", textAlign: "right" }}>{v.prijs ? euro2(v.prijs).replace(",00", "") : ""}</Text>
              </View>
            ))}
          </>
        ) : null}

        <Text style={[s.rubriek, w?.vergelijkbaar?.length ? {} : { marginTop: 0 }]}>Nadere voorwaarden van deze rapportage</Text>
        {[
          "Op deze rapportage zijn de algemene voorwaarden van AutoWaardeRapport van toepassing, te vinden op autowaarderapport.nl/voorwaarden.",
          "De beoordeling vond op afstand plaats, aan de hand van de door de opdrachtgever aangeleverde gegevens en foto's. " + (erkend ? "De taxateur" : "De beoordelaar") + " heeft het voertuig niet fysiek opgenomen. De opdrachtgever staat in voor de juistheid en volledigheid van de aangeleverde gegevens.",
          ...(uitgebreid ? [`Bij ${LOCATIE_NODIG} is een fysieke inspectie op locatie nodig.`] : []),
          "Deze rapportage is geen technische keuring en kan nooit als zodanig worden uitgelegd.",
          "De vastgestelde waarde geldt op de datum van beoordeling. Zij houdt geen garantie in dat deze waarde bij verkoop of inruil wordt gerealiseerd.",
          "Of een verzekeraar of de Belastingdienst deze rapportage accepteert, bepalen zij zelf. De geldigheidsduur voor verzekeringsdoeleinden volgt uit de polisvoorwaarden; wij adviseren een " + (erkend ? "hertaxatie" : "nieuwe waardebepaling") + " na uiterlijk 3 jaar.",
          "De rapportage is uitsluitend bestemd voor de opdrachtgever en voor het hierboven genoemde doel, en is niet overdraagbaar.",
        ].map((t, i) => (
          <View key={i} style={{ flexDirection: "row", marginBottom: 4 }} wrap={false}>
            <Text style={{ width: 14 }}>{i + 1}.</Text>
            <Text style={{ flex: 1 }}>{t}</Text>
          </View>
        ))}
        <PaginaNummer />
      </Page>

      {/* Bijlage: schermafbeeldingen van de vergelijkbare advertenties */}
      {w?.vergelijkbaar?.some((v) => v.fotoId && advertentie.has(v.fotoId)) ? (
        <Page size="A4" style={s.pagina}>
          <Kop nummer={nummer} />
          <Voet />
          <Text style={[s.rubriek, { marginTop: 0 }]}>Bijlage: vergelijkbare advertenties</Text>
          {w.vergelijkbaar.map((v, i) => {
            const b = v.fotoId ? advertentie.get(v.fotoId) : undefined;
            if (!b) return null;
            return (
              <View key={i} wrap={false} style={{ marginBottom: 14 }}>
                <Text style={s.vet}>
                  {i + 1}. {v.omschrijving}
                  {v.prijs ? `, ${euro2(v.prijs).replace(",00", "")}` : ""}
                </Text>
                <Text style={{ color: ZACHT, fontSize: 8, marginBottom: 4 }}>
                  {[v.bron, v.url && korteLink(v.url)].filter(Boolean).join(" · ")}
                </Text>
                <Image src={{ data: b.data, format: b.foto.pad.endsWith(".png") ? "png" : "jpg" }} style={{ width: "100%", maxHeight: 300, objectFit: "contain", objectPosition: "left" }} />
              </View>
            );
          })}
          <PaginaNummer />
        </Page>
      ) : null}

      {/* Foto's */}
      {beelden.length > 0 && (
        <Page size="A4" style={s.pagina}>
          <Kop nummer={nummer} />
        <Voet />
          <Text style={[s.rubriek, { marginTop: 0 }]}>Foto&apos;s aangeleverd door de opdrachtgever</Text>
          <View style={s.fotoRaster}>
            {beelden.map((b) => (
              <View key={b.foto.id} style={s.foto} wrap={false}>
                <Image src={{ data: b.data, format: b.foto.pad.endsWith(".png") ? "png" : "jpg" }} style={s.fotoBeeld} />
                <Text style={s.fotoLabel}>{FOTOS.find((f) => f.id === b.foto.soort)?.label ?? b.foto.soort}</Text>
              </View>
            ))}
          </View>
            <PaginaNummer />
      </Page>
      )}
    </Document>
  );
}

/** Volgorde van de foto's in het rapport: zoals in de vragenlijst. */
const volgorde = (soort: string) => {
  const i = FOTOS.findIndex((f) => f.id === soort);
  return i === -1 ? 99 : i;
};

export async function maakRapportPdf(d: Dossier, fotos: DossierFoto[], voorbeeld = false): Promise<Buffer> {
  const beelden: Beeld[] = [];
  for (const foto of [...fotos].sort((x, y) => volgorde(x.soort) - volgorde(y.soort))) {
    if (foto.pad.endsWith(".webp")) continue; // niet ondersteund in pdf
    if (NIET_IN_RAPPORT.includes(foto.soort)) continue; // nota en eerder rapport: wel voor de beoordeling, niet als afbeelding
    const data = await leesFotoBestand(foto.pad);
    if (data) beelden.push({ foto, data });
  }
  const teller = d.voertuig.kenteken && d.voertuig.bron === "rdw" ? await haalTellerstand(d.voertuig.kenteken) : null;
  return renderToBuffer(<RapportDocument d={d} beelden={beelden} voorbeeld={voorbeeld} teller={teller} />);
}

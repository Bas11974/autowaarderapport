import "server-only";
import { Document, Image, Link, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { haalTellerstand } from "@/lib/rdw";
import { aantalInRegister } from "@/lib/rdw-import";
import { haalRdwVolledig, type RdwVolledig, type Regel } from "@/lib/rdw-volledig";
import { maakBestelLinkVoorPdf, type RapportLink } from "@/lib/rapportlinks";
import { GRATIS_NAAM } from "@/lib/gratis-rapport";
import { modelPagina } from "@/lib/modelpagina";
import { LOGO_PDF, LOGO_VERHOUDING } from "@/lib/logo-pdf";
import { EX_BTW, OP_LOCATIE_VANAF_EX, prijsTekst } from "@/lib/tarieven";
import type { Tellerstand } from "@/lib/vehicle";
import { bijUitgebreid, UITGEBREID_TE_KOOP } from "@/lib/aanbod";

// Zelfde huisstijl als de mail: inkt, mist, lijn en kentekengeel.
const INK = "#15202b";
const ZACHT = "#46535e";
const LIJN = "#c8d1d8";
const MIST = "#eef2f4";
const PLAAT = "#f2c200";

export const PRIJS_TOELICHTING =
  "De prijsindicatie is afgeleid van de marktwaarde volgens specialisten in de branche. Deze wordt berekend uit het actuele aanbod van Nederlandse autobedrijven en de verkopen van de laatste 60 dagen, gecorrigeerd voor bouwjaar en kilometerstand.";

const s = StyleSheet.create({
  pagina: { paddingTop: 0, paddingBottom: 60, fontFamily: "Helvetica", fontSize: 9.5, color: INK, lineHeight: 1.4 },
  balk: { borderBottomWidth: 3, borderBottomColor: PLAAT, paddingVertical: 12, paddingHorizontal: 40, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  merk: { fontFamily: "Helvetica-Bold", fontSize: 14 },
  balkRechts: { fontSize: 8.5 },
  inhoud: { paddingHorizontal: 40 },
  titel: { fontFamily: "Helvetica-Bold", fontSize: 22, lineHeight: 1.2 },
  ondertitel: { fontSize: 10, color: ZACHT, marginTop: 4, marginBottom: 14 },
  plaat: { alignSelf: "flex-start", backgroundColor: PLAAT, borderWidth: 1.5, borderColor: INK, borderRadius: 3, paddingVertical: 3, paddingHorizontal: 10, fontFamily: "Helvetica-Bold", fontSize: 14, letterSpacing: 1, marginBottom: 14 },
  waardeBlok: { borderWidth: 1.5, borderColor: INK, borderRadius: 4, padding: 14, marginBottom: 8 },
  label: { fontSize: 8, color: ZACHT, textTransform: "uppercase", letterSpacing: 0.6 },
  waardeGroot: { fontFamily: "Helvetica-Bold", fontSize: 20, lineHeight: 1.3, marginTop: 4, marginBottom: 8 },
  rubriek: { fontFamily: "Helvetica-Bold", fontSize: 11, backgroundColor: MIST, paddingVertical: 5, paddingHorizontal: 8, marginTop: 16, marginBottom: 6 },
  subkop: { fontFamily: "Helvetica-Bold", fontSize: 9.5, marginTop: 6, marginBottom: 2 },
  rij: { flexDirection: "row", paddingVertical: 2.5, borderBottomWidth: 0.5, borderBottomColor: MIST },
  sleutel: { width: "40%", color: ZACHT },
  waarde: { width: "60%" },
  alinea: { marginBottom: 5 },
  klein: { fontSize: 8.5, color: ZACHT },
  apk: { paddingVertical: 4, borderBottomWidth: 0.5, borderBottomColor: MIST },
  vet: { fontFamily: "Helvetica-Bold" },
  qrBlok: { flexDirection: "row", gap: 14, alignItems: "center", borderWidth: 1.5, borderColor: INK, borderLeftWidth: 6, borderLeftColor: PLAAT, borderRadius: 4, padding: 12, marginTop: 4, marginBottom: 4 },
  qrTekst: { flex: 1 },
  qrKop: { fontFamily: "Helvetica-Bold", fontSize: 11.5, marginBottom: 4 },
  qr: { width: 92, height: 92 },
  link: { color: INK, fontFamily: "Helvetica-Bold", textDecoration: "underline" },
  voet: { position: "absolute", bottom: 24, left: 40, right: 40, fontSize: 7.5, color: ZACHT, borderTopWidth: 0.5, borderTopColor: LIJN, paddingTop: 6, flexDirection: "row", justifyContent: "space-between" },
});

const euro = (n: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
const vandaag = () => new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });

function Tabel({ rijen }: { rijen: Regel[] }) {
  return (
    <View>
      {rijen.map(([k, w]) => (
        <View key={k} style={s.rij} wrap={false}>
          <Text style={s.sleutel}>{k}</Text>
          <Text style={s.waarde}>{w}</Text>
        </View>
      ))}
    </View>
  );
}

const Leeg = ({ tekst }: { tekst: string }) => <Text style={[s.alinea, s.klein]}>{tekst}</Text>;

type Gegevens = { link: RapportLink; rdw: RdwVolledig | null; teller: Tellerstand | null; inRegister: number | null; bestel: { url: string; qr: string } | null };

function GratisDocument({ link, rdw, teller, inRegister, bestel }: Gegevens) {
  const v = link.voertuig;
  const niet = (onderdeel: string) => rdw?.fouten.includes(onderdeel);
  return (
    <Document title={`${GRATIS_NAAM} ${v.merk} ${v.model}`} author="AutoWaardeRapport" language="nl">
      <Page size="A4" style={s.pagina}>
        <View style={s.balk} fixed>
          <Image src={LOGO_PDF} style={{ width: 150, height: 150 / LOGO_VERHOUDING }} />
          <Text style={s.balkRechts}>autowaarderapport.nl</Text>
        </View>
        <View style={s.inhoud}>
          <Text style={s.titel}>{`${GRATIS_NAAM} ${v.merk} ${v.model}`}</Text>
          <Text style={s.ondertitel}>Opgemaakt op {vandaag()} met gegevens uit RDW Open Data</Text>
          {rdw?.kentekenWeergave || link.kenteken ? <Text style={s.plaat}>{rdw?.kentekenWeergave ?? link.kenteken}</Text> : null}

          <View style={s.waardeBlok} wrap={false}>
            <Text style={s.label}>Prijsindicatie</Text>
            <Text style={s.waardeGroot}>
              {link.indicatie
                ? link.indicatie.laag === link.indicatie.hoog
                  ? `ongeveer ${euro(link.indicatie.laag)}`
                  : `${euro(link.indicatie.laag)} tot ${euro(link.indicatie.hoog)}`
                : "Geen indicatie beschikbaar"}
            </Text>
            <Text style={s.alinea}>
              {link.indicatie
                ? PRIJS_TOELICHTING
                : "Voor uw auto is te weinig marktinformatie beschikbaar voor een betrouwbare indicatie. In het online waarderapport zoeken we breder en wegen we de staat en het onderhoud van uw auto mee."}
            </Text>
            {link.kilometerstand ? (
              <Text style={s.klein}>Uitgegaan van een kilometerstand van {link.kilometerstand.toLocaleString("nl-NL")} km, zoals door u opgegeven.</Text>
            ) : null}
          </View>
          <View style={s.qrBlok} wrap={false}>
            <View style={s.qrTekst}>
              <Text style={s.qrKop}>Niet geschikt voor de Belastingdienst of uw verzekeraar</Text>
              <Text style={s.alinea}>
                Dit rapport is geen taxatie. Voor de Belastingdienst (bijvoorbeeld de bijtelling van een youngtimer) of uw verzekeraar heeft u {bijUitgebreid(`het uitgebreide waarderapport nodig: beoordeeld en ondertekend door een beëdigd taxateur, ${prijsTekst(EX_BTW.online, { vanaf: true })}.`, `een taxatie op locatie nodig: een beëdigd taxateur komt bij u langs en ondertekent het rapport, ${prijsTekst(OP_LOCATIE_VANAF_EX, { vanaf: true })}.`)}
              </Text>
              {bestel && UITGEBREID_TE_KOOP ? (
                <Text>
                  Scan de QR-code: uw kenteken en kilometerstand staan dan al ingevuld. Of ga naar{" "}
                  <Link src="https://autowaarderapport.nl/uitgebreid-waarderapport" style={s.link}>autowaarderapport.nl/uitgebreid-waarderapport</Link>.
                </Text>
              ) : (
                <Text>
                  Ga naar <Link src={`https://autowaarderapport.nl/${bijUitgebreid("uitgebreid-waarderapport", "taxatie/fysiek")}`} style={s.link}>autowaarderapport.nl/{bijUitgebreid("uitgebreid-waarderapport", "taxatie/fysiek")}</Link>.
                </Text>
              )}
            </View>
            {bestel && UITGEBREID_TE_KOOP ? (
              <Link src={bestel.url}>
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <Image src={bestel.qr} style={s.qr} />
              </Link>
            ) : null}
          </View>

          <Text style={s.rubriek}>Basisgegevens</Text>
          {rdw?.basis.length ? <Tabel rijen={rdw.basis} /> : <Leeg tekst="De basisgegevens waren op dit moment niet beschikbaar bij de RDW." />}

          <Text style={s.rubriek}>Brandstof en emissie</Text>
          {rdw?.brandstof.length ? (
            rdw.brandstof.map((b, i) => (
              <View key={i}>
                {rdw.brandstof.length > 1 ? <Text style={s.subkop}>Brandstof {i + 1}</Text> : null}
                <Tabel rijen={b} />
              </View>
            ))
          ) : (
            <Leeg tekst={niet("brandstof en emissie") ? "Niet beschikbaar bij de RDW op dit moment." : "Geen gegevens geregistreerd."} />
          )}

          <Text style={s.rubriek}>Assen</Text>
          {rdw?.assen.length ? (
            rdw.assen.map((a, i) => (
              <View key={i}>
                <Tabel rijen={a} />
              </View>
            ))
          ) : (
            <Leeg tekst={niet("assen") ? "Niet beschikbaar bij de RDW op dit moment." : "Geen gegevens geregistreerd."} />
          )}

          <Text style={s.rubriek}>Carrosserie</Text>
          {rdw?.carrosserie.length ? <Tabel rijen={rdw.carrosserie} /> : <Leeg tekst={niet("carrosserie") ? "Niet beschikbaar bij de RDW op dit moment." : "Geen gegevens geregistreerd."} />}

          <Text style={s.rubriek}>Tellerstandoordeel</Text>
          {teller ? (
            <View>
              <Tabel rijen={[["Oordeel RDW", teller.oordeel], ...(teller.jaar ? ([["Laatste registratie", String(teller.jaar)]] as Regel[]) : [])]} />
              {teller.toelichting ? <Text style={[s.alinea, { marginTop: 4 }]}>{teller.toelichting}</Text> : null}
            </View>
          ) : (
            <Leeg tekst="Geen tellerstandoordeel beschikbaar." />
          )}

          <Text style={s.rubriek}>APK-historie</Text>
          {rdw?.apk?.length ? (
            rdw.apk.map((m, i) => (
              <View key={i} style={s.apk} wrap={false}>
                <Text>
                  <Text style={s.vet}>{m.datum}</Text>
                  {m.soort ? `  ${m.soort}` : ""}
                  {m.vervaldatum ? `  (geldig tot ${m.vervaldatum})` : ""}
                </Text>
                {m.gebreken.length ? (
                  m.gebreken.map((g, j) => (
                    <Text key={j} style={s.klein}>
                      {`•  ${g}`}
                    </Text>
                  ))
                ) : (
                  <Text style={s.klein}>Geen gebreken geregistreerd.</Text>
                )}
              </View>
            ))
          ) : (
            <Leeg tekst={rdw?.apk === null ? "De APK-historie was op dit moment niet beschikbaar bij de RDW." : "Geen keuringen geregistreerd in RDW Open Data."} />
          )}

          <Text style={s.rubriek}>Terugroepacties</Text>
          {rdw?.terugroep?.length ? (
            rdw.terugroep.map((t, i) => (
              <View key={i} style={s.apk} wrap={false}>
                <Text>
                  <Text style={s.vet}>{t.referentie}</Text>
                  {`  ${t.status}`}
                  {t.publicatie ? `  (gepubliceerd ${t.publicatie})` : ""}
                </Text>
                {t.defect ? <Text style={s.klein}>Defect: {t.defect}</Text> : null}
                {t.herstel ? <Text style={s.klein}>Herstel: {t.herstel}</Text> : null}
              </View>
            ))
          ) : (
            <Leeg tekst={rdw?.terugroep === null ? "De terugroepacties waren op dit moment niet beschikbaar bij de RDW." : "Er zijn geen terugroepacties bekend voor dit kenteken."} />
          )}

          <Text style={s.rubriek}>Nog op kenteken in Nederland</Text>
          {inRegister && v.bouwjaar ? (
            <Tabel rijen={[[`${v.merk} ${v.model}, bouwjaar ${v.bouwjaar - 5} tot ${v.bouwjaar + 5}`, inRegister.toLocaleString("nl-NL")]]} />
          ) : (
            <Leeg tekst="Voor dit model is geen telling beschikbaar." />
          )}

          {(() => {
            const mp = modelPagina(v.merk, v.model, v.bouwjaar, v.brandstof);
            if (!mp) return null;
            const url = `https://autowaarderapport.nl${mp.href}`;
            return (
              <View wrap={false}>
                <Text style={s.rubriek}>Meer weten over dit model?</Text>
                <Text style={s.alinea}>
                  {`Over de ${mp.naam} schreven we een uitgebreide pagina met de geschiedenis, de uitvoeringen en wat hij nu waard is. `}
                  <Link src={url} style={s.link}>
                    Kijk hier
                  </Link>
                  .
                </Text>
              </View>
            );
          })()}

          <Text style={[s.alinea, s.klein, { marginTop: 18 }]}>
            Bron voertuiggegevens: RDW Open Data, opgevraagd op {vandaag()}. AutoWaardeRapport is niet verantwoordelijk voor fouten in de gegevens van de RDW.
          </Text>
        </View>
        <View style={s.voet} fixed>
          <Text>AutoWaardeRapport, een dienst van Oude Luttikhuys BV, Enschede. KvK 08122060.</Text>
          <Text render={({ pageNumber, totalPages }) => `Pagina ${pageNumber} van ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}

export async function maakGratisPdf(link: RapportLink, basis = "https://autowaarderapport.nl"): Promise<Buffer> {
  const bestelToken = await maakBestelLinkVoorPdf(link).catch(() => null);
  const bestelUrl = bestelToken ? `${basis}/bestellen/${bestelToken}` : null;
  const bestel = bestelUrl
    ? { url: bestelUrl, qr: await QRCode.toDataURL(bestelUrl, { errorCorrectionLevel: "M", margin: 1, width: 360, color: { dark: INK, light: "#ffffff" } }) }
    : null;
  const isRdw = !!link.kenteken && link.voertuig.bron === "rdw";
  const [rdw, teller, inRegister] = await Promise.all([
    isRdw ? haalRdwVolledig(link.kenteken!).catch(() => null) : Promise.resolve(null),
    isRdw ? haalTellerstand(link.kenteken!) : Promise.resolve(null),
    aantalInRegister(link.voertuig.merk, link.voertuig.model, link.voertuig.bouwjaar).catch(() => null),
  ]);
  return renderToBuffer(<GratisDocument link={link} rdw={rdw} teller={teller} inRegister={inRegister} bestel={bestel} />);
}

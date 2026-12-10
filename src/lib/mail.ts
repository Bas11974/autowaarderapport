import "server-only";
import type { Tellerstand } from "@/lib/vehicle";
import { GRATIS_NAAM, GRATIS_NAAM_KLEIN, WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";
import type { Indicatie } from "@/lib/waardemodel";
import { Resend } from "resend";

const AFZENDER = "AutoWaardeRapport <rapport@autowaarderapport.nl>";
const ANTWOORD = "info@autowaarderapport.nl";

export type MailResultaat = { verstuurd: boolean; reden?: string };

export async function stuurMail(
  aan: string,
  onderwerp: string,
  html: string,
  tekst: string,
  headers?: Record<string, string>,
): Promise<MailResultaat> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Lokaal testen zonder mailsleutel: toon de mail in het serverlog.
    console.info(`[mail] (niet verstuurd, geen sleutel) aan ${aan}: ${onderwerp}\n${tekst}`);
    return { verstuurd: false, reden: "geen RESEND_API_KEY" };
  }
  const resend = new Resend(key);
  const { error } = await resend.emails.send({ from: AFZENDER, to: aan, replyTo: ANTWOORD, subject: onderwerp, html, text: tekst, headers });
  if (error) {
    console.error("[mail] versturen mislukt", error.message);
    return { verstuurd: false, reden: error.message };
  }
  return { verstuurd: true };
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function layout(titel: string, inhoud: string, voet = "") {
  return `<!doctype html><html lang="nl"><body style="margin:0;background:#eef2f4;font-family:Arial,sans-serif;color:#15202b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #c8d1d8;border-radius:8px">
<tr><td style="background:#f2c200;padding:14px 24px;font-weight:bold;font-size:18px;border-radius:8px 8px 0 0">AutoWaardeRapport</td></tr>
<tr><td style="padding:24px;font-size:16px;line-height:1.55">
<h1 style="font-size:22px;margin:0 0 12px">${esc(titel)}</h1>${inhoud}
</td></tr>
<tr><td style="padding:16px 24px;font-size:12px;color:#46535e;border-top:1px solid #eef2f4">AutoWaardeRapport is een dienst van Oude Luttikhuys BV, Blekerstraat 174, 7513 DZ Enschede. KvK 08122060. Heeft u vragen? Beantwoord deze e-mail.${voet}</td></tr>
</table></td></tr></table></body></html>`;
}

const mailKnop = (href: string, label: string, primair = false) =>
  `<p style="margin:12px 0"><a href="${esc(href)}" style="display:inline-block;background:${primair ? "#f2c200" : "#15202b"};color:${primair ? "#15202b" : "#fff"};${primair ? "border:2px solid #15202b;" : ""}padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold">${esc(label)}</a></p>`;

export type VoertuigKort = { kenteken: string; merk: string; model: string; bouwjaar?: number; catalogusprijs?: number };

const euro = (n: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

/**
 * Het gratis rapport. Zolang het waardemodel uit staat (NEXT_PUBLIC_WAARDEMODEL_ACTIEF), staat er geen waarde in.
 * Staat het aan, dan tonen we de indicatie, of de melding dat er te weinig vergelijkbare auto's te koop staan.
 */
export function mailDagwaarde(
  v: VoertuigKort,
  km: number,
  inRegister?: number | null,
  indicatie?: Indicatie | null,
  teller?: Tellerstand | null,
  links?: { pdf: string; bestellen: string } | null,
) {
  const titel = `${GRATIS_NAAM} ${v.merk} ${v.model}`;
  const rijen = [
    ["Kenteken", v.kenteken],
    ["Merk en model", `${v.merk} ${v.model}`],
    ["Bouwjaar", v.bouwjaar ? String(v.bouwjaar) : "onbekend"],
    ["Nieuwprijs (RDW)", v.catalogusprijs ? euro(v.catalogusprijs) : "niet bekend bij de RDW"],
    ["Kilometerstand", `${km.toLocaleString("nl-NL")} km`],
    ...(teller ? [["Tellerstandoordeel RDW", `${teller.oordeel}${teller.jaar ? ` (laatste registratie ${teller.jaar})` : ""}`]] : []),
    ...(WAARDEMODEL_ACTIEF && indicatie
      ? [
          ["Prijsindicatie", indicatie.laag === indicatie.hoog ? `ongeveer ${euro(indicatie.laag)}` : `${euro(indicatie.laag)} tot ${euro(indicatie.hoog)}`],
        ]
      : []),
    ...(inRegister && v.bouwjaar
      ? [[`Nog op kenteken in Nederland (bouwjaar ${v.bouwjaar - 5} tot ${v.bouwjaar + 5})`, inRegister.toLocaleString("nl-NL")]]
      : []),
  ];
  const tabel = `<table role="presentation" cellpadding="6" style="border-collapse:collapse;width:100%;margin:12px 0">${rijen
    .map(([k, w]) => `<tr><td style="color:#46535e;border-bottom:1px solid #eef2f4">${esc(k)}</td><td style="text-align:right;font-weight:bold;border-bottom:1px solid #eef2f4">${esc(w)}</td></tr>`)
    .join("")}</table>`;
  const datum = (d: string) => new Date(d).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
  const online = "https://autowaarderapport.nl/waarderapport";
  const waardeTekst = !WAARDEMODEL_ACTIEF
    ? `Wilt u weten wat uw auto waard is? Kies dan het <a href="${online}" style="color:#0a3a8f">online waarderapport</a>: daarin vergelijken we uw auto met auto's die nu te koop staan.`
    : indicatie?.api
      ? "De prijsindicatie is afgeleid van de marktwaarde volgens specialisten in de branche. Deze wordt berekend uit het actuele aanbod van Nederlandse autobedrijven en de verkopen van de laatste 60 dagen, gecorrigeerd voor bouwjaar en kilometerstand."
      : indicatie
      ? `De prijsindicatie is gebaseerd op ${indicatie.aantal} vergelijkbare auto's die op ${datum(indicatie.datum)} te koop stonden: hetzelfde merk en model, bouwjaar binnen een jaar, dezelfde brandstof en een vergelijkbare kilometerstand. Vraagprijzen liggen meestal hoger dan wat een auto opbrengt; daarvoor hebben we ${String(indicatie.kortingPct).replace(".", ",")}% van de vraagprijzen afgetrokken. Staat en onderhoud van uw auto zijn niet meegewogen.`
      : `Voor uw auto staan te weinig vergelijkbare auto's te koop voor een betrouwbare indicatie. In het <a href="${online}" style="color:#0a3a8f">online waarderapport</a> zoeken we breder en wegen we de staat en het onderhoud van uw auto mee.`;
  const html = layout(
    titel,
    `<p>Hartelijk dank voor uw aanvraag. Hieronder vindt u de gegevens van uw auto zoals de RDW die kent.</p>${tabel}
<p>${waardeTekst}</p>
<p>Dit rapport is geen taxatie. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst? Kies dan het uitgebreide waarderapport, beoordeeld en ondertekend door een beëdigd taxateur.</p>
${links ? mailKnop(links.pdf, "Download hier het uitgebreide gratis rapport") : ""}
${mailKnop(links?.bestellen ?? "https://autowaarderapport.nl/uitgebreid-waarderapport", "Uitgebreid waarderapport opvragen", true)}
${links ? `<p style="font-size:14px;color:#46535e">Deze links zijn persoonlijk en 30 dagen geldig. Stuur deze e-mail niet door.</p>` : ""}`,
  );
  const tekst = `${titel}\n\n${rijen.map(([k, w]) => `${k}: ${w}`).join("\n")}\n\n${waardeTekst.replace(/<[^>]+>/g, "")}${WAARDEMODEL_ACTIEF && indicatie ? "" : ` (${online})`}\n\nDit rapport is geen taxatie. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst? Kies dan het uitgebreide waarderapport, beoordeeld en ondertekend door een beëdigd taxateur.${links ? `\n\nDownload hier het uitgebreide gratis rapport: ${links.pdf}\nUitgebreid waarderapport opvragen: ${links.bestellen}\n\nDeze links zijn persoonlijk en 30 dagen geldig.` : ""}`;
  return { onderwerp: titel, html, tekst };
}

export function mailBevestiging(product: string, v: VoertuigKort, dossierUrl?: string) {
  const naam = product === "uitgebreid" ? "uitgebreid waarderapport" : product === "basis" ? "online waarderapport" : product;
  const titel = "Wij hebben uw aanvraag ontvangen";
  const auto = `${esc(v.merk)} ${esc(v.model)}${v.kenteken ? ` (${esc(v.kenteken)})` : ""}`;
  const html = dossierUrl
    ? layout(
        titel,
        `<p>Hartelijk dank voor uw aanvraag voor een ${naam} van uw ${auto}.</p>
<p><strong>Volgende stap:</strong> wilt u de vragenlijst invullen en foto's van uw auto uploaden? Op basis daarvan bepaalt de taxateur de waarde. U kunt tussendoor stoppen; uw antwoorden worden bewaard.</p>
<p><a href="${dossierUrl}" style="display:inline-block;background:#15202b;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none">Naar de vragenlijst</a></p>
<p style="font-size:14px;color:#46535e">Deze link is persoonlijk. Bewaar deze e-mail, dan kunt u later verdergaan.</p>`,
      )
    : layout(titel, `<p>Hartelijk dank voor uw aanvraag voor een ${naam} van uw ${auto}. Wij informeren u per e-mail over de volgende stap.</p>`);
  const tekst = dossierUrl
    ? `${titel}. Wilt u de vragenlijst invullen en foto's uploaden: ${dossierUrl}`
    : `${titel}. Aanvraag: ${naam}, ${v.merk} ${v.model}.`;
  return { onderwerp: titel, html, tekst };
}

const knopHtml = (href: string, label: string) =>
  `<p><a href="${href}" style="display:inline-block;background:#15202b;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none">${esc(label)}</a></p>`;

export function mailDossierIngediend(auto: string, url: string, aanhef = "Geachte heer, mevrouw,") {
  const onderwerp = "Uw gegevens zijn ingediend";
  const html = layout(
    onderwerp,
    `<p>${esc(aanhef)}</p><p>Hartelijk dank. De taxateur gaat aan de slag met uw ${esc(auto)}. U hoort binnen de afgesproken levertijd van ons. Heeft de taxateur nog vragen, dan ontvangt u een e-mail of wordt u gebeld.</p>${knopHtml(url, "Bekijk de status")}<p>Met vriendelijke groet,<br>AutoWaardeRapport</p>`,
  );
  return { onderwerp, html, tekst: `${aanhef}\n\n${onderwerp}. Status: ${url}` };
}

export function mailDossierIntern(product: string, auto: string, email: string, url: string) {
  const onderwerp = `Nieuw dossier ter beoordeling: ${auto}`;
  const html = layout("Nieuw dossier", `<p>${esc(product)} voor ${esc(auto)}, aangevraagd door ${esc(email)}.</p>${knopHtml(url, "Open het dossier")}`);
  return { onderwerp, html, tekst: `${onderwerp}. ${url}` };
}

export function mailAanvulling(auto: string, bericht: string, url: string, aanhef = "Geachte heer, mevrouw,") {
  const onderwerp = `De taxateur heeft een vraag over uw ${auto}`;
  const html = layout(
    "De taxateur heeft een vraag",
    `<p>${esc(aanhef)}</p><p>Bij de beoordeling van uw ${esc(auto)} heeft de taxateur de volgende vraag:</p><p style="border-left:3px solid #f2c200;padding-left:12px">${esc(bericht).replace(/\n/g, "<br>")}</p><p>Wilt u uw gegevens via de knop aanvullen en opnieuw indienen?</p>${knopHtml(url, "Gegevens aanvullen")}<p>Met vriendelijke groet,<br>AutoWaardeRapport</p>`,
  );
  return { onderwerp, html, tekst: `${aanhef}\n\nDe taxateur vraagt: ${bericht}\nAanvullen: ${url}` };
}

export function mailWaarde(o: { aanhef?: string; soortWaarde?: string; auto: string; product: string; economisch: number; verkoopadvies?: number; handel?: number; inruil?: number; toelichting?: string; taxateur?: string; url: string }) {
  const onderwerp = `Het rapport van uw ${o.auto}`;
  const rijen: [string, string][] = [[o.soortWaarde ?? "Waarde in het economisch verkeer", euro(o.economisch)]];
  if (o.verkoopadvies) rijen.push(["Verkoopadviesprijs", euro(o.verkoopadvies)]);
  if (o.handel) rijen.push(["Handelswaarde", euro(o.handel)]);
  if (o.inruil) rijen.push(["Inruilwaarde", euro(o.inruil)]);
  const tabel = `<table role="presentation" cellpadding="8" style="border-collapse:collapse;width:100%;margin:12px 0">${rijen
    .map(([k, w], i) => `<tr><td style="border-bottom:1px solid #eef2f4">${k}</td><td style="border-bottom:1px solid #eef2f4;text-align:right;font-weight:bold;${i === 0 ? "font-size:20px" : ""}">${w}</td></tr>`)
    .join("")}</table>`;
  const html = layout(
    onderwerp,
    `<p>${esc(o.aanhef ?? "Geachte heer, mevrouw,")}</p><p>De taxateur${o.taxateur ? `, ${esc(o.taxateur)},` : ""} heeft uw ${esc(o.product)} beoordeeld. De uitkomst vindt u hieronder.</p>${tabel}${o.toelichting ? `<p>${esc(o.toelichting).replace(/\n/g, "<br>")}</p>` : ""}
<p>Het volledige rapport met de onderbouwing en foto\'s kunt u online bekijken en als pdf downloaden.</p>${knopHtml(o.url, "Bekijk uw rapport")}<p>Met vriendelijke groet,<br>AutoWaardeRapport</p>`,
  );
  return { onderwerp, html, tekst: `${onderwerp}\n${rijen.map(([k, w]) => `${k}: ${w}`).join("\n")}\nRapport: ${o.url}` };
}

export type NieuwsItem = { titel: string; excerpt: string; url: string; datum: string };

/** Nieuwsbrief, automatisch gevuld met de berichten van de afgelopen periode. */
export function mailNieuwsbrief(periode: "week" | "maand", items: NieuwsItem[], afmeldLink: string) {
  const onderwerp = periode === "week" ? `Autonieuws van deze week: ${items[0].titel}` : `Autonieuws van de afgelopen maand: ${items[0].titel}`;
  const titel = periode === "week" ? "Het nieuws van deze week" : "Het nieuws van de afgelopen maand";
  const lijst = items
    .map(
      (i) => `<tr><td style="padding:14px 0;border-bottom:1px solid #eef2f4">
<p style="margin:0;font-size:13px;color:#46535e">${esc(i.datum)}</p>
<p style="margin:4px 0 6px;font-size:18px;font-weight:bold"><a href="${i.url}" style="color:#15202b;text-decoration:none">${esc(i.titel)}</a></p>
<p style="margin:0">${esc(i.excerpt)}</p>
<p style="margin:8px 0 0"><a href="${i.url}" style="color:#0a3a8f">Lees het hele bericht</a></p></td></tr>`,
    )
    .join("");
  const html = layout(
    titel,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${lijst}</table>
<p style="margin-top:18px">${WAARDEMODEL_ACTIEF ? `Wilt u weten wat uw auto nu waard is? <a href="https://autowaarderapport.nl/" style="color:#0a3a8f">Vraag een ${GRATIS_NAAM_KLEIN} aan</a>.` : `Wilt u weten wat uw auto waard is? <a href="https://autowaarderapport.nl/" style="color:#0a3a8f">Vul uw kenteken in</a> en kies het rapport dat bij u past.`}</p>`,
    ` <br><a href="${afmeldLink}" style="color:#46535e">Afmelden voor de nieuwsbrief</a>`,
  );
  const tekst = `${titel}\n\n${items.map((i) => `${i.datum}\n${i.titel}\n${i.excerpt}\n${i.url}`).join("\n\n")}\n\nAfmelden: ${afmeldLink}`;
  return { onderwerp, html, tekst };
}

const knop = (href: string, label: string) =>
  `<p><a href="${href}" style="display:inline-block;background:#15202b;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none">${esc(label)}</a></p>`;

export function mailInloglink(doel: "portaal" | "garage" | "beheer", url: string) {
  const plek = doel === "portaal" ? "het portaal voor professionals" : doel === "beheer" ? "het beheer van AutoWaardeRapport" : "Mijn Garage";
  const onderwerp = `Uw inloglink voor ${doel === "portaal" ? "het portaal" : doel === "beheer" ? "het beheer" : "Mijn Garage"}`;
  const html = layout(
    onderwerp,
    `<p>Met de knop hieronder logt u in bij ${plek}. De link werkt één keer en is 30 minuten geldig.</p>${knop(url, "Inloggen")}
<p style="font-size:14px;color:#46535e">Heeft u niet om deze link gevraagd? Dan kunt u deze e-mail negeren.</p>`,
  );
  return { onderwerp, html, tekst: `Inloggen bij ${plek}: ${url}\nDe link werkt één keer en is 30 minuten geldig.` };
}

export const DIENST_NAAM = { fysiek: "taxatie op locatie", uitgebreid: "uitgebreid waarderapport", basis: "online waarderapport" } as const;

export function mailUitnodiging(o: { klantNaam: string; kantoor: string; naam: string; dienst: keyof typeof DIENST_NAAM; kenteken?: string | null; url: string; notitie?: string | null }) {
  const dienst = DIENST_NAAM[o.dienst];
  const onderwerp = `${o.kantoor} heeft een ${dienst} voor u klaargezet`;
  const html = layout(
    `Uw ${dienst} staat klaar`,
    `<p>Geachte ${esc(o.klantNaam)},</p>
<p>${esc(o.naam)} van ${esc(o.kantoor)} heeft via AutoWaardeRapport een ${dienst} voor u aangevraagd${o.kenteken ? ` voor de auto met kenteken ${esc(o.kenteken)}` : ""}.</p>
${o.notitie ? `<p style="border-left:3px solid #f2c200;padding-left:12px">${esc(o.notitie)}</p>` : ""}
<p>Via de knop vult u uw gegevens aan en geeft u aan wanneer het u uitkomt.</p>${knop(o.url, "Bekijk en plan")}
<p style="font-size:14px;color:#46535e">Deze link is persoonlijk. Wij verzoeken u deze niet door te sturen.</p>`,
  );
  return { onderwerp, html, tekst: `Geachte ${o.klantNaam},\n\n${o.naam} van ${o.kantoor} heeft een ${dienst} voor u aangevraagd. Plannen via: ${o.url}` };
}

export function mailBoekingKlant(o: { klantNaam: string; dienst: keyof typeof DIENST_NAAM; voorkeur?: string | null }) {
  const dienst = DIENST_NAAM[o.dienst];
  const onderwerp = `Wij hebben uw aanvraag voor een ${dienst} ontvangen`;
  const vervolg =
    o.dienst === "fysiek"
      ? `<p>Een beëdigd taxateur van Motorvoertuigentaxaties Nederland neemt binnen 2 werkdagen contact met u op om de afspraak te bevestigen${o.voorkeur ? `, zo veel mogelijk volgens uw voorkeur (${esc(o.voorkeur)})` : ""}.</p>`
      : `<p>U ontvangt binnen 1 werkdag een e-mail met de volgende stap: het aanleveren van foto's en gegevens van uw auto.</p>`;
  const html = layout(onderwerp, `<p>Geachte ${esc(o.klantNaam)},</p>${vervolg}<p>U betaalt pas als de afspraak vaststaat. U ontvangt daarvoor een aparte e-mail met een betaallink.</p><p>Met vriendelijke groet,<br>AutoWaardeRapport</p>`);
  return { onderwerp, html, tekst: `Geachte ${o.klantNaam},\n\nWij hebben uw aanvraag voor een ${dienst} ontvangen. U hoort binnen 2 werkdagen van ons.` };
}

export function mailBoekingIntern(rijen: [string, string][]) {
  const onderwerp = `Nieuwe boeking via portaal: ${rijen.find(([k]) => k === "Dienst")?.[1] ?? ""}`;
  const tabel = `<table role="presentation" cellpadding="6" style="border-collapse:collapse;width:100%">${rijen
    .map(([k, w]) => `<tr><td style="color:#46535e;border-bottom:1px solid #eef2f4">${esc(k)}</td><td style="font-weight:bold;border-bottom:1px solid #eef2f4">${esc(w)}</td></tr>`)
    .join("")}</table>`;
  return { onderwerp, html: layout("Nieuwe boeking", tabel), tekst: rijen.map(([k, w]) => `${k}: ${w}`).join("\n") };
}

export function mailBoekingAanbrenger(o: { naam: string; klantNaam: string; dienst: keyof typeof DIENST_NAAM; url: string }) {
  const onderwerp = `${o.klantNaam} heeft de ${DIENST_NAAM[o.dienst]} ingepland`;
  const html = layout(onderwerp, `<p>Geachte ${esc(o.naam)},</p><p>${esc(o.klantNaam)} heeft de gegevens aangevuld. U volgt de status in het portaal.</p>${knop(o.url, "Naar het portaal")}`);
  return { onderwerp, html, tekst: `${o.klantNaam} heeft de ${DIENST_NAAM[o.dienst]} ingepland. Portaal: ${o.url}` };
}

export function mailReviewBevestigen(o: { naam: string; taxateur: string; url: string }) {
  const onderwerp = `Bevestig uw review over ${o.taxateur}`;
  const html = layout(
    onderwerp,
    `<p>Geachte ${esc(o.naam)},</p>
<p>Dank u wel voor uw review over ${esc(o.taxateur)}. Wilt u bevestigen dat u deze review heeft geschreven? Na bevestiging bekijken wij de review en plaatsen wij hem op de site.</p>${knop(o.url, "Review bevestigen")}
<p style="font-size:14px;color:#46535e">Heeft u geen review geschreven? Dan kunt u deze e-mail negeren; er wordt dan niets geplaatst.</p>
<p>Met vriendelijke groet,<br>AutoWaardeRapport</p>`,
  );
  return { onderwerp, html, tekst: `Bevestig uw review over ${o.taxateur}: ${o.url}` };
}

export function mailReviewIntern(o: { taxateur: string; naam: string; score: number; tekst: string; url: string }) {
  const onderwerp = `Nieuwe review te keuren: ${o.taxateur} (${o.score} van 5)`;
  const html = layout(onderwerp, `<p><strong>${esc(o.naam)}</strong> over ${esc(o.taxateur)}: ${o.score} van 5</p><p>${esc(o.tekst)}</p>${knop(o.url, "Naar het beheer")}`);
  return { onderwerp, html, tekst: `${o.naam} over ${o.taxateur} (${o.score}/5): ${o.tekst}\n${o.url}` };
}

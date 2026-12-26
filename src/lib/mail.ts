import "server-only";
import { modelPagina } from "@/lib/modelpagina";
import type { Tellerstand } from "@/lib/vehicle";
import { GRATIS_NAAM, GRATIS_NAAM_KLEIN, WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";
import type { Indicatie } from "@/lib/waardemodel";
import { Resend } from "resend";
import { bijUitgebreid } from "@/lib/aanbod";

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

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function layout(titel: string, inhoud: string, voet = "") {
  return `<!doctype html><html lang="nl"><body style="margin:0;background:#eef2f4;font-family:Arial,sans-serif;color:#15202b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #c8d1d8;border-radius:8px">
<tr><td style="padding:18px 24px 14px;border-bottom:4px solid #f2c200;border-radius:8px 8px 0 0"><a href="https://autowaarderapport.nl/" style="text-decoration:none"><img src="https://autowaarderapport.nl/logo/autowaarderapport-mail.png" width="240" height="47" alt="AutoWaardeRapport" style="display:block;border:0;width:240px;height:auto;font-family:Arial,sans-serif;font-size:20px;font-weight:bold;color:#052e4a"></a></td></tr>
<tr><td style="padding:24px;font-size:16px;line-height:1.55">
<h1 style="font-size:22px;margin:0 0 12px">${esc(titel)}</h1>${inhoud}
</td></tr>
<tr><td style="padding:16px 24px;font-size:12px;color:#46535e;border-top:1px solid #eef2f4">AutoWaardeRapport is een dienst van Oude Luttikhuys BV, Blekerstraat 174, 7513 DZ Enschede. KvK 08122060. Heeft u vragen? Beantwoord deze e-mail.${voet}</td></tr>
</table></td></tr></table></body></html>`;
}

export const mailKnop = (href: string, label: string, primair = false) =>
  `<p style="margin:12px 0"><a href="${esc(href)}" style="display:inline-block;background:${primair ? "#f2c200" : "#15202b"};color:${primair ? "#15202b" : "#fff"};${primair ? "border:2px solid #15202b;" : ""}padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold">${esc(label)}</a></p>`;

export type VoertuigKort = { kenteken: string; merk: string; model: string; bouwjaar?: number; catalogusprijs?: number; brandstof?: string };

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
  const mp = modelPagina(v.merk, v.model, v.bouwjaar, v.brandstof);
  const mpUrl = mp ? `https://autowaarderapport.nl${mp.href}` : null;
  const modelHtml = mp ? `<p><strong>Meer weten over de ${esc(mp.naam)}?</strong> <a href="${mpUrl}" style="color:#0a3a8f">Kijk hier</a> voor de geschiedenis, de uitvoeringen en wat hij nu waard is.</p>` : "";
  const modelTekst = mp ? `\n\nMeer weten over de ${mp.naam}? Kijk hier: ${mpUrl}` : "";
  const ondertekendTekst = bijUitgebreid(
    "Kies dan het uitgebreide waarderapport, beoordeeld en ondertekend door een beëdigd taxateur.",
    "Kies dan een taxatie op locatie: een beëdigd taxateur komt bij u langs en ondertekent het rapport.",
  );
  const ondertekendUrl = bijUitgebreid(links?.bestellen ?? "https://autowaarderapport.nl/uitgebreid-waarderapport", "https://autowaarderapport.nl/taxatie/fysiek");
  const ondertekendLabel = bijUitgebreid("Uitgebreid waarderapport opvragen", "Taxatie op locatie aanvragen");
  const html = layout(
    titel,
    `<p>Hartelijk dank voor uw aanvraag. Hieronder vindt u de gegevens van uw auto zoals de RDW die kent.</p>${tabel}
<p>${waardeTekst}</p>${modelHtml}
<p>Dit rapport is geen taxatie. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst? ${ondertekendTekst}</p>
${links ? mailKnop(links.pdf, "Download hier het uitgebreide gratis rapport") : ""}
${mailKnop(ondertekendUrl, ondertekendLabel, true)}
${links ? `<p style="font-size:14px;color:#46535e">Deze links zijn persoonlijk en 30 dagen geldig. Stuur deze e-mail niet door.</p>` : ""}`,
  );
  const tekst = `${titel}\n\n${rijen.map(([k, w]) => `${k}: ${w}`).join("\n")}\n\n${waardeTekst.replace(/<[^>]+>/g, "")}${WAARDEMODEL_ACTIEF && indicatie ? "" : ` (${online})`}${modelTekst}\n\nDit rapport is geen taxatie. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst? ${ondertekendTekst}${links ? `\n\nDownload hier het uitgebreide gratis rapport: ${links.pdf}\n${ondertekendLabel}: ${ondertekendUrl}\n\nDeze links zijn persoonlijk en 30 dagen geldig.` : ""}`;
  return { onderwerp: titel, html, tekst };
}

const knopHtml = (href: string, label: string) =>
  `<p><a href="${href}" style="display:inline-block;background:#15202b;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none">${esc(label)}</a></p>`;

export function mailDossierIntern(product: string, auto: string, email: string, url: string, onbetaald = false) {
  const letop = onbetaald ? "De klant heeft nog niet betaald. Wacht met beoordelen tot in het dossier staat dat er is betaald." : "";
  const onderwerp = `Nieuw dossier ter beoordeling: ${auto}`;
  const html = layout("Nieuw dossier", `<p>${esc(product)} voor ${esc(auto)}, aangevraagd door ${esc(email)}.</p>${letop && `<p>${letop}</p>`}${knopHtml(url, "Open het dossier")}`);
  return { onderwerp, html, tekst: `${onderwerp}. ${letop && `${letop} `}${url}` };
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
  const uitleg = doel === "beheer" ? " Via deze beheeromgeving kunt u ontvangen taxatieverzoeken bekijken en beantwoorden." : "";
  const html = layout(
    onderwerp,
    `<p>Met de knop hieronder logt u in bij ${plek}.${uitleg} De link werkt één keer en is 30 minuten geldig.</p>${knop(url, "Inloggen")}
<p style="font-size:14px;color:#46535e">Heeft u niet om deze link gevraagd? Dan kunt u deze e-mail negeren.</p>`,
  );
  return { onderwerp, html, tekst: `Inloggen bij ${plek}: ${url}\n${uitleg ? `${uitleg.trim()}\n` : ""}De link werkt één keer en is 30 minuten geldig.` };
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

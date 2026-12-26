/**
 * Conversiemetingen naar GA4. Doet niets zonder toestemming; er gaan geen persoonsgegevens, kentekens of persoonlijke links mee.
 * De site laadt gtag.js rechtstreeks. Die verwerkt alleen gtag-aanroepen (het arguments-object); een los object
 * { event: ... } wordt alleen door Google Tag Manager gelezen. Bij een GTM-container sturen we daarom dat object.
 *
 * Trechter: kenteken_gezocht > rapport_gekozen > aanvraag_verstuurd, daarna
 *  - rapport: vragenlijst_gestart > vragenlijst_stap (per stap) > dossier_ingediend > betaling_gestart > purchase
 *  - op locatie: planner_gestart > datum_gekozen > afspraak_aangevraagd
 * Afhaken: kenteken_fout, zelf_invullen, vragenlijst_fout, betaling_mislukt. Contact: contact_klik.
 */
export type Gegevens = Record<string, string | number | undefined | object[]>;
type Venster = Window & { dataLayer?: unknown[]; __awrGtm?: boolean };

const PERSOONLIJK = /^\/(dossier|bestellen|afspraak|boeken|rapport|inloggen)\/[^/]+/;
/** Pad zonder de persoonlijke code uit links zoals /dossier/abc123. */
export const schoonPad = (pad: string) => pad.replace(PERSOONLIJK, "/$1/code");

export function meet(gebeurtenis: string, gegevens: Gegevens = {}, poging = 0) {
  if (typeof window === "undefined") return;
  const w = window as Venster;
  if (!w.dataLayer) {
    // Bij het openen van een pagina kan GA4 nog aan het laden zijn. Zonder toestemming stoppen we meteen.
    let akkoord = false;
    try {
      akkoord = localStorage.getItem("awr_cookies") === "ja";
    } catch {}
    if (akkoord && poging < 20) setTimeout(() => meet(gebeurtenis, gegevens, poging + 1), 300);
    return;
  }
  const inhoud = { pagina: schoonPad(window.location.pathname), ...gegevens };
  if (w.__awrGtm) {
    w.dataLayer.push({ event: gebeurtenis, ...inhoud });
    return;
  }
  // gtag.js wil het echte arguments-object, geen array.
  (function (..._: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  })("event", gebeurtenis, inhoud);
}

/** Eén keer per browser, bijvoorbeeld voor een aankoop die bij verversen niet dubbel mag tellen. */
export function meetEenmalig(sleutel: string, gebeurtenis: string, gegevens: Gegevens = {}) {
  try {
    if (localStorage.getItem("awr_cookies") !== "ja") return;
    const k = `awr_gemeten_${sleutel}`;
    if (localStorage.getItem(k)) return;
    localStorage.setItem(k, "1");
  } catch {}
  meet(gebeurtenis, gegevens);
}

/**
 * Wordt vóór gtag.js uitgevoerd: GA4 krijgt altijd een adres zonder persoonlijke code, kenteken of inlogtoken.
 * Alleen campagnegegevens (utm, gclid) blijven staan. Werkt ook bij doorklikken zonder herladen.
 */
export const GA4_START = (id: string) => `(function(){
var w=window;w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments)};
function schoon(u){try{var x=new URL(u,location.href);var p=x.pathname.replace(/^\\/(dossier|bestellen|afspraak|boeken|rapport|inloggen)\\/[^/]+/,'/$1/code');var q=[];x.searchParams.forEach(function(v,k){if(/^(utm_[a-z_]+|gclid|gbraid|wbraid|srsltid)$/.test(k))q.push(encodeURIComponent(k)+'='+encodeURIComponent(v))});return x.origin+p+(q.length?'?'+q.join('&'):'')}catch(e){return location.origin+'/'}}
function zet(u){w.gtag('set',{page_location:schoon(u)})}
['pushState','replaceState'].forEach(function(n){var o=history[n];history[n]=function(s,t,u){if(u!=null)zet(u);return o.apply(this,arguments)}});
w.addEventListener('popstate',function(){zet(location.href)});
w.gtag('js',new Date());zet(location.href);
if(document.referrer.indexOf(location.origin)===0)w.gtag('set',{page_referrer:schoon(document.referrer)});
w.gtag('config','${id}');
})();`;

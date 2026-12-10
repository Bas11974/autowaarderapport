/** Bedrag voluit in woorden, zoals op een taxatierapport: 17500 -> "zeventienduizendvijfhonderd". */
const EEN = ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf", "twaalf", "dertien", "veertien", "vijftien", "zestien", "zeventien", "achttien", "negentien"];
const TIEN = ["", "", "twintig", "dertig", "veertig", "vijftig", "zestig", "zeventig", "tachtig", "negentig"];

function tot100(n: number): string {
  if (n < 20) return EEN[n];
  const t = Math.floor(n / 10), e = n % 10;
  if (!e) return TIEN[t];
  const eenheid = EEN[e];
  // twee + en -> tweeën, drie + en -> drieën
  return `${eenheid}${eenheid.endsWith("e") ? "ën" : "en"}${TIEN[t]}`;
}

function tot1000(n: number): string {
  const h = Math.floor(n / 100), r = n % 100;
  const honderd = h === 0 ? "" : h === 1 ? "honderd" : `${EEN[h]}honderd`;
  return honderd + (r ? tot100(r) : "");
}

export function inWoorden(bedrag: number): string {
  const n = Math.round(bedrag);
  if (n === 0) return "nul";
  const miljoen = Math.floor(n / 1_000_000), duizend = Math.floor((n % 1_000_000) / 1000), rest = n % 1000;
  let s = "";
  if (miljoen) s += `${tot1000(miljoen) === "een" ? "een" : tot1000(miljoen)} miljoen `;
  if (duizend) s += duizend === 1 ? "duizend" : `${tot1000(duizend)}duizend`;
  if (rest) s += tot1000(rest);
  return s.trim();
}

export const zegge = (bedrag: number) => `${inWoorden(bedrag)} 00/100 euro`;

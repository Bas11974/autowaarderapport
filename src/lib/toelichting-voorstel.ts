import type { Vergelijkbaar } from "@/lib/opslag";

/**
 * Stelt een concepttekst op voor rubriek G (toelichting op de waardebepaling) uit wat de taxateur al
 * heeft ingevuld: marktonderzoek, staat, historie en de getaxeerde waarde. Er wordt niets verzonnen:
 * ontbreekt iets, dan staat er een [aanvullen: ...] in de tekst. De taxateur leest en past aan.
 */
export type VoorstelInvoer = {
  soortWaarde?: string;
  economisch?: number;
  doel?: string;
  bouwjaar?: number;
  kmTekst?: string;
  klasse?: string;
  tellerstand?: string;
  onderhoud?: string;
  documentatie?: string;
  schade?: string;
  gebreken?: string;
  restauratie?: string;
  vergelijkbaar: Vergelijkbaar[];
};

const KLASSE: Record<string, string> = { "1": "excellente", "2": "zeer goede", "3": "goede", "4": "voldoende", "5": "matige" };

const euro = (n: number) => `€ ${Math.round(n).toLocaleString("nl-NL")}`;
const getal = (n: number) => Math.round(n).toLocaleString("nl-NL");
const kmVan = (t?: string) => {
  const m = t?.replace(/\./g, "").match(/(\d{3,7})/);
  return m ? Number(m[1]) : undefined;
};
const mediaan = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const h = Math.floor(s.length / 2);
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};
const zin = (t: string) => t.trim().replace(/[.\s]+$/, "") + ".";
const leegOfNee = (t?: string) => !t || /^(nee|geen|onbekend|n\.?v\.?t\.?)\b/i.test(t.trim());

export function voorstelToelichting(i: VoorstelInvoer): string {
  const alinea: string[] = [];
  const soort = (i.soortWaarde || "waarde").toLowerCase();

  // 1. Werkwijze
  alinea.push(
    "De waarde is op afstand bepaald, aan de hand van de foto's en gegevens die de opdrachtgever heeft aangeleverd, " +
      "aangevuld met de gegevens uit het kentekenregister van de RDW en een marktonderzoek naar vergelijkbare aanbiedingen.",
  );

  // 2. Marktonderzoek
  const rijen = i.vergelijkbaar.filter((r) => r.prijs && r.prijs > 0);
  const prijzen = rijen.map((r) => r.prijs!);
  if (prijzen.length) {
    const jaren = rijen.map((r) => Number(r.bouwjaar)).filter((n) => n > 1900);
    const kms = rijen.filter((r) => r.kmEenheid !== "mijl").map((r) => kmVan(r.km)).filter((n): n is number => !!n);
    const bronnen = [...new Set(rijen.map((r) => r.bron).filter(Boolean))];
    let t = `In het marktonderzoek zijn ${prijzen.length} vergelijkbare ${prijzen.length === 1 ? "aanbieding" : "aanbiedingen"} meegenomen`;
    if (bronnen.length) t += ` (${bronnen.join(", ")})`;
    const kenmerken: string[] = [];
    if (jaren.length) kenmerken.push(Math.min(...jaren) === Math.max(...jaren) ? `bouwjaar ${jaren[0]}` : `bouwjaar ${Math.min(...jaren)} tot en met ${Math.max(...jaren)}`);
    if (kms.length) kenmerken.push(kms.length === 1 ? `${getal(kms[0])} km` : `tellerstanden van ${getal(Math.min(...kms))} tot ${getal(Math.max(...kms))} km`);
    if (kenmerken.length) t += `, met ${kenmerken.join(" en ")}`;
    t +=
      prijzen.length === 1
        ? `. De vraagprijs is ${euro(prijzen[0])}.`
        : `. De vraagprijzen liggen tussen ${euro(Math.min(...prijzen))} en ${euro(Math.max(...prijzen))}, met een middenwaarde (mediaan) van ${euro(mediaan(prijzen))}.`;
    t += " Het gaat om vraagprijzen; de uiteindelijke verkoopprijs ligt in de praktijk doorgaans lager.";
    alinea.push(t);

    // Vergelijking met dit voertuig
    const eigenKm = /mijl/i.test(i.kmTekst ?? "") ? undefined : kmVan(i.kmTekst);
    const v: string[] = [];
    if (eigenKm && kms.length >= 2) {
      const m = mediaan(kms);
      const verschil = (eigenKm - m) / m;
      v.push(
        Math.abs(verschil) < 0.1
          ? `De tellerstand van dit voertuig (${getal(eigenKm)} km) is vergelijkbaar met die van de vergelijkingsobjecten`
          : `De tellerstand van dit voertuig (${getal(eigenKm)} km) ligt ${verschil < 0 ? "lager" : "hoger"} dan de middenwaarde van de vergelijkingsobjecten (${getal(m)} km)`,
      );
    }
    if (i.bouwjaar && jaren.length >= 2) {
      const lager = jaren.filter((j) => j < i.bouwjaar!).length;
      const hoger = jaren.filter((j) => j > i.bouwjaar!).length;
      if (lager || hoger) v.push(`qua bouwjaar (${i.bouwjaar}) valt het binnen de spreiding van de aanbiedingen`);
    }
    if (v.length) alinea.push(zin(v.join("; ")));
    alinea.push(
      "[aanvullen: welke aanbiedingen het meest vergelijkbaar zijn en waarom, en welke u minder zwaar hebt laten wegen, bijvoorbeeld door uitvoering, motor, staat of een opvallend hoge of lage prijs.]",
    );
  } else {
    alinea.push("[aanvullen: het marktonderzoek. Er zijn nog geen vergelijkbare aanbiedingen met een prijs ingevuld.]");
  }

  // 3. Staat en historie
  const staat: string[] = [];
  if (i.klasse && KLASSE[i.klasse]) staat.push(`Op basis van de foto's en de opgave beoordelen wij het voertuig als in ${KLASSE[i.klasse]} staat (klasse ${i.klasse})`);
  if (i.onderhoud) staat.push(`onderhoud: ${i.onderhoud.toLowerCase()}`);
  if (i.documentatie) staat.push(`documentatie: ${i.documentatie.toLowerCase()}`);
  if (staat.length) alinea.push(zin(staat.join("; ")));
  const hist: string[] = [];
  if (i.schade) hist.push(`Schadeverleden volgens opgave: ${i.schade.toLowerCase()}`);
  if (!leegOfNee(i.restauratie)) hist.push(`restauratie volgens opgave: ${i.restauratie!.toLowerCase()}`);
  if (!leegOfNee(i.gebreken)) hist.push(`bekende gebreken: ${i.gebreken!.trim().replace(/\.$/, "")}`);
  if (hist.length) alinea.push(zin(hist.join("; ")));
  if (i.tellerstand === "Geen oordeel")
    alinea.push("De RDW geeft geen oordeel over de tellerstand. Daarom is uitgegaan van de opgave van de opdrachtgever, ondersteund door de foto van de kilometerteller.");
  else if (i.tellerstand === "Onlogisch")
    alinea.push("Het tellerstandoordeel van de RDW is onlogisch. [aanvullen: hoe u daarmee bij de waardering rekening hebt gehouden.]");
  else if (i.tellerstand === "Logisch") alinea.push("Het tellerstandoordeel van de RDW is logisch.");

  // 4. Conclusie
  if (i.economisch) {
    let t = `Alles afwegend stellen wij de ${soort} vast op ${euro(i.economisch)}`;
    if (prijzen.length >= 2) {
      const m = mediaan(prijzen);
      const p = Math.round(((i.economisch - m) / m) * 100);
      if (p !== 0) t += `, ${Math.abs(p)}% ${p < 0 ? "onder" : "boven"} de middenwaarde van de vraagprijzen`;
    }
    alinea.push(zin(t));
    if (prijzen.length >= 2) {
      const p = (i.economisch - mediaan(prijzen)) / mediaan(prijzen);
      if (Math.abs(p) > 0.25) alinea.push(`[aanvullen: waarom de waarde zo ver ${p < 0 ? "onder" : "boven"} de vraagprijzen ligt.]`);
    }
  } else alinea.push("[aanvullen: de vastgestelde waarde.]");

  if (/belasting/i.test(i.doel ?? "") && /economisch/i.test(soort))
    alinea.push(
      "Voor de Belastingdienst is de waarde in het economisch verkeer bepalend: de prijs die bij verkoop aan de meestbiedende in de meest geschikte markt zou worden ontvangen. Voor youngtimers geldt die waarde als grondslag voor de bijtelling.",
    );
  else if (/verzeker/i.test(i.doel ?? ""))
    alinea.push("Deze waarde is bedoeld als grondslag voor de verzekering. Wat de verzekeraar daarmee doet, volgt uit de polisvoorwaarden.");

  return alinea.join("\n\n");
}

import { youngtimerGrens } from "@/lib/fiscaal";
import { leeftijdInJaren, type Vehicle } from "@/lib/vehicle";
import { modelPagina } from "@/lib/modelpagina";

const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" });

export function AutoKaart({ vehicle, onWijzig }: { vehicle: Vehicle; onWijzig: () => void }) {
  const jaren = leeftijdInJaren(vehicle);
  const pagina = modelPagina(vehicle.merk, vehicle.model, vehicle.bouwjaar, vehicle.brandstof);
  const grens = youngtimerGrens();
  const rijen: [string, string | undefined][] = [
    ["Eerste toelating", vehicle.datumEersteToelating ? datum.format(new Date(vehicle.datumEersteToelating)) : vehicle.bouwjaar?.toString()],
    ["Brandstof", vehicle.brandstof],
    ["Kleur", vehicle.kleur],
    ["Carrosserie", vehicle.inrichting],
    ["Nieuwprijs (RDW)", vehicle.catalogusprijs ? euro.format(vehicle.catalogusprijs) : undefined],
    ["APK geldig tot", vehicle.vervaldatumApk ? datum.format(new Date(vehicle.vervaldatumApk)) : undefined],
    ["Tellerstandoordeel RDW", vehicle.tellerstand ? `${vehicle.tellerstand.oordeel}${vehicle.tellerstand.jaar ? ` (laatste registratie ${vehicle.tellerstand.jaar})` : ""}` : undefined],
    ["Geïmporteerd", vehicle.geimporteerd === undefined ? undefined : vehicle.geimporteerd ? "Ja" : "Nee"],
  ];

  return (
    <section aria-labelledby="auto-titel" className="rounded-lg border border-line bg-white">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-6 py-5">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.08em] text-ink-soft" style={{ fontStretch: "87%" }}>
            {vehicle.kentekenWeergave}
          </p>
          <h2 id="auto-titel" data-stapkop tabIndex={-1} className="font-display text-2xl font-bold leading-tight outline-none">
            {vehicle.merk} {vehicle.model}
          </h2>
          {jaren !== undefined && (
            <p className="mt-1 text-ink-soft">
              {jaren} jaar oud
              {jaren >= grens.jaren && <> · valt in {new Date().getFullYear()} onder de youngtimerregeling</>}
              {jaren >= 40 && <> · oldtimer</>}
            </p>
          )}
          {pagina && (
            <p className="mt-2">
              <a href={pagina.href} className="text-eu underline underline-offset-4">
                Lees meer over de {pagina.naam}: geschiedenis, uitvoeringen en waarde
              </a>
            </p>
          )}
        </div>
        <button type="button" onClick={onWijzig} className="text-[0.95rem] text-eu underline underline-offset-4">
          Ander kenteken
        </button>
      </div>
      <dl className="grid grid-cols-1 gap-x-8 px-6 py-4 sm:grid-cols-2">
        {rijen
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-mist py-2 last:border-0">
              <dt className="text-ink-soft">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
      </dl>
      {vehicle.tellerstand?.toelichting && vehicle.tellerstand.code !== "00" && vehicle.tellerstand.code !== "03" && (
        <p className={`border-t border-line px-6 py-3 text-sm ${vehicle.tellerstand.oordeel === "Onlogisch" ? "font-semibold text-red-700" : "text-ink-soft"}`}>
          Tellerstand: {vehicle.tellerstand.toelichting}
        </p>
      )}
      {vehicle.bron === "handmatig" && (
        <p className="border-t border-line px-6 py-3 text-sm text-ink-soft">Zelf ingevuld, niet gecontroleerd bij de RDW.</p>
      )}
    </section>
  );
}

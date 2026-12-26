"use client";

import { useRef, useState } from "react";
import { proefLijstActie, proefModelActie } from "@/app/acties";
import type { ProefUitkomst } from "@/lib/marktwaarde-proef";

const PAUZE = 12_000; // 5 aanvragen per 12 seconden blijft onder de 30 per minuut van de API
const e = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;

/** Beheer: voor alle modellen zonder prijsband een paar auto's aan de Marktwaarde-API voorleggen. Slaat niets op. */
export function MarktwaardeProef() {
  const [rijen, setRijen] = useState<ProefUitkomst[]>([]);
  const [stand, setStand] = useState("");
  const [bezig, setBezig] = useState(false);
  const stop = useRef(false);

  async function start() {
    stop.current = false;
    setBezig(true);
    setRijen([]);
    setStand("Modellen ophalen…");
    try {
      const lijst = await proefLijstActie();
      for (const [i, m] of lijst.entries()) {
        if (stop.current) break;
        setStand(`${i + 1} van ${lijst.length}: ${m.model}`);
        const begin = Date.now();
        const r = await proefModelActie(m.sleutel);
        setRijen((l) => [...l, r]);
        if (r.stop) return setStand(`Gestopt bij ${m.model}. ${r.stop}`);
        if (i < lijst.length - 1) await new Promise((k) => setTimeout(k, Math.max(0, PAUZE - (Date.now() - begin))));
      }
      setStand(stop.current ? "Gestopt." : "Klaar.");
    } catch {
      setStand("De proef is afgebroken. Probeer het later opnieuw.");
    } finally {
      setBezig(false);
    }
  }

  function download() {
    const regels = rijen.flatMap((r) => r.autos.map((a) => [r.model, a.kenteken, a.naam, a.jaar, a.km, a.waarde ?? "", a.nauwkeurigheid ?? "", (a.melding ?? "").replace(/;/g, ",")].join(";")));
    const url = URL.createObjectURL(new Blob(["\ufeff" + ["model;kenteken;rdw_naam;bouwjaar;km_aangenomen;marktwaarde;nauwkeurigheid;melding", ...regels].join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "proef-marktwaarde.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mt-4 rounded-lg border border-line bg-white p-5">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={start} disabled={bezig} className="rounded-md bg-ink px-5 py-2.5 font-semibold text-white disabled:opacity-60">
          {bezig ? "Bezig…" : "Start proef"}
        </button>
        {bezig && (
          <button type="button" onClick={() => (stop.current = true)} className="rounded-md border border-ink px-4 py-2 font-semibold">
            Stop
          </button>
        )}
        {!bezig && rijen.length > 0 && (
          <button type="button" onClick={download} className="rounded-md border border-ink px-4 py-2 font-semibold">
            Download als csv
          </button>
        )}
        <span role="status">{stand}</span>
      </div>
      {rijen.length > 0 && (
        <table className="mt-4 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-ink">
              <th className="py-2 pr-3">Model</th>
              <th className="py-2 pr-3">Met waarde</th>
              <th className="py-2 text-right">Laagste tot hoogste</th>
            </tr>
          </thead>
          <tbody>
            {rijen.map((r) => {
              const w = r.autos.flatMap((a) => (a.waarde ? [a.waarde] : []));
              return (
                <tr key={r.sleutel} className="border-b border-line">
                  <td className="py-2 pr-3">{r.model}</td>
                  <td className="py-2 pr-3">
                    {w.length} van {r.autos.length}
                  </td>
                  <td className="py-2 text-right">{w.length ? `${e(Math.min(...w))} tot ${e(Math.max(...w))}` : "geen"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

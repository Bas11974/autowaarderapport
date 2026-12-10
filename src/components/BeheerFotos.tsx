"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { verklein } from "@/lib/verklein";

type Foto = { id: string; soort: string; label: string };

/** Foto's van een dossier beheren: draaien, verwijderen en toevoegen. */
export function BeheerFotos({ dossierId, fotos, soorten }: { dossierId: string; fotos: Foto[]; soorten: { id: string; label: string }[] }) {
  const router = useRouter();
  const [bezig, setBezig] = useState<string | null>(null);
  const [melding, setMelding] = useState<string | null>(null);
  const [verwijder, setVerwijder] = useState<string | null>(null);
  const [soort, setSoort] = useState(soorten.find((s) => s.id === "extra")?.id ?? soorten[0]?.id);
  const [versie, setVersie] = useState(0);

  async function draai(id: string, graden: number) {
    setBezig(id);
    setMelding(null);
    const r = await fetch(`/api/beheer/foto/${id}?draai=${graden}`, { method: "POST" });
    if (!r.ok) setMelding((await r.json().catch(() => null))?.melding ?? "Draaien is niet gelukt.");
    setBezig(null);
    setVersie((v) => v + 1);
    router.refresh();
  }

  async function weg(id: string) {
    setBezig(id);
    setMelding(null);
    const r = await fetch(`/api/beheer/foto/${id}`, { method: "DELETE" });
    if (!r.ok) setMelding("Verwijderen is niet gelukt.");
    setBezig(null);
    setVerwijder(null);
    router.refresh();
  }

  async function voegToe(bestanden: FileList | null) {
    if (!bestanden?.length) return;
    setBezig("upload");
    setMelding(null);
    let mislukt = 0;
    for (const b of Array.from(bestanden)) {
      const fd = new FormData();
      fd.set("soort", soort);
      fd.set("bestand", new File([await verklein(b)], "foto.jpg", { type: "image/jpeg" }));
      const r = await fetch(`/api/beheer/dossier/${dossierId}/foto`, { method: "POST", body: fd });
      if (!r.ok) mislukt++;
    }
    if (mislukt) setMelding(`${mislukt} foto('s) konden niet worden toegevoegd.`);
    setBezig(null);
    router.refresh();
  }

  const knop = "rounded-md border border-line bg-white px-2.5 py-1 text-sm font-semibold hover:bg-mist disabled:opacity-50";

  return (
    <div>
      {melding && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {melding}
        </p>
      )}
      {fotos.length === 0 ? (
        <p className="mt-3 text-ink-soft">Nog geen foto&apos;s.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {fotos.map((f) => (
            <li key={f.id} className={bezig === f.id ? "opacity-50" : ""}>
              <a href={`/api/foto/${f.id}`} target="_blank" rel="noopener">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/foto/${f.id}?v=${versie}`} alt={f.label} className="aspect-[4/3] w-full rounded-md bg-mist object-cover" />
              </a>
              <p className="mt-1 text-sm text-ink-soft">{f.label}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <button type="button" className={knop} disabled={!!bezig} onClick={() => draai(f.id, -90)} aria-label={`${f.label} linksom draaien`} title="Linksom draaien">
                  ↺
                </button>
                <button type="button" className={knop} disabled={!!bezig} onClick={() => draai(f.id, 90)} aria-label={`${f.label} rechtsom draaien`} title="Rechtsom draaien">
                  ↻
                </button>
                {verwijder === f.id ? (
                  <>
                    <button type="button" className={`${knop} border-red-700 text-red-700`} disabled={!!bezig} onClick={() => weg(f.id)}>
                      Ja, verwijderen
                    </button>
                    <button type="button" className={knop} onClick={() => setVerwijder(null)}>
                      Nee
                    </button>
                  </>
                ) : (
                  <button type="button" className={knop} disabled={!!bezig} onClick={() => setVerwijder(f.id)}>
                    Verwijderen
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 rounded-lg border border-line bg-white px-4 py-4">
        <p className="font-semibold">Foto toevoegen</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="soort-nieuw">
            Soort foto
          </label>
          <select id="soort-nieuw" value={soort} onChange={(e) => setSoort(e.target.value)} className="rounded-md border border-line bg-white px-3 py-2">
            {soorten.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <label className={`cursor-pointer rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist ${bezig === "upload" ? "pointer-events-none opacity-60" : ""}`}>
            {bezig === "upload" ? "Bezig met uploaden…" : "Kies foto's"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              aria-label="Foto's toevoegen"
              onChange={(e) => {
                voegToe(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>
        <p className="mt-2 text-sm text-ink-soft">Bij een vaste positie, zoals linksvoor, komt de nieuwe foto naast de oude. Verwijder de oude zelf als u hem vervangt.</p>
      </div>
    </div>
  );
}

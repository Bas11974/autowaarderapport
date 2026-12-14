"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type ContactRij = { sleutel: string; naam: string; email: string; telefoon: string; plaats: string; taxaties: number; aanvragen: number; laatst: string };

const datum = new Intl.DateTimeFormat("nl-NL", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Amsterdam" });

export function ContactenLijst({ rijen }: { rijen: ContactRij[] }) {
  const [zoek, setZoek] = useState("");
  const [alleen, setAlleen] = useState(true);
  const lijst = useMemo(() => {
    const z = zoek.trim().toLowerCase();
    return rijen.filter((r) => (!alleen || r.taxaties > 0) && (!z || [r.naam, r.email, r.telefoon, r.plaats].some((v) => v.toLowerCase().includes(z))));
  }, [rijen, zoek, alleen]);
  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-ink-soft">
          <input type="checkbox" checked={alleen} onChange={(e) => setAlleen(e.target.checked)} className="h-4 w-4 accent-ink" />
          Alleen contacten met een taxatie of rapport (zonder alleen gratis rapporten)
        </label>
        <span className="ml-auto text-ink-soft">{lijst.length} contacten</span>
        <input type="search" value={zoek} onChange={(e) => setZoek(e.target.value)} placeholder="Zoeken" aria-label="Zoeken" className="w-full rounded-lg border border-line bg-white px-3 py-2 sm:w-64" />
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[760px] text-left">
          <thead className="border-b border-line text-sm">
            <tr>
              {["Naam", "E-mailadres", "Telefoon", "Adres", "Taxaties", "Aanvragen", "Laatste activiteit"].map((k) => (
                <th key={k} className="px-4 py-3 font-semibold">{k}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {lijst.map((r) => (
              <tr key={r.sleutel} className="hover:bg-mist/40">
                <td className="px-4 py-3">
                  <Link href={`/beheer/contacten/${r.sleutel}`} className="font-semibold hover:text-eu hover:underline">
                    {r.naam || <span className="text-ink-soft">Onbekend</span>}
                  </Link>
                </td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3">{r.telefoon}</td>
                <td className="px-4 py-3 text-sm">{r.plaats}</td>
                <td className="px-4 py-3 text-center">{r.taxaties}</td>
                <td className="px-4 py-3 text-center">{r.aanvragen}</td>
                <td className="px-4 py-3 text-sm">{r.laatst ? datum.format(new Date(r.laatst)) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

"use client";

import { EENHEDEN, type Eenheid } from "@/lib/tellerstand";

/** Keuzelijst naast een tellerstand: kilometer (standaard) of mijl. */
export function EenheidKeuze({
  waarde,
  onWijzig,
  name,
  label = "Eenheid tellerstand",
  className = "",
}: {
  waarde?: Eenheid;
  onWijzig?: (e: Eenheid) => void;
  name?: string;
  label?: string;
  className?: string;
}) {
  return (
    <select
      name={name}
      aria-label={label}
      {...(onWijzig ? { value: waarde ?? "km", onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onWijzig(e.target.value as Eenheid) } : { defaultValue: waarde ?? "km" })}
      className={`shrink-0 rounded-md border border-line bg-white px-2 py-2.5 ${className}`}
    >
      {EENHEDEN.map((x) => (
        <option key={x.id} value={x.id}>
          {x.label}
        </option>
      ))}
    </select>
  );
}

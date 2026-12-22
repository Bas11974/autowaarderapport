"use client";

import { forwardRef } from "react";
import { kentekenMetStreepjes, normaliseerKenteken } from "@/lib/vehicle";

type Props = {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
  /** Kleinere plaat voor de vaste balk onderin. */
  compact?: boolean;
  id?: string;
};

/** Invoerveld in de vorm van een Nederlandse kentekenplaat. */
export const Kentekenplaat = forwardRef<HTMLInputElement, Props>(function Kentekenplaat(
  { value, onChange, disabled, invalid, describedBy, compact = false, id = "kenteken" },
  ref,
) {
  return (
    <div
      className={`flex w-full overflow-hidden bg-plate ${compact ? "max-w-[15rem] rounded-md border-2" : "max-w-xl rounded-[10px] border-[3px]"} shadow-[inset_0_0_0_2px_rgba(0,0,0,0.85)] ${
        invalid ? "border-alert" : "border-ink"
      }`}
    >
      <div
        aria-hidden
        className={`flex shrink-0 flex-col items-center justify-end bg-eu text-white ${compact ? "w-9 pb-1" : "w-14 pb-2 sm:w-16"}`}
      >
        <svg viewBox="0 0 40 40" className={compact ? "mb-auto mt-1 h-4 w-4" : "mb-auto mt-2 h-7 w-7"} aria-hidden>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={20 + 13 * Math.cos(a)} cy={20 + 13 * Math.sin(a)} r={2} fill="#F2C200" />;
          })}
        </svg>
        <span className={`font-display font-bold ${compact ? "text-xs" : "text-lg"}`}>NL</span>
      </div>
      <label className="sr-only" htmlFor={id}>
        Kenteken
      </label>
      <input
        ref={ref}
        id={id}
        name="kenteken"
        inputMode="text"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        maxLength={8}
        placeholder="AB-123-C"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        value={value}
        onChange={(e) => {
          const v = e.target.value.toUpperCase();
          const k = normaliseerKenteken(v);
          onChange(k.length === 6 ? kentekenMetStreepjes(k) : v);
        }}
        className={`font-display min-w-0 flex-1 bg-transparent text-center font-extrabold uppercase leading-none tracking-[0.06em] text-ink placeholder:text-ink/25 focus:outline-none ${compact ? "px-2 py-1.5 text-[1.6rem]" : "px-4 py-3 text-[clamp(2.25rem,8vw,4.25rem)]"}`}
        style={{ fontStretch: "87%" }}
      />
    </div>
  );
});

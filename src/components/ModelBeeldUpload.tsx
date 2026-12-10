"use client";

import { useRef, useState } from "react";

/** Beheer: beeld voor één slot uploaden, vervangen of verwijderen. */
export function ModelBeeldUpload({ sleutel, slot, heeftBeeld }: { sleutel: string; slot: string; heeftBeeld: boolean }) {
  const [status, setStatus] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);
  const invoer = useRef<HTMLInputElement>(null);

  async function upload(bestand: File) {
    setBezig(true);
    setStatus("Bezig met uploaden…");
    const fd = new FormData();
    fd.set("sleutel", sleutel);
    fd.set("slot", slot);
    fd.set("bestand", bestand);
    const r = await fetch("/api/beheer/modelbeeld", { method: "POST", body: fd }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBezig(false);
    if (r?.ok) location.reload();
    else setStatus(j?.melding ?? "Uploaden mislukt.");
  }

  async function verwijder() {
    if (!confirm("Dit beeld verwijderen?")) return;
    setBezig(true);
    await fetch(`/api/beheer/modelbeeld?sleutel=${encodeURIComponent(sleutel)}&slot=${encodeURIComponent(slot)}`, { method: "DELETE" }).catch(() => null);
    location.reload();
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <input
        ref={invoer}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        aria-label={`Beeld ${slot} kiezen`}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
        }}
      />
      <button
        type="button"
        disabled={bezig}
        onClick={() => invoer.current?.click()}
        className="rounded-md bg-plate px-4 py-2 font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep disabled:opacity-60"
      >
        {heeftBeeld ? "Beeld vervangen" : "Beeld uploaden"}
      </button>
      {heeftBeeld && (
        <button type="button" disabled={bezig} onClick={verwijder} className="text-ink-soft underline underline-offset-4">
          Verwijderen
        </button>
      )}
      {status && <span className="text-sm text-ink-soft">{status}</span>}
    </div>
  );
}

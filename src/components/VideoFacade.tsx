"use client";

import { useState } from "react";

/** YouTube pas laden na een klik (privacy-vriendelijk, geen cookies vooraf). */
export function VideoFacade({ id, titel, kanaal }: { id: string; titel: string; kanaal: string }) {
  const [aan, setAan] = useState(false);
  return (
    <div className="mt-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-ink">
        {aan ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
            title={titel}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setAan(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
            <span className="relative rounded-full bg-plate px-6 py-3 text-lg font-semibold text-ink group-hover:bg-plate-deep">Video afspelen</span>
            <span className="relative text-sm">Wordt geladen van YouTube</span>
          </button>
        )}
      </div>
      <p className="mt-2 text-sm text-ink-soft">Video: {kanaal}.</p>
    </div>
  );
}

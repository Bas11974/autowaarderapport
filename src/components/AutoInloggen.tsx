"use client";

import { useEffect, useRef } from "react";

/** Verstuurt het inlogformulier direct; alleen gebruikt in de browser waarin de link is aangevraagd. */
export function AutoInloggen() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    ref.current?.closest("form")?.requestSubmit();
  }, []);
  return <span ref={ref} hidden />;
}

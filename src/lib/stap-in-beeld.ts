/**
 * Na een stapwissel in een formulier: zet het formulierblok bovenaan in beeld (alleen als de bovenkant
 * niet al zichtbaar is) en geef de kop van de nieuwe stap de focus zonder te scrollen.
 * De ruimte boven het blok komt uit scroll-margin-top op het blok zelf.
 */
export function stapInBeeld(blok: HTMLElement | null, kop?: HTMLElement | null) {
  if (!blok) return;
  const marge = parseFloat(getComputedStyle(blok).scrollMarginTop) || 0;
  const top = blok.getBoundingClientRect().top;
  if (top < marge || top > window.innerHeight - 80) {
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    blok.scrollIntoView({ block: "start", behavior: rustig ? "auto" : "smooth" });
  }
  (kop ?? blok.querySelector<HTMLElement>("[data-stapkop]"))?.focus({ preventScroll: true });
}

"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Kentekenplaat } from "./Kentekenplaat";
import { isGeldigKentekenFormaat } from "@/lib/vehicle";
import { meet } from "@/lib/meten";

/** Pagina's waar de balk niet hoort: beheer, betalen, persoonlijke links en accounts. */
const NIET_OP = /^\/(beheer|afspraak|bestellen|dossier|rapport|portaal|mijn-garage|inloggen|boeken|privacy|voorwaarden)(\/|$)/;

/**
 * Vaste kentekenbalk onderin: er is altijd een kentekenplaat in beeld om een taxatie te starten.
 * Verdwijnt zolang het kentekenveld van het formulier zelf zichtbaar is, of als de bezoeker al in het formulier bezig is.
 */
export function KentekenBalk() {
  const pad = usePathname();
  const router = useRouter();
  const [kenteken, setKenteken] = useState("");
  const [fout, setFout] = useState(false);
  const [hoofdInBeeld, setHoofdInBeeld] = useState(false);
  const [inFormulier, setInFormulier] = useState(false);
  const balk = useRef<HTMLDivElement>(null);
  const uit = NIET_OP.test(pad);

  // Volg of het kentekenveld van het formulier in beeld is.
  useEffect(() => {
    setInFormulier(false);
    let obs: IntersectionObserver | null = null;
    const koppel = () => {
      obs?.disconnect();
      const el = document.querySelector("[data-kenteken-hoofd]");
      if (!el) return setHoofdInBeeld(false);
      obs = new IntersectionObserver(([e]) => setHoofdInBeeld(e.isIntersecting), { threshold: 0.2 });
      obs.observe(el);
    };
    koppel();
    const opStap = (e: Event) => {
      const stap = (e as CustomEvent<string>).detail;
      setInFormulier(stap !== "kenteken");
      requestAnimationFrame(koppel);
    };
    window.addEventListener("waardeflow-stap", opStap);
    return () => {
      obs?.disconnect();
      window.removeEventListener("waardeflow-stap", opStap);
    };
  }, [pad]);

  const zichtbaar = !uit && !hoofdInBeeld && !inFormulier;

  // Ruimte onderin vrijhouden, zodat de balk geen inhoud of de WhatsApp-knop bedekt.
  useEffect(() => {
    const h = zichtbaar && balk.current ? balk.current.offsetHeight : 0;
    document.documentElement.style.setProperty("--kentekenbalk", `${h}px`);
  }, [zichtbaar]);

  function start(e: React.FormEvent) {
    e.preventDefault();
    if (!isGeldigKentekenFormaat(kenteken)) return setFout(true);
    setFout(false);
    meet("kentekenbalk_gebruikt");
    const w = window as unknown as { __waardeFlow?: number };
    if (w.__waardeFlow) {
      window.dispatchEvent(new CustomEvent("kenteken-start", { detail: kenteken }));
    } else {
      router.push(`/?kenteken=${encodeURIComponent(kenteken)}#start`);
    }
    setKenteken("");
  }

  if (uit) return null;
  return (
    <div
      ref={balk}
      aria-hidden={!zichtbaar}
      inert={!zichtbaar}
      className={`fixed inset-x-0 bottom-0 z-30 border-t-2 border-ink bg-white/95 shadow-[0_-4px_16px_rgba(21,32,43,0.12)] backdrop-blur transition-transform duration-200 motion-reduce:transition-none ${
        zichtbaar ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <form onSubmit={start} noValidate className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:gap-5 sm:px-5">
        <p className="hidden font-display text-lg font-bold leading-tight md:block">
          Wat is uw auto waard?
          <span className="block text-sm font-normal text-ink-soft">Gratis starten met uw kenteken</span>
        </p>
        <div className="min-w-0 flex-1 md:flex-none">
          <Kentekenplaat id="kenteken-balk" compact value={kenteken} onChange={setKenteken} invalid={fout} />
        </div>
        <button type="submit" className="shrink-0 rounded-md bg-ink px-4 py-2.5 font-semibold text-white hover:bg-ink/90 sm:px-6">
          <span className="sm:hidden">Start</span>
          <span className="hidden sm:inline">Start taxatie</span>
        </button>
      </form>
    </div>
  );
}

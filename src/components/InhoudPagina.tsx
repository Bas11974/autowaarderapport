import Image from "next/image";
import Link from "next/link";
import type { Pagina } from "@/lib/paginas";
import { TekstMetLinks } from "@/components/TekstMetLinks";
import { FaqBlok } from "./FaqBlok";
import { StartBlok } from "./StartBlok";

/** Accountpagina's krijgen geen kentekenformulier. */
const ZONDER_START = ["portaal", "mijn-garage"];

export function InhoudPagina({ pagina, children }: { pagina: Pagina; children?: React.ReactNode }) {
  return (
    <article>
      <div className="relative">
        <Image
          src={pagina.beeld.src}
          alt={pagina.beeld.alt}
          priority
          placeholder="blur"
          sizes="100vw"
          className="h-[clamp(9rem,24vw,18rem)] w-full object-cover"
          style={{ objectPosition: pagina.beeld.positie ?? "center" }}
        />
      </div>
      <div className="mx-auto max-w-3xl px-5 pt-12">
        <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">
          {pagina.titel}
        </h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
          {pagina.alineas.map((a) => (
            <p key={a}><TekstMetLinks tekst={a} /></p>
          ))}
        </div>
        {!ZONDER_START.includes(pagina.pad) && <StartBlok />}
        {pagina.html && <div className="taxatie-inhoud mt-10" dangerouslySetInnerHTML={{ __html: pagina.html }} />}
        {pagina.faq && <FaqBlok faq={pagina.faq} />}
        {(ZONDER_START.includes(pagina.pad) || !pagina.cta.href.startsWith("/#")) && <Link
          href={pagina.cta.href}
          className="mt-8 inline-block rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep"
        >
          {pagina.cta.label}
        </Link>}
        {children}
      </div>
    </article>
  );
}

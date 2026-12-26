import type { Herkomst } from "@/lib/herkomst";

/** Via welk kanaal deze aanvraag binnenkwam, met de campagne en de eerste pagina als die bekend zijn. */
export function HerkomstRegel({ h }: { h: Herkomst }) {
  const extra = [h.campagne && `campagne ${h.campagne}`, h.landing && `eerste pagina ${h.landing}`].filter(Boolean).join(", ");
  return (
    <p className="text-ink-soft">
      Kanaal: <strong className="text-ink">{h.kanaal}</strong>
      {extra && ` (${extra})`}
    </p>
  );
}

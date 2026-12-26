import Link from "next/link";

/** Informatie bij het verzamelen van een e-mailadres (art. 13 AVG). Geen vinkje: de grondslag is de aanvraag zelf of uw eigen keuze voor de nieuwsbrief. */
export function PrivacyRegel({ nieuwsbrief = true, donker = false }: { nieuwsbrief?: boolean; donker?: boolean }) {
  return (
    <p className={`text-sm ${donker ? "text-white/75" : "text-ink-soft"}`}>
      {nieuwsbrief
        ? "Wij gebruiken uw e-mailadres voor uw aanvraag en alleen als u daarvoor kiest voor de nieuwsbrief. "
        : "Wij gebruiken uw e-mailadres alleen voor de nieuwsbrief. Afmelden kan in elke mail. "}
      Meer leest u in onze{" "}
      <Link href="/privacy" target="_blank" className="underline underline-offset-4">
        privacyverklaring
      </Link>
      .
    </p>
  );
}

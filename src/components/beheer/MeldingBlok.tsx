import { MeldingFormulier } from "@/components/beheer/MeldingFormulier";
import { adressenVan, alleGebruikers } from "@/lib/gebruikers";

/** Interne melding van deze aanvraag (opnieuw) versturen. Taxateurs en ontvangers van meldingen staan vooraf aangevinkt. */
export async function MeldingBlok({ sleutel }: { sleutel: string }) {
  const lijst = (await alleGebruikers())
    .filter((g) => g.actief)
    .map((g) => ({ email: g.email, naam: g.naam, adressen: adressenVan(g).join(", "), aan: !g.vast && (g.rol === "taxateur" || g.rechten.includes("meldingen")) }));
  return <MeldingFormulier sleutel={sleutel} gebruikers={lijst} />;
}

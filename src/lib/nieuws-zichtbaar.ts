import { cacheLife } from "next/cache";
import { BERICHTEN, verschenenOp } from "@/lib/nieuws";

/**
 * Slugs van verschenen berichten, nieuwste eerst. Gecachet, zodat de tekst vast in de HTML staat (ook leesbaar zonder JavaScript).
 * Een nieuw bericht verschijnt uiterlijk een uur na de publicatietijd; de artikelpagina zelf werkt meteen.
 */
export async function verschenenBerichten(): Promise<string[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 3600 });
  const nu = new Date();
  return BERICHTEN.filter((b) => verschenenOp(b) <= nu)
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .map((b) => b.slug);
}

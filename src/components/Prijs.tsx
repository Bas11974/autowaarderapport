import { euroRond, incl } from "@/lib/tarieven";

/**
 * Toont een bedrag exclusief of inclusief btw. Beide staan in de html; css kiest op basis van
 * data-btw op <html>, zodat de pagina gecachet kan blijven en er niets verspringt.
 */
export function Prijs({ ex, vanaf, label = true }: { ex: number; vanaf?: boolean; label?: boolean }) {
  const deel = (soort: "excl" | "incl", n: number) => (
    <span className={`p-${soort}`}>
      {vanaf ? "vanaf " : ""}
      {euroRond(n)}
      {label && <small className="ml-1">{soort}. btw</small>}
    </span>
  );
  return (
    <span className="prijs">
      {deel("excl", ex)}
      {deel("incl", incl(ex))}
    </span>
  );
}

/** Kopje 'excl. btw' of 'incl. btw' dat meeschakelt. */
export function BtwLabel() {
  return (
    <>
      <span className="p-excl">excl. btw</span>
      <span className="p-incl">incl. btw</span>
    </>
  );
}

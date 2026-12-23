import { connection } from "next/server";
import { Suspense } from "react";
import { uitloggen } from "@/app/acties";
import { BeheerNav, type NavItem } from "@/components/beheer/BeheerNav";
import { gebruikerOpEmail } from "@/lib/gebruikers";
import { alleAanvragen } from "@/lib/overzicht";
import { huidigeEmail } from "@/lib/sessie";

async function Zijbalk() {
  await connection();
  const g = await gebruikerOpEmail(await huidigeEmail());
  if (!g) return null; // inlogpagina: geen menu
  const r = new Set(g.rechten);
  const rijen = r.has("aanvragen") ? await alleAanvragen().catch(() => []) : [];
  const items: NavItem[] = [
    { href: "/beheer", label: "Overzicht", icoon: "huis" },
    ...(r.has("aanvragen")
      ? [{ href: "/beheer/aanvragen", label: "Aanvragen", icoon: "aanvragen" as const, teller: rijen.filter((x) => x.fase === "plannen" || x.fase === "beoordelen").length }]
      : []),
    ...(r.has("contacten") ? [{ href: "/beheer/contacten", label: "Contacten", icoon: "contacten" as const }] : []),
    ...(r.has("aanvragen") && r.has("gebruikers") ? [{ href: "/beheer/prullenbak", label: "Prullenbak", icoon: "prullenbak" as const }] : []),
    ...(r.has("instellingen")
      ? [
          { href: "/beheer/professionals", label: "Professionals", icoon: "professionals" as const },
          { href: "/beheer/waardes", label: "Waardedatabase", icoon: "waardes" as const },
          { href: "/beheer/modelinfo", label: "Informatiepagina's", icoon: "info" as const },
        ]
      : []),
    ...(r.has("emails") ? [{ href: "/beheer/emails", label: "E-mailsjablonen", icoon: "mail" as const, groep: "instellingen" as const }] : []),
    ...(r.has("gebruikers") ? [{ href: "/beheer/gebruikers", label: "Gebruikers", icoon: "gebruikers" as const, groep: "instellingen" as const }] : []),
  ];
  return <BeheerNav items={items} naam={g.naam} uitloggen={uitloggen} />;
}

export default function BeheerLayout({ children }: LayoutProps<"/beheer">) {
  return (
    <div data-beheer className="flex min-h-[70vh] flex-col bg-[#fafafa] lg:flex-row">
      {/* In het beheer geen publieke footer, WhatsApp-knop en cookiemelding (geen analytics nodig).
          Na doorklikken naar de site houdt Next.js het beheer verborgen in de pagina (style="display: none"); dan geldt dit niet, anders bleef de footer weg. */}
      <style>{`body:has([data-beheer]:not([style*="display"])) > footer, body:has([data-beheer]:not([style*="display"])) > a.fixed, body:has([data-beheer]:not([style*="display"])) [data-cookiemelding] { display: none !important; }`}</style>
      <Suspense fallback={null}>
        <Zijbalk />
      </Suspense>
      <div className="min-w-0 flex-1 pb-16">{children}</div>
    </div>
  );
}

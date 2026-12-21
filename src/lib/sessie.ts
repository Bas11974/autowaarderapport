import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { sessieVan } from "@/lib/opslag";
import { gebruikerOpEmail, type Recht } from "@/lib/gebruikers";

export const SESSIE_COOKIE = "awr_sessie";

/** Beheerders moeten na 12 uur opnieuw inloggen; klanten blijven 30 dagen ingelogd. */
const BEHEER_UREN = 12;

export async function huidigeEmail(): Promise<string | null> {
  const c = await cookies();
  const s = await sessieVan(c.get(SESSIE_COOKIE)?.value);
  if (!s) return null;
  if (Date.now() - s.begonnen.getTime() > BEHEER_UREN * 3_600_000 && (await gebruikerOpEmail(s.email))) return null;
  return s.email;
}

export async function zetSessie(token: string) {
  const c = await cookies();
  c.set(SESSIE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" && !(await isLokaal()),
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 86_400,
  });
}

const TOEGESTAAN = ["autowaarderapport.nl", "www.autowaarderapport.nl"];

async function isLokaal() {
  const h = await headers();
  return (h.get("host") ?? "").startsWith("localhost");
}

/**
 * Basisadres voor links in mails. Alleen ons eigen domein of localhost, zodat een
 * vervalste Host-header geen inloglink naar een ander domein kan laten wijzen.
 */
export async function basisUrl() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  if (/^localhost(:\d+)?$/.test(host)) return `http://${host}`;
  if (TOEGESTAAN.includes(host)) return `https://${host}`;
  return "https://autowaarderapport.nl";
}

/** Wie bij /beheer mag. Standaard alleen Bas; uit te breiden met BEHEER_EMAILS (komma-gescheiden). */
/** Iedereen met toegang tot /beheer: vaste beheerders (BEHEER_EMAILS) en actieve gebruikers uit het beheer. */
export async function isBeheerder(email: string | null) {
  return !!(await gebruikerOpEmail(email));
}

export async function heeftRecht(email: string | null, recht: Recht) {
  return !!(await gebruikerOpEmail(email))?.rechten.includes(recht);
}

/** Voor beheerpagina's: stuurt door naar inloggen als de gebruiker het recht niet heeft. */
export async function vereisRecht(recht?: Recht) {
  const email = await huidigeEmail();
  if (!email) redirect("/beheer/inloggen");
  const g = await gebruikerOpEmail(email);
  if (!g) redirect("/beheer/inloggen?geenbeheer=1");
  if (recht && !g.rechten.includes(recht)) redirect("/beheer?geenrecht=1");
  return g;
}

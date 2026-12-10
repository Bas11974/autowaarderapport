import "server-only";
import { cookies, headers } from "next/headers";
import { emailVanSessie } from "@/lib/opslag";

export const SESSIE_COOKIE = "awr_sessie";

export async function huidigeEmail(): Promise<string | null> {
  const c = await cookies();
  return emailVanSessie(c.get(SESSIE_COOKIE)?.value);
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
export function isBeheerder(email: string | null) {
  if (!email) return false;
  const lijst = (process.env.BEHEER_EMAILS ?? "bas.oude.luttikhuis@gmail.com,info@autowaarderapport.nl")
    .split(",")
    .map((e) => e.trim().toLowerCase());
  return lijst.includes(email.toLowerCase());
}

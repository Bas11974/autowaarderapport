import { db } from "@/lib/db";
import { klopt } from "@/lib/nieuwsbrief";

function pagina(titel: string, tekst: string, status = 200) {
  return new Response(
    `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${titel}</title></head>
<body style="font-family:Arial,sans-serif;background:#eef2f4;color:#15202b;margin:0;padding:48px 20px"><div style="max-width:480px;margin:auto;background:#fff;border:1px solid #c8d1d8;border-radius:8px;padding:28px">
<h1 style="font-size:22px;margin:0 0 10px">${titel}</h1><p style="line-height:1.55">${tekst}</p><p><a href="/" style="color:#0a3a8f">Naar AutoWaardeRapport</a></p></div></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

async function afmelden(req: Request) {
  const url = new URL(req.url);
  const email = (url.searchParams.get("e") ?? "").trim().toLowerCase();
  const token = url.searchParams.get("t") ?? "";
  if (!email || !klopt(email, token)) return { ok: false as const };
  const client = db();
  if (client) {
    const { error } = await client.from("nieuwsbrief").delete().eq("email", email);
    if (error) console.error("[nieuwsbrief] afmelden mislukt", error.message);
  }
  return { ok: true as const };
}

export async function GET(req: Request) {
  const r = await afmelden(req);
  return r.ok
    ? pagina("U bent afgemeld", "U ontvangt de nieuwsbrief van AutoWaardeRapport niet meer. Uw e-mailadres is uit de lijst verwijderd.")
    : pagina("Deze afmeldlink klopt niet", "Gebruik de link onderaan de laatste nieuwsbrief, of mail info@autowaarderapport.nl en we melden u af.", 400);
}

/** Afmelden met één klik vanuit de mailapp (List-Unsubscribe-Post). */
export async function POST(req: Request) {
  const r = await afmelden(req);
  return new Response(null, { status: r.ok ? 200 : 400 });
}

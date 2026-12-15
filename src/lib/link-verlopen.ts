import "server-only";

export const LINK_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
  "Cache-Control": "private, no-store",
} as const;

/** Eén pagina voor onbekend, verlopen en geweigerd: verraadt niet of een token ooit bestond. */
export function linkVerlopenHtml(titel = "Deze link is verlopen", tekst = "Deze link is verlopen of niet geldig. Vraag uw gratis autorapport opnieuw aan; u ontvangt dan een nieuwe link per e-mail.") {
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>${titel} | AutoWaardeRapport</title></head>
<body style="margin:0;background:#eef2f4;font-family:Arial,sans-serif;color:#15202b">
<div style="background:#fff;padding:14px 24px;border-bottom:4px solid #f2c200"><a href="/"><img src="/logo/autowaarderapport-horizontaal.svg" width="206" height="40" alt="AutoWaardeRapport" style="display:block"></a></div>
<main style="max-width:560px;margin:40px auto;padding:0 24px;line-height:1.55;font-size:17px">
<h1 style="font-size:26px">${titel}</h1><p>${tekst}</p>
<p><a href="https://autowaarderapport.nl/dagwaarde-rapport" rel="noreferrer" style="display:inline-block;background:#15202b;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none">Vraag opnieuw aan</a></p>
</main></body></html>`;
}

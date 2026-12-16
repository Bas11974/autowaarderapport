import Link from "next/link";

/**
 * Zet [tekst](/pad) in platte tekst om naar interne links.
 * Alleen paden die met "/" beginnen worden een link; de rest blijft tekst.
 */
export function TekstMetLinks({ tekst }: { tekst: string }) {
  const delen: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let laatste = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(tekst)) !== null) {
    if (m.index > laatste) delen.push(tekst.slice(laatste, m.index));
    delen.push(
      <Link key={m.index} href={m[2]} className="underline underline-offset-2">
        {m[1]}
      </Link>,
    );
    laatste = re.lastIndex;
  }
  if (laatste < tekst.length) delen.push(tekst.slice(laatste));
  return <>{delen}</>;
}

/** Tekst zonder linkopmaak, voor plekken waar geen links kunnen (meta, keys). */
export function zonderLinks(tekst: string) {
  return tekst.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
}

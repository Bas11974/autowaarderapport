import Link from "next/link";

export default function LinkVerlopen() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14">
      <h1 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight">Deze link is verlopen</h1>
      <p className="mt-6 text-lg leading-relaxed">
        Deze link is verlopen of niet geldig. Vraag uw gratis autorapport opnieuw aan; u ontvangt dan een nieuwe link per e-mail.
      </p>
      <Link href="/dagwaarde-rapport" className="mt-8 inline-block rounded-md bg-ink px-6 py-3 font-semibold text-white">
        Vraag opnieuw aan
      </Link>
    </div>
  );
}

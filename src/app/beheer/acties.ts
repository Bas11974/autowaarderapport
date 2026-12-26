"use server";

import { logDossier } from "@/lib/dossier-log";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { boekbareDag, totaalPrijs } from "@/lib/afspraak-kalender";
import { afspraakOpId, maakAfspraak, verwijderAfspraak, werkAfspraakBij, type Afspraak, type AfspraakStatus } from "@/lib/afspraken";
import { adressenVan, adresVrij, ALLE_RECHTEN, alleGebruikers, bewaarGebruiker, gebruikerOpEmail, ROLLEN, verwijderGebruiker, vasteBeheerders, type Recht } from "@/lib/gebruikers";
import { mailAfspraakBevestigd, mailAfspraakIntern, mailFysiekAanvraag } from "@/lib/klantmails";
import { esc, layout, mailDossierIntern, mailKnop, stuurMail } from "@/lib/mail";
import { FASEN, NAAR_STATUS, prullenbak, type AanvraagSoort, type Fase } from "@/lib/overzicht";
import { aanbrengerOpId, alleVerzoeken, dossierOpId, maakNotitie, verwijderAanbrenger, verwijderDossier, werkAanbrengerBij, verwijderVerzoek, werkDossierBij, werkVerzoekBij, type DossierStatus, type VerzoekStatus } from "@/lib/opslag";
import { wachtOpBetaling } from "@/lib/moneybird";
import { zoekKenteken } from "@/lib/rdw";
import { basisprijsOpLocatie } from "@/lib/tarieven";
import { bepaalDoelgroep } from "@/lib/doelgroep";
import { bewaarSjabloon, herstelSjabloon, maakMail, sjabloonDef, VOORBEELD } from "@/lib/sjablonen";
import { PRODUCT_NAAM } from "@/lib/vragenlijst";
import { basisUrl, vereisRecht } from "@/lib/sessie";
import { isGeldigKentekenFormaat, normaliseerKenteken } from "@/lib/vehicle";

export type BeheerUitkomst = { status: "leeg" | "ok" | "fout"; melding?: string };
const tekst = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

// ---------- aanvragen: verslepen op het kanbanbord ----------

export async function verplaatsAanvraag(sleutel: string, fase: Fase): Promise<BeheerUitkomst> {
  await vereisRecht("aanvragen");
  const [soort, id] = sleutel.split(":") as [AanvraagSoort, string];
  const status = NAAR_STATUS[soort]?.[fase];
  if (!status) return { status: "fout", melding: "Deze aanvraag kan niet naar die kolom. Open de aanvraag om hem verder af te handelen." };
  if (soort === "afspraak") {
    const a = await afspraakOpId(id);
    if (!a) return { status: "fout", melding: "Afspraak niet gevonden." };
    if (status === "bevestigd" && (!a.datum || !a.tijd_van))
      return { status: "fout", melding: "Plan eerst een datum en tijd in en stuur de bevestiging vanuit de afspraak zelf." };
    await werkAfspraakBij(id, { status: status as AfspraakStatus });
  } else if (soort === "dossier") {
    await werkDossierBij(id, { status: status as DossierStatus });
    await logDossier(id, "status", `Op het bord verplaatst naar "${FASEN[fase]}"`);
  }
  else await werkVerzoekBij(id, { status: status as VerzoekStatus, ...(status === "geboekt" ? { geboekt_op: new Date().toISOString() } : {}) });
  revalidatePath("/beheer", "layout");
  return { status: "ok" };
}

// ---------- prullenbak ----------

/** Logboek: iemand bekijkt dit dossier. Binnen een half uur tellen we dezelfde persoon één keer. */
export async function logGeopendActie(id: string) {
  await vereisRecht("rapporten");
  if (/^[0-9a-f-]{36}$/i.test(String(id))) await logDossier(id, "geopend", "Dossier geopend", { dubbelNa: 30 });
}

/** Naar de prullenbak, terugzetten of (alleen vanuit de prullenbak) definitief verwijderen. Alleen voor beheerders. */
export async function prullenbakActie(sleutel: string, actie: "weggooien" | "terugzetten" | "definitief"): Promise<BeheerUitkomst> {
  const g = await vereisRecht("aanvragen");
  if (!g.rechten.includes("gebruikers")) return { status: "fout", melding: "Alleen een beheerder kan aanvragen verwijderen of terugzetten." };
  const [soort, id] = String(sleutel).split(":");
  if (!/^[0-9a-f-]{36}$/i.test(id ?? "") || !["afspraak", "dossier", "verzoek"].includes(soort)) return { status: "fout", melding: "Onbekende aanvraag." };
  try {
    if (actie === "definitief") {
      if (!(await prullenbak()).some((r) => r.sleutel === sleutel)) return { status: "fout", melding: "Deze aanvraag staat niet in de prullenbak." };
      if (soort === "afspraak") await verwijderAfspraak(id);
      else if (soort === "dossier") await verwijderDossier(id);
      else await verwijderVerzoek(id);
    } else if (actie === "weggooien" || actie === "terugzetten") {
      const w = actie === "weggooien" ? { verwijderd_op: new Date().toISOString(), verwijderd_door: g.email } : { verwijderd_op: null, verwijderd_door: null };
      if (soort === "afspraak") await werkAfspraakBij(id, w);
      else if (soort === "dossier") {
        await werkDossierBij(id, w);
        await logDossier(id, "prullenbak", actie === "weggooien" ? "Naar de prullenbak verplaatst" : "Teruggezet uit de prullenbak");
      }
      else await werkVerzoekBij(id, w);
    } else return { status: "fout", melding: "Onbekende actie." };
  } catch {
    return { status: "fout", melding: actie === "definitief" ? "Verwijderen lukte niet. Probeer het opnieuw." : "Dit lukte niet. Is 016_prullenbak.sql al uitgevoerd in Supabase?" };
  }
  console.log("[beheer] prullenbak", actie, soort, id, "door", g.email);
  revalidatePath("/beheer", "layout");
  return { status: "ok" };
}

// ---------- afspraak inplannen ----------

const TIJD = /^([01]\d|2[0-3]):[0-5]\d$/;

export async function bewaarAfspraak(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  const g = await vereisRecht("aanvragen");
  const a = await afspraakOpId(tekst(fd, "id"));
  if (!a) return { status: "fout", melding: "Afspraak niet gevonden." };
  if (a.verwijderd_op) return { status: "fout", melding: "Deze afspraak staat in de prullenbak. Zet hem eerst terug." };
  const actie = tekst(fd, "actie");
  const datum = tekst(fd, "datum") || null;
  const tijd_van = tekst(fd, "tijd_van") || null;
  const tijd_tot = tekst(fd, "tijd_tot") || null;
  if (datum && !/^\d{4}-\d{2}-\d{2}$/.test(datum)) return { status: "fout", melding: "Ongeldige datum." };
  if ((tijd_van && !TIJD.test(tijd_van)) || (tijd_tot && !TIJD.test(tijd_tot))) return { status: "fout", melding: "Vul tijden in als uu:mm." };
  if (tijd_van && tijd_tot && tijd_tot <= tijd_van) return { status: "fout", melding: "De eindtijd moet na de begintijd liggen." };
  const totaalTekst = tekst(fd, "totaal").replace(/[^\d,.]/g, "").replace(",", ".");
  const totaal = totaalTekst ? Math.round(Number(totaalTekst) * 100) / 100 : null;
  if (totaal !== null && !Number.isFinite(totaal)) return { status: "fout", melding: "Ongeldige prijs." };

  const statusGekozen = tekst(fd, "status") as AfspraakStatus;
  const wijziging: Partial<Afspraak> = {
    datum,
    tijd_van,
    tijd_tot,
    totaal,
    notities_intern: tekst(fd, "notities_intern") || null,
    eigenaar: tekst(fd, "eigenaar") || null,
    status: ["open", "aangevraagd", "bevestigd", "uitgevoerd", "geannuleerd"].includes(statusGekozen) ? statusGekozen : a.status,
  };
  // Is de datum of tijd verschoven, dan moeten de herinneringen opnieuw.
  if (datum !== a.datum || tijd_van !== a.tijd_van) Object.assign(wijziging, { herinnering_dag_op: null, herinnering_uur_op: null });

  if (actie === "bevestigen") {
    if (!datum || !tijd_van) return { status: "fout", melding: "Vul eerst de datum en de begintijd in." };
    Object.assign(wijziging, { status: "bevestigd", bevestigd_op: new Date().toISOString(), herinnering_dag_op: null, herinnering_uur_op: null, eigenaar: wijziging.eigenaar ?? g.email });
  }
  await werkAfspraakBij(a.id, wijziging);
  revalidatePath(`/beheer/afspraken/${a.id}`);
  revalidatePath("/beheer", "layout");

  if (actie === "bevestigen") {
    const m = await mailAfspraakBevestigd({ ...a, ...wijziging } as Afspraak);
    const r = await stuurMail(a.email, m.onderwerp, m.html, m.tekst);
    return r.verstuurd
      ? { status: "ok", melding: `Opgeslagen. De afspraakbevestiging is verstuurd naar ${a.email}. Herinneringen gaan automatisch een dag en drie uur van tevoren.` }
      : { status: "fout", melding: `Opgeslagen, maar de mail is niet verstuurd (${r.reden}).` };
  }
  return { status: "ok", melding: "Opgeslagen." };
}

/** Plannerlink opnieuw naar de klant sturen (als die nog geen datum heeft gekozen). */
export async function stuurPlannerOpnieuw(fd: FormData) {
  await vereisRecht("aanvragen");
  const a = await afspraakOpId(tekst(fd, "id"));
  if (!a) return;
  const m = await mailFysiekAanvraag(a.naam, { kenteken: a.voertuig.kenteken ?? "", merk: a.voertuig.merk, model: a.voertuig.model }, `${await basisUrl()}/afspraak/${a.token}`);
  const r = await stuurMail(a.email, m.onderwerp, m.html, m.tekst);
  redirect(`/beheer/afspraken/${a.id}?${r.verstuurd ? "verstuurd=1" : `mailfout=${encodeURIComponent(r.reden ?? "onbekend")}`}`);
}

/** Aanvraag aanmaken vanuit het beheer, bijvoorbeeld na een telefoontje. */
export async function maakAfspraakActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  await vereisRecht("aanvragen");
  const naam = tekst(fd, "naam");
  const email = tekst(fd, "email").toLowerCase();
  const telefoon = tekst(fd, "telefoon");
  const woonplaats = tekst(fd, "woonplaats");
  const kenteken = normaliseerKenteken(tekst(fd, "kenteken"));
  if (naam.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || telefoon.length < 8 || woonplaats.length < 2)
    return { status: "fout", melding: "Vul naam, e-mailadres, telefoonnummer en woonplaats in." };
  let voertuig: Afspraak["voertuig"] = { merk: tekst(fd, "merk") || "Onbekend", model: tekst(fd, "model"), bron: "handmatig" };
  if (kenteken && isGeldigKentekenFormaat(kenteken)) {
    const r = await zoekKenteken(kenteken).catch(() => null);
    voertuig =
      r?.status === "gevonden"
        ? { kenteken: r.vehicle.kentekenWeergave, merk: r.vehicle.merk, model: r.vehicle.model, bouwjaar: r.vehicle.bouwjaar, bron: "rdw", basisprijs: basisprijsOpLocatie(r.vehicle, bepaalDoelgroep(r.vehicle)) }
        : { ...voertuig, kenteken };
  }
  const a = await maakAfspraak({ naam, email, telefoon, woonplaats, voertuig });
  const plannen = tekst(fd, "vervolg") === "zelf";
  if (plannen) {
    // Direct zelf inplannen: geen plannerlink, meteen naar 'Te plannen'.
    const dag = boekbareDag(tekst(fd, "datum"), a.voertuig.basisprijs);
    await werkAfspraakBij(a.id, {
      status: "aangevraagd",
      aangevraagd_op: new Date().toISOString(),
      voorkeur_datum: dag?.datum ?? null,
      prijs: dag?.prijs ?? null,
      totaal: dag?.prijs != null ? totaalPrijs(dag.prijs, 0).totaal : null,
    });
  } else {
    const m = await mailFysiekAanvraag(naam, { kenteken: voertuig.kenteken ?? "", merk: voertuig.merk, model: voertuig.model }, `${await basisUrl()}/afspraak/${a.token}`);
    await stuurMail(email, m.onderwerp, m.html, m.tekst);
  }
  revalidatePath("/beheer", "layout");
  redirect(`/beheer/afspraken/${a.id}`);
}

// ---------- e-mailsjablonen ----------

export async function bewaarSjabloonActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  const g = await vereisRecht("emails");
  const sleutel = tekst(fd, "sleutel");
  const def = sjabloonDef(sleutel);
  if (!def) return { status: "fout", melding: "Onbekend sjabloon." };
  const onderwerp = tekst(fd, "onderwerp");
  const inhoud = String(fd.get("tekst") ?? "").replace(/\r\n/g, "\n").trim();
  if (onderwerp.length < 3 || inhoud.length < 10) return { status: "fout", melding: "Onderwerp en tekst mogen niet leeg zijn." };
  const missend = def.blokken.filter((b) => !new RegExp(`\\{\\{\\s*${b}\\s*\\}\\}`).test(inhoud));
  try {
    await bewaarSjabloon(sleutel, { onderwerp, tekst: inhoud }, g.email);
  } catch (e) {
    return { status: "fout", melding: `Opslaan mislukt: ${e instanceof Error ? e.message : e}. Is 015_beheer.sql al uitgevoerd in Supabase?` };
  }
  revalidatePath(`/beheer/emails/${sleutel}`);
  revalidatePath("/beheer/emails");
  return {
    status: "ok",
    melding: missend.length ? `Opgeslagen. Let op: ${missend.map((b) => `{{${b}}}`).join(" en ")} staat niet meer in de tekst, dus dat blok komt niet in de mail.` : "Opgeslagen. Nieuwe mails gebruiken deze tekst.",
  };
}

export async function herstelSjabloonActie(fd: FormData) {
  await vereisRecht("emails");
  const sleutel = tekst(fd, "sleutel");
  await herstelSjabloon(sleutel);
  revalidatePath("/beheer/emails");
  redirect(`/beheer/emails/${sleutel}?hersteld=1`);
}

export async function testSjabloonActie(fd: FormData) {
  const g = await vereisRecht("emails");
  const sleutel = tekst(fd, "sleutel");
  const def = sjabloonDef(sleutel);
  if (!def) return;
  const blok = { html: `<p style="color:#46535e">[${"gegevens"}]</p>`, tekst: "[gegevens]" };
  const m = await maakMail(sleutel, VOORBEELD, { gegevens: blok, knop: { html: mailKnop("https://autowaarderapport.nl", "Knop"), tekst: "[knop]" } });
  await stuurMail(g.email, `[Test] ${m.onderwerp}`, m.html, m.tekst);
  redirect(`/beheer/emails/${sleutel}?test=1`);
}

// ---------- gebruikers ----------

export async function bewaarGebruikerActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  const ik = await vereisRecht("gebruikers");
  const email = tekst(fd, "email").toLowerCase();
  const naam = tekst(fd, "naam");
  const rol = tekst(fd, "rol") in ROLLEN ? tekst(fd, "rol") : "eigen";
  if (!/^\S+@\S+\.\S+$/.test(email) || naam.length < 2) return { status: "fout", melding: "Vul een naam en een geldig e-mailadres in." };
  if (vasteBeheerders().includes(email)) return { status: "fout", melding: "Dit adres is een vaste beheerder (ingesteld in Vercel) en heeft altijd alle rechten." };
  const gekozen = fd.getAll("rechten").map(String).filter((r): r is Recht => (ALLE_RECHTEN as string[]).includes(r));
  // Een rol zonder aangevinkte rechten (nieuwe gebruiker) krijgt de standaardrechten van die rol.
  const rechten = gekozen.length || tekst(fd, "bestaand") ? gekozen : ROLLEN[rol].rechten;
  const actief = tekst(fd, "bestaand") ? fd.get("actief") === "ja" : true;
  if (email === ik.email && !rechten.includes("gebruikers")) return { status: "fout", melding: "U kunt uzelf het recht om gebruikers te beheren niet afnemen." };
  const extra = tekst(fd, "extra_email").toLowerCase();
  if (extra && (!/^\S+@\S+\.\S+$/.test(extra) || !(await adresVrij(extra, email)))) return { status: "fout", melding: "Het tweede e-mailadres is ongeldig of al in gebruik." };
  const oudExtra = (await alleGebruikers()).find((x) => x.email === email)?.extra_email ?? "";
  const nieuw = !(await gebruikerOpEmail(email)) && !tekst(fd, "bestaand");
  try {
    await bewaarGebruiker({ email, naam, rol, rechten, actief, ...(extra !== oudExtra ? { extra_email: extra || null } : {}) });
  } catch (e) {
    return { status: "fout", melding: `Opslaan mislukt: ${e instanceof Error ? e.message : e}. Zijn 015_beheer.sql en 017_extra_email.sql al uitgevoerd in Supabase?` };
  }
  if (nieuw) {
    const url = `${await basisUrl()}/beheer/inloggen`;
    await stuurMail(
      email,
      "U heeft toegang tot het beheer van AutoWaardeRapport",
      layout(
        "Welkom bij het beheer",
        `<p>Beste ${esc(naam)},</p><p>${esc(ik.naam)} heeft u toegang gegeven tot het beheer van AutoWaardeRapport. U logt in met een inloglink die we naar dit e-mailadres sturen; een wachtwoord is niet nodig.</p>${mailKnop(url, "Naar het beheer", true)}`,
      ),
      `${ik.naam} heeft u toegang gegeven tot het beheer van AutoWaardeRapport. Inloggen: ${url}`,
    );
  }
  revalidatePath("/beheer/gebruikers");
  return { status: "ok", melding: nieuw ? `${naam} is toegevoegd en heeft een uitnodiging per e-mail gekregen.` : "Opgeslagen." };
}

export async function verwijderGebruikerActie(fd: FormData) {
  const ik = await vereisRecht("gebruikers");
  const email = tekst(fd, "email");
  if (email !== ik.email && !vasteBeheerders().includes(email)) await verwijderGebruiker(email);
  revalidatePath("/beheer/gebruikers");
}

/** Eigen profiel: naam en tweede e-mailadres. Rol en rechten blijven zoals ze zijn. */
export async function bewaarProfielActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  const ik = await vereisRecht();
  const naam = tekst(fd, "naam");
  const extra = tekst(fd, "extra_email").toLowerCase();
  if (naam.length < 2) return { status: "fout", melding: "Vul uw naam in." };
  if (extra && !/^\S+@\S+\.\S+$/.test(extra)) return { status: "fout", melding: "Vul een geldig tweede e-mailadres in, of laat het leeg." };
  if (extra && !(await adresVrij(extra, ik.email))) return { status: "fout", melding: "Dit tweede e-mailadres is al in gebruik." };
  const gewijzigd = extra !== (ik.extra_email ?? "");
  try {
    await bewaarGebruiker({ email: ik.email, naam, rol: ik.rol, rechten: ik.rechten, actief: ik.actief, ...(gewijzigd ? { extra_email: extra || null } : {}) });
  } catch (e) {
    return { status: "fout", melding: `Opslaan mislukt: ${e instanceof Error ? e.message : e}. Is 017_extra_email.sql al uitgevoerd in Supabase?` };
  }
  if (gewijzigd) {
    // Melding naar het hoofdadres, zodat een wijziging door iemand anders opvalt.
    const t = extra ? `Het tweede e-mailadres van uw beheeraccount is gewijzigd in ${extra}. Inloglinks en meldingen gaan voortaan ook naar dat adres.` : "Het tweede e-mailadres van uw beheeraccount is verwijderd.";
    const slot = "Heeft u dit niet zelf gedaan? Neem dan direct contact op via info@autowaarderapport.nl.";
    await stuurMail(ik.email, "Uw beheerprofiel is gewijzigd", layout("Uw beheerprofiel is gewijzigd", `<p>${esc(t)}</p><p>${slot}</p>`), `${t}\n\n${slot}`);
  }
  revalidatePath("/beheer", "layout");
  return { status: "ok", melding: "Opgeslagen." };
}

/** Stuurt de interne melding van een aanvraag (opnieuw) naar de aangevinkte gebruikers, op al hun adressen. */
export async function stuurMeldingActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  const [soort, id] = tekst(fd, "sleutel").split(":");
  await vereisRecht(soort === "dossier" ? "rapporten" : "aanvragen");
  // Alleen bestaande, actieve gebruikers: het formulier kan geen andere adressen opgeven.
  const gekozen = fd.getAll("gebruikers").map(String);
  const gebruikers = (await alleGebruikers()).filter((g) => g.actief && gekozen.includes(g.email));
  if (!gebruikers.length) return { status: "fout", melding: "Kies minstens een ontvanger." };
  const basis = await basisUrl();
  let m: { onderwerp: string; html: string; tekst: string };
  if (soort === "afspraak") {
    const a = await afspraakOpId(id);
    if (!a || a.verwijderd_op) return { status: "fout", melding: "Afspraak niet gevonden." };
    m = await mailAfspraakIntern(a, `${basis}/beheer/afspraken/${a.id}`);
  } else if (soort === "dossier") {
    const d = await dossierOpId(id);
    if (!d || d.verwijderd_op || d.status === "open") return { status: "fout", melding: "Dit dossier is nog niet ingediend." };
    m = mailDossierIntern(PRODUCT_NAAM[d.product], `${d.voertuig.merk} ${d.voertuig.model}${d.voertuig.kenteken ? ` (${d.voertuig.kenteken})` : ""}`, d.email, `${basis}/beheer/dossiers/${d.id}`, wachtOpBetaling(d));
  } else return { status: "fout", melding: "Onbekende aanvraag." };
  const adressen = [...new Set(gebruikers.flatMap(adressenVan))];
  const uit = await Promise.all(adressen.map(async (adres) => ({ adres, r: await stuurMail(adres, m.onderwerp, m.html, m.tekst).catch(() => ({ verstuurd: false })) })));
  const mis = uit.filter((x) => !x.r.verstuurd).map((x) => x.adres);
  const goed = adressen.filter((x) => !mis.includes(x));
  if (soort === "dossier" && goed.length) await logDossier(id, "mail", `Interne melding gemaild naar ${goed.join(", ")}`);
  if (mis.length) return { status: "fout", melding: `Niet verstuurd naar ${mis.join(", ")}.${mis.length < adressen.length ? " Naar de andere adressen wel." : ""}` };
  return { status: "ok", melding: `Verstuurd naar ${adressen.join(", ")}.` };
}

// ---------- professionals ----------

const PROFESSIONAL_SOORTEN = ["Accountant", "Boekhouder", "Belastingadviseur", "Autodealer", "Anders"];

/** Gegevens en provisieafspraken op de klantenkaart van een professional. */
export async function bewaarProfessionalActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  await vereisRecht("instellingen");
  const a = await aanbrengerOpId(tekst(fd, "id")).catch(() => null);
  if (!a) return { status: "fout", melding: "Professional niet gevonden." };
  const kantoor = tekst(fd, "kantoor");
  const naam = tekst(fd, "naam");
  const soort = tekst(fd, "soort");
  const kvk = tekst(fd, "kvk").replace(/\s/g, "");
  const postcode = tekst(fd, "postcode").replace(/\s/g, "").toUpperCase();
  const provisieTekst = tekst(fd, "provisie_fysiek").replace(/[€\s]/g, "").replace(",", ".");
  const provisie = provisieTekst === "" ? null : Number(provisieTekst);
  if (kantoor.length < 2 || naam.length < 2) return { status: "fout", melding: "Vul de bedrijfsnaam en de contactpersoon in." };
  if (!PROFESSIONAL_SOORTEN.includes(soort)) return { status: "fout", melding: "Kies het soort professional." };
  if (kvk && !/^\d{8}$/.test(kvk)) return { status: "fout", melding: "Een KvK-nummer heeft 8 cijfers." };
  if (provisie !== null && !(provisie >= 0 && provisie <= 1000 && /^\d+(\.\d{1,2})?$/.test(provisieTekst))) return { status: "fout", melding: "Vul de provisie in als bedrag, bijvoorbeeld 10 of 12,50." };
  try {
    await werkAanbrengerBij(a.id, {
      kantoor,
      naam,
      soort,
      kvk: kvk || null,
      telefoon: tekst(fd, "telefoon").slice(0, 20) || null,
      straat: tekst(fd, "straat").slice(0, 120) || null,
      postcode: postcode.replace(/^(\d{4})([A-Z]{2})$/, "$1 $2").slice(0, 10) || null,
      plaats: tekst(fd, "plaats").slice(0, 80) || null,
      website: tekst(fd, "website").slice(0, 200) || null,
      btw_nummer: tekst(fd, "btw_nummer").slice(0, 20) || null,
      provisie_fysiek: provisie,
      provisie_afspraken: tekst(fd, "provisie_afspraken").slice(0, 4000) || null,
      actief: fd.get("actief") === "ja",
    });
  } catch {
    return { status: "fout", melding: "Opslaan lukte niet. Is 018_professionals.sql al uitgevoerd in Supabase?" };
  }
  revalidatePath("/beheer", "layout");
  return { status: "ok", melding: "Opgeslagen." };
}

export async function voegNotitieToeActie(_: BeheerUitkomst, fd: FormData): Promise<BeheerUitkomst> {
  const g = await vereisRecht("instellingen");
  const id = tekst(fd, "id");
  const notitie = tekst(fd, "tekst").slice(0, 4000);
  if (!notitie) return { status: "fout", melding: "Schrijf eerst een notitie." };
  try {
    await maakNotitie({ aanbrenger_id: id, auteur: g.naam, tekst: notitie });
  } catch {
    return { status: "fout", melding: "Opslaan lukte niet. Is 018_professionals.sql al uitgevoerd in Supabase?" };
  }
  revalidatePath(`/beheer/professionals/${id}`);
  return { status: "ok", melding: "Notitie toegevoegd." };
}

/** Prullenbak voor professionals. Definitief verwijderen kan alleen als er geen actieve aanvragen meer aan hangen. */
export async function professionalPrullenbakActie(id: string, actie: "weggooien" | "terugzetten" | "definitief"): Promise<BeheerUitkomst> {
  const g = await vereisRecht("instellingen");
  if (!g.rechten.includes("gebruikers")) return { status: "fout", melding: "Alleen een beheerder kan professionals verwijderen of terugzetten." };
  const a = await aanbrengerOpId(String(id)).catch(() => null);
  if (!a) return { status: "fout", melding: "Professional niet gevonden." };
  try {
    if (actie === "definitief") {
      if (!a.verwijderd_op) return { status: "fout", melding: "Deze professional staat niet in de prullenbak." };
      const actieveAanvragen = (await alleVerzoeken()).filter((v) => v.aanbrenger_id === a.id && !v.verwijderd_op).length;
      if (actieveAanvragen) return { status: "fout", melding: `Er ${actieveAanvragen === 1 ? "hangt nog 1 aanvraag" : `hangen nog ${actieveAanvragen} aanvragen`} aan deze professional. Verplaats die eerst naar de prullenbak.` };
      await verwijderAanbrenger(a.id);
    } else if (actie === "weggooien") await werkAanbrengerBij(a.id, { verwijderd_op: new Date().toISOString(), verwijderd_door: g.email });
    else if (actie === "terugzetten") await werkAanbrengerBij(a.id, { verwijderd_op: null, verwijderd_door: null });
    else return { status: "fout", melding: "Onbekende actie." };
  } catch {
    return { status: "fout", melding: "Dit lukte niet. Is 018_professionals.sql al uitgevoerd in Supabase?" };
  }
  console.log("[beheer] professional", actie, a.id, "door", g.email);
  revalidatePath("/beheer", "layout");
  return { status: "ok" };
}

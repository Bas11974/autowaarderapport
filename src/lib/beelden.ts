import type { StaticImageData } from "next/image";
import heroCoupe from "@/assets/beelden/hero-alfa-garage.jpg";
import mx5Steiger from "@/assets/beelden/mx5-steiger.jpg";
import fotoTelefoon from "@/assets/beelden/foto-telefoon.jpg";
import taxateurTablet from "@/assets/beelden/taxateur-tablet.jpg";
import youngtimerTouring from "@/assets/beelden/youngtimer-touring.jpg";
import bijtellingVolvo from "@/assets/beelden/bijtelling-volvo.jpg";
import w123Polder from "@/assets/beelden/w123-polder.jpg";
import greentimerLaadpaal from "@/assets/beelden/greentimer-laadpaal.jpg";
import keverBoerderij from "@/assets/beelden/kever-boerderij.jpg";
import dsLaan from "@/assets/beelden/ds-laan.jpg";
import camperZee from "@/assets/beelden/camper-zee.jpg";
import motorGracht from "@/assets/beelden/motor-gracht.jpg";
import bpmTransporter from "@/assets/beelden/bpm-transporter.jpg";
import garageCoupe from "@/assets/beelden/garage-coupe.jpg";
import portaalBureau from "@/assets/beelden/portaal-bureau.jpg";
import porscheGracht from "@/assets/beelden/porsche-gracht.jpg";
import defenderPolder from "@/assets/beelden/defender-polder.jpg";

/** positie = CSS object-position, voor bijsnijden in brede banners (standaard: midden). */
export type Beeld = { src: StaticImageData; alt: string; positie?: string };

export const BEELDEN = {
  hero: { src: heroCoupe, alt: "Gele klassieke Alfa Romeo coupé van opzij in een oude werkplaats" },
  rapporten: { src: mx5Steiger, alt: "Rode roadster op een steiger aan een Nederlands meer" },
  fotoTelefoon: { src: fotoTelefoon, alt: "Eigenaar fotografeert zijn klassieke cabriolet met een telefoon" },
  taxateur: { src: taxateurTablet, alt: "Handen van een taxateur met een tablet bij een klassieke auto" },
  youngtimer: { src: youngtimerTouring, alt: "Zakelijke rijder loopt langs zijn donkere stationwagon uit de jaren negentig" },
  bijtelling: { src: bijtellingVolvo, alt: "Ondernemer loopt in de schemering naar zijn youngtimer bij kantoor" },
  pseudoEindheffing: { src: w123Polder, alt: "Witte sedan uit de jaren tachtig op een klinkerweg in de polder" },
  greentimer: { src: greentimerLaadpaal, alt: "Elektrische hatchback aan een laadpaal in een woonstraat" },
  oldtimer: { src: keverBoerderij, alt: "Lichtblauwe klassieker voor een boerderij met rieten dak" },
  oldtimerAlt: { src: dsLaan, alt: "Donkergroene klassieker in een herfstlaan" },
  camper: { src: camperZee, alt: "Klassiek campervan in de duinen met de zee aan de horizon" },
  motor: { src: motorGracht, alt: "Klassieke motor met bruin zadel aan een Amsterdamse gracht" },
  bpm: { src: bpmTransporter, alt: "Klassieke coupé wordt van een autotransporter gereden" },
  garage: { src: garageCoupe, alt: "Groene klassieke coupé in een verzorgde privégarage" },
  portaal: { src: portaalBureau, alt: "Bureau met laptop, taxatierapport en autosleutel" },
  overOns: { src: porscheGracht, alt: "Rode klassieke sportwagen aan een gracht", positie: "center 88%" },
  polder: { src: defenderPolder, alt: "Groene terreinwagen op een landweg in de polder" },
} satisfies Record<string, Beeld>;

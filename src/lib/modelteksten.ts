/**
 * Extra inhoud per modelpagina, geschreven op basis van waar mensen op zoeken
 * (Google-zoeksuggesties: te koop, prijs, uitvoeringen, onderdelen, verzekeren, taxatie).
 * Alleen algemeen bekende feiten; geen prijzen. Prijzen komen uit de waardedatabase.
 */
export type ModelTekst = {
  /** Uitvoeringen en hoe die de waarde beïnvloeden. */
  uitvoeringen: [string, string][];
  /** Waar u op let bij kopen of verkopen. */
  kopen: string[];
  /** Eén alinea over verzekeren en taxeren, specifiek voor dit model. */
  verzekeren: string;
};

export const MODELTEKSTEN: Record<string, ModelTekst> = {
  "mercedes-benz/w123": {
    uitvoeringen: [
      ["Sedan", "Verreweg het meest gebouwd. De 200 D, 240 D en 300 D waren populair als taxi en zijn vaak met hoge kilometerstanden te vinden."],
      ["Stationwagen (T)", "Gewild bij liefhebbers en vaak meer waard dan een vergelijkbare sedan. De 300 TD is de bekendste."],
      ["Coupé (C)", "De 230 CE en 280 CE zijn het zeldzaamst en meestal het meest waard."],
      ["Benzine of diesel", "De 280 E en 280 CE met zescilinder benzinemotor liggen doorgaans hoger dan de diesels, al zijn goede 300 D's ook gezocht."],
    ],
    kopen: [
      "Controleer de wielkasten, dorpels, krikpunten en de onderkant van de voorruit op roest.",
      "Een complete onderhoudshistorie weegt zwaarder dan een lage kilometerstand.",
      "Kijk of het interieur origineel is; nieuwe bekleding verlaagt de waarde van een concoursauto.",
      "Vraag bij een ex-taxi naar de staat van motor en versnellingsbak.",
    ],
    verzekeren:
      "Een W123 is vaak meer waard dan de dagwaarde die een gewone autoverzekering hanteert. Met een taxatierapport volgens artikel 7:960 BW legt u de waarde vast, zodat u bij schade of diefstal niet hoeft te discussiëren. Rijdt u hem zakelijk als youngtimer, dan heeft u een taxatie nodig voor de bijtelling over de waarde in het economisch verkeer.",
  },
  "mercedes-benz/sl/r107": {
    uitvoeringen: [
      ["280 SL", "De zescilinder is de meest voorkomende SL in Nederland en een veelgekozen instapper."],
      ["350, 380 en 450 SL", "De V8's uit de eerste jaren. Amerikaanse importen hebben vaak minder vermogen en grote bumpers."],
      ["500 SL en 560 SL", "De laatste en sterkste versies, meestal het meest waard."],
      ["SLC", "De coupé met vier zitplaatsen. Lager in waarde dan de roadster, maar zeldzamer."],
    ],
    kopen: [
      "Is de hardtop aanwezig en in goede staat? Dat scheelt duidelijk in waarde.",
      "Controleer roest onder de kofferbakvloer, in de dorpels en rond de koplampen.",
      "Europese of Amerikaanse uitvoering: let op bumpers, verlichting en motorgegevens.",
      "Vraag naar de staat van de soft top en het mechanisme.",
    ],
    verzekeren:
      "De SL wordt bijna altijd verzekerd op een vaste waarde. Verzekeraars vragen daarvoor een taxatierapport dat iedere twee tot drie jaar wordt vernieuwd. Bij een gerestaureerde auto onderbouwt het rapport ook wat er is gedaan, zodat de verzekerde waarde daarop aansluit.",
  },
  "mercedes-benz/190/w201": {
    uitvoeringen: [
      ["190 en 190 E", "De vier-cilinders zijn het meest gebouwd en het betaalbaarst."],
      ["190 D en 190 D 2.5", "De diesels staan bekend om hun lange levensduur."],
      ["2.6 en 2.3", "De zescilinder 2.6 en de 2.3 zijn wat sportiever en hoger in waarde."],
      ["2.3-16 en 2.5-16", "De sportversies met Cosworth-cilinderkop. Dit zijn de verzamelobjecten van de reeks en liggen ver boven de gewone 190."],
    ],
    kopen: [
      "Controleer de wielkasten, de achterzijde van de dorpels en de kofferbak op roest.",
      "Een originele 2.3-16 of 2.5-16 met historie is veel meer waard dan een nagebouwde look-alike; laat de echtheid controleren.",
      "Let op een compleet onderhoudsboekje en de staat van het interieur.",
    ],
    verzekeren:
      "Veel 190's zijn inmiddels youngtimer of oldtimer. Voor een klassiekerverzekering met vaste waarde en voor zakelijk gebruik als youngtimer heeft u een taxatierapport nodig. Bij de 16-kleppers is een rapport vrijwel altijd verstandig, omdat de waarde ver boven de gewone dagwaarde ligt.",
  },
  "mercedes-benz/e-klasse/w124": {
    uitvoeringen: [
      ["Sedan", "De meest voorkomende uitvoering, van de 200 D tot de 300 E."],
      ["Stationwagen (T)", "Gewild als ruime youngtimer, vaak hoger in waarde dan de sedan."],
      ["Coupé en cabriolet", "De coupé (CE) en de cabriolet zijn het meest gezocht en liggen duidelijk hoger."],
      ["500 E / E 500", "De door Porsche mee ontwikkelde V8-sedan is de meest waardevolle W124."],
    ],
    kopen: [
      "Controleer de wielkasten, de krikpunten en de onderkant van de portieren op roest.",
      "Een complete historie en lage kilometerstand maken veel verschil, vooral bij coupé en cabrio.",
      "Bij de cabriolet: let op de werking van de kap en eventuele lekkages.",
    ],
    verzekeren:
      "De W124 is een veelgereden youngtimer, ook zakelijk. Voor de bijtelling betaalt u 35% over de waarde in het economisch verkeer; die onderbouwt u met een taxatierapport. Voor een verzekering op vaste waarde, zeker bij coupé, cabrio of 500 E, vraagt de verzekeraar ook een rapport.",
  },
  "porsche/911/g-model": {
    uitvoeringen: [
      ["911 SC (1978-1983)", "Veel voorkomend en robuust, een gewilde instap in de klassieke 911."],
      ["911 Carrera 3.2 (1984-1989)", "Het meest gezochte G-model. Vanaf 1987 met de G50-versnellingsbak, die extra waarde geeft."],
      ["Coupé, Targa en Cabriolet", "De coupé is doorgaans het meest waard, gevolgd door de cabriolet en de Targa."],
      ["Turbo (930)", "De 911 Turbo ligt duidelijk hoger dan de Carrera."],
    ],
    kopen: [
      "Matching numbers (originele motor en versnellingsbak) zijn bepalend voor de waarde.",
      "Laat de carrosserie controleren op roest en eerdere schade, vooral rond de wielkasten en de vloer.",
      "Vraag het Certificate of Authenticity van Porsche op voor uitvoering en kleur.",
      "Een complete onderhoudshistorie bij een specialist verhoogt de waarde.",
    ],
    verzekeren:
      "De waarde van een G-model ligt ver boven wat een gewone verzekering als dagwaarde aanhoudt. Met een taxatierapport volgens artikel 7:960 BW legt u de waarde vast. Omdat de markt voor klassieke 911's in beweging is, is een nieuw rapport elke twee jaar verstandig.",
  },
  "porsche/911/964": {
    uitvoeringen: [
      ["Carrera 2", "Achterwielaandrijving, de meest voorkomende 964."],
      ["Carrera 4", "De eerste 911 met vierwielaandrijving als standaardmodel."],
      ["Coupé, Targa, Cabriolet", "De coupé is doorgaans het meest gezocht."],
      ["Turbo en RS", "De Turbo en de Carrera RS zijn de meest waardevolle 964's."],
    ],
    kopen: [
      "Laat de motor controleren op olielekkage, een bekend aandachtspunt bij de 964.",
      "Matching numbers en het Certificate of Authenticity bepalen voor een groot deel de waarde.",
      "Let op de staat van de dubbele massaflywheel en de koppeling.",
    ],
    verzekeren:
      "Een 964 wordt vrijwel altijd op vaste waarde verzekerd. Het taxatierapport legt naast de waarde ook de uitvoering en de staat vast, wat bij schade de discussie met de verzekeraar voorkomt.",
  },
  "porsche/911/993": {
    uitvoeringen: [
      ["Carrera en Carrera 4", "De laatste luchtgekoelde 911 in de standaarduitvoering."],
      ["Carrera S en 4S", "Met de brede carrosserie van de Turbo, meer gezocht en hoger in waarde."],
      ["Targa met glazen dak", "De 993 Targa heeft een groot schuifdak van glas."],
      ["Turbo en GT2", "De meest waardevolle 993's."],
    ],
    kopen: [
      "Als laatste luchtgekoelde 911 is de 993 gewild; originaliteit en historie wegen zwaar.",
      "Controleer de werking van de Varioram-inlaat en eventuele olielekkage.",
      "Een handgeschakelde versie is doorgaans meer waard dan een Tiptronic.",
    ],
    verzekeren:
      "De waarde van een 993 is in de afgelopen jaren sterk veranderd. Een recent taxatierapport voorkomt dat u onderverzekerd bent. Voor een verzekering op vaste waarde volgens artikel 7:960 BW is een rapport nodig.",
  },
  "bmw/3-serie/e30": {
    uitvoeringen: [
      ["316, 318i en 320i", "De meest voorkomende E30's, betaalbaar en gewild als youngtimer."],
      ["325i", "De sportiefste zescilinder, duidelijk hoger in waarde."],
      ["Cabrio en Touring", "De cabriolet en de stationwagen (Touring) zijn gezocht."],
      ["M3", "De homologatie-M3 is de meest waardevolle E30, ver boven de andere versies."],
    ],
    kopen: [
      "Controleer de wielkasten, de achterste dorpels en de bodem van de kofferbak op roest.",
      "Een originele M3 of 325i heeft veel meer waarde dan een omgebouwde auto.",
      "Let op de staat van het interieur en eventuele aftermarket-aanpassingen.",
    ],
    verzekeren:
      "Een E30 is vaak meer waard dan de dagwaarde die een gewone verzekering hanteert. Met een taxatierapport legt u de waarde vast. Rijdt u hem zakelijk, dan heeft u voor de youngtimerregeling een WEV-taxatie nodig.",
  },
  "volkswagen/kever": {
    uitvoeringen: [
      ["1200 en 1300", "De meest gebouwde Kevers, nog altijd in groten getale in Nederland."],
      ["1302 en 1303", "Met MacPherson-voorwielophanging; de 1303 heeft een gebogen voorruit."],
      ["Cabriolet", "De Karmann-cabriolet is doorgaans het meest waard."],
      ["Vroege modellen", "Kevers met gedeelde achterruit (split) of ovale achterruit zijn zeldzaam en duidelijk duurder."],
    ],
    kopen: [
      "Controleer de bodemplaat, de dorpels en de onderkant van de spatborden op roest.",
      "Een originele, niet-gemodificeerde Kever is meer waard dan een custom-ombouw.",
      "Onderdelen zijn goed verkrijgbaar, dus de staat van de carrosserie weegt het zwaarst.",
    ],
    verzekeren:
      "Een Kever wordt vaak verzekerd via een klassiekerverzekering met vaste waarde. Daarvoor vraagt de verzekeraar een taxatierapport. Bij een gerestaureerde Kever legt het rapport ook vast wat er aan de auto is gedaan.",
  },
  "volvo/240": {
    uitvoeringen: [
      ["Sedan (242/244)", "De vierdeurs sedan en de zeldzamere tweedeurs."],
      ["Stationwagen (245)", "De bekendste 240 en het meest gezocht."],
      ["240 Turbo", "Sportievere uitvoering, duidelijk hoger in waarde."],
      ["Polar en Torslanda", "Speciale uitvoeringen uit de laatste jaren, populair bij liefhebbers."],
    ],
    kopen: [
      "Controleer de achterste wielkasten, de dorpels en de achterklep van de stationwagen op roest.",
      "Een complete onderhoudshistorie en originele staat verhogen de waarde.",
      "De 240 is technisch eenvoudig; de carrosserie bepaalt de prijs meer dan de kilometerstand.",
    ],
    verzekeren:
      "Veel 240's rijden als youngtimer of oldtimer. Voor een verzekering op vaste waarde en voor zakelijk gebruik heeft u een taxatierapport nodig. Voor de youngtimerregeling betaalt u bijtelling over de waarde in het economisch verkeer, die het rapport onderbouwt.",
  },
  "mazda/mx-5/na": {
    uitvoeringen: [
      ["1.6 (1989-1993)", "De eerste versie met klapkoplampen en 115 pk."],
      ["1.8 (1994-1997)", "Iets sterker en stijver; in Nederland ook veel als Miata ingevoerd."],
      ["Speciale edities", "Uitvoeringen met een beperkte oplage zijn hoger in waarde."],
      ["Hardtop", "Een originele hardtop geeft extra waarde."],
    ],
    kopen: [
      "Controleer de dorpels en de achterste wielkasten op roest, een bekend zwak punt.",
      "Let op de staat van de kap en de achterruit.",
      "Originele, niet-verlaagde exemplaren zijn het meest gezocht.",
    ],
    verzekeren:
      "De MX-5 NA is youngtimer en wordt steeds vaker verzekerd op vaste waarde. Een taxatierapport legt die waarde vast. Ook voor zakelijk gebruik heeft u een WEV-taxatie nodig.",
  },
  "land-rover/defender": {
    uitvoeringen: [
      ["90", "De korte wielbasis, gewild en vaak het meest gezocht."],
      ["110", "De lange wielbasis, als stationwagen of pick-up."],
      ["130", "De verlengde versie, meestal als dubbele cabine."],
      ["Motor", "Van de vroege benzine- en dieselmotoren tot de Td5 en de latere 2.2 en 2.4."],
    ],
    kopen: [
      "Controleer het chassis en de schotten op roest; dat bepaalt de waarde sterk.",
      "Grijs kenteken of personenauto: dat verschilt in belasting en waarde.",
      "Let op aanpassingen; een origineel exemplaar is meestal meer waard.",
    ],
    verzekeren:
      "Een Defender houdt zijn waarde goed vast en wordt vaak verzekerd op vaste waarde. Met een taxatierapport bent u bij schade of diefstal, die bij de Defender helaas veel voorkomt, niet afhankelijk van de dagwaarde.",
  },
  "honda/cb750/four": {
    uitvoeringen: [
      ["K0", "De eerste uitvoering uit 1969, het meest gezocht door verzamelaars."],
      ["K1 tot K6", "Latere uitvoeringen met kleine wijzigingen."],
      ["F1 en F2", "De Super Sport-versies uit de jaren zeventig."],
    ],
    kopen: [
      "Originele onderdelen, zoals de vier uitlaten, verhogen de waarde.",
      "Controleer of motornummer en framenummer overeenkomen.",
      "Een complete historie maakt veel verschil.",
    ],
    verzekeren:
      "Een klassieke CB750 wordt vaak verzekerd op vaste waarde. Met een taxatierapport legt u die waarde vast, zodat u bij schade of diefstal niet terugvalt op de dagwaarde.",
  },
  "bmw/r-80": {
    uitvoeringen: [
      ["R 80 en R 80 RT", "De toerversies, de RT met kuip."],
      ["R 80 G/S", "De eerste GS, de voorloper van alle latere BMW-adventurebikes en het meest gezocht."],
      ["R 80 GS (1987-1994)", "De opvolger met Paralever-achterbrug."],
    ],
    kopen: [
      "Een originele R 80 G/S is meer waard dan een ombouw.",
      "Controleer de cardanaandrijving en de staat van de boxermotor.",
      "Een onderhoudshistorie verhoogt de waarde.",
    ],
    verzekeren:
      "Een R 80, en zeker de G/S, is vaak meer waard dan de dagwaarde. Een taxatierapport legt de waarde vast voor een verzekering op vaste waarde.",
  },
  "kawasaki/z900/z1": {
    uitvoeringen: [
      ["Z1 (1972-1973)", "De eerste uitvoering, het meest gezocht door verzamelaars."],
      ["Z1A en Z1B", "Latere jaargangen met kleine wijzigingen."],
      ["Z900 (1976)", "De laatste versie voordat de Z1000 kwam."],
    ],
    kopen: [
      "Originaliteit is bepalend: originele tank, uitlaten en lak verhogen de waarde.",
      "Controleer of motornummer en framenummer overeenkomen.",
      "Een complete restauratie met documentatie maakt veel verschil.",
    ],
    verzekeren:
      "De Z1 is een gewilde klassieker met een waarde die ver boven de dagwaarde ligt. Met een taxatierapport verzekert u hem op vaste waarde.",
  },
  "triumph/bonneville/klassiek": {
    uitvoeringen: [
      ["T120 (1959-1975)", "De klassieke Bonneville met 650 cc, het meest gezocht."],
      ["T140 (1973-1988)", "De 750 cc-versie, betaalbaarder."],
      ["Speciale uitvoeringen", "Zoals de Silver Jubilee uit 1977."],
    ],
    kopen: [
      "Matching numbers en originele onderdelen bepalen de waarde.",
      "Let op olielekkage en de staat van de elektrische installatie.",
      "Een Britse of Amerikaanse uitvoering verschilt in stuur en tank.",
    ],
    verzekeren:
      "Een klassieke Bonneville wordt vaak verzekerd op vaste waarde. Een taxatierapport legt de waarde en de staat vast.",
  },
  "yamaha/xt500": {
    uitvoeringen: [
      ["Vroege modellen (1976-1980)", "Het meest gezocht, met de originele zilveren tank."],
      ["Latere modellen", "Tot 1989 gebouwd, iets betaalbaarder."],
    ],
    kopen: [
      "Originele onderdelen zijn zeldzaam; een complete XT500 is meer waard.",
      "Controleer het frame en de staat van de eencilindermotor.",
      "Een ombouw tot scrambler of café racer verlaagt de verzamelwaarde.",
    ],
    verzekeren:
      "De XT500 is een gewilde klassieker. Met een taxatierapport legt u de waarde vast voor een verzekering op vaste waarde.",
  },
  "volkswagen/transporter/t2": {
    uitvoeringen: [
      ["T2a (1967-1971)", "Met de lage voorbumper, het meest gezocht."],
      ["T2b (1972-1979)", "Met de hogere bumper en sterkere motoren."],
      ["Westfalia-camper", "Een originele Westfalia-inrichting verhoogt de waarde duidelijk."],
    ],
    kopen: [
      "Controleer de bodem, de dorpels en de onderkant van de schuifdeur op roest.",
      "Is de camperinrichting origineel of later ingebouwd?",
      "Veel T2's zijn geïmporteerd uit de VS of Brazilië; let op herkomst en bouwjaar.",
    ],
    verzekeren:
      "Een T2-camper is vaak veel meer waard dan de dagwaarde. Met een taxatierapport verzekert u hem op vaste waarde, inclusief de camperinrichting.",
  },
  "volkswagen/transporter/t3": {
    uitvoeringen: [
      ["Luchtgekoeld (tot 1982)", "De eerste T3's met luchtgekoelde boxermotor."],
      ["Watergekoeld (vanaf 1983)", "Met de Wasserboxer of dieselmotor."],
      ["Syncro", "De vierwielaangedreven T3 is het meest gezocht en het meest waard."],
      ["Westfalia Joker en California", "Originele camperuitvoeringen met hogere waarde."],
    ],
    kopen: [
      "Controleer de bodem, de wielkasten en de onderkant van de ramen op roest.",
      "Een Syncro of originele Westfalia is duidelijk meer waard.",
      "Let op de staat van de camperinrichting en het hefdak.",
    ],
    verzekeren:
      "Een T3-camper houdt zijn waarde goed vast. Met een taxatierapport verzekert u hem op vaste waarde, inclusief de inrichting.",
  },
  "volkswagen/transporter/t1": {
    uitvoeringen: [
      ["Bus en Kombi", "De standaarduitvoeringen."],
      ["Samba", "Met dakramen en schuifdak, het meest gezocht en het meest waard."],
      ["Westfalia-camper", "Originele campers uit deze periode zijn zeldzaam."],
    ],
    kopen: [
      "Een T1 is zeldzaam en duur; laat de echtheid en de staat controleren.",
      "Controleer de bodem en de dorpels zorgvuldig op roest en eerder laswerk.",
      "Documentatie van een restauratie verhoogt de waarde.",
    ],
    verzekeren:
      "Een T1, en zeker een Samba, heeft een hoge waarde. Een taxatierapport volgens artikel 7:960 BW is daarom vrijwel altijd nodig voor een passende verzekering.",
  },
};

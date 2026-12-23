/**
 * Merk/model/generatie-pagina's.
 * Selectie: bekende klassiekers en youngtimers die in Nederland veel worden getaxeerd.
 * Zodra de RDW-kopie draait: aantallen per generatie aanvullen en selectie uitbreiden op registratiecijfers.
 * Alle pagina's hebben status "concept" tot ze gecontroleerd zijn; `batch` bepaalt de volgorde van vrijgeven (zie publicatie.ts).
 */
export type Categorie = "auto" | "motor" | "camper";

/** Indeling van de modelpagina's in categorieën met een eigen overzicht (zie SEGMENTEN). */
export type Segment = "oldtimer" | "youngtimer" | "greentimer" | "klassieke-motor" | "klassieke-bedrijfswagen";

export type Generatie = {
  categorie: Categorie;
  merk: string;
  model: string;
  generatie?: string;
  vanaf: number;
  tot: number;
  carrosserie: string[];
  /** Eén of twee zinnen: wat deze generatie is. */
  kenmerk: string;
  /** Wat de waarde bij taxatie het sterkst bepaalt. */
  letOp: string[];
  batch: number;
  status: "concept" | "live";
  segment: Segment;
};

type Rij = [Categorie, string, string, string | undefined, number, number, string[], string, string[], number, Segment?];

const RIJEN: Rij[] = [
  // ───────── Auto's: batch 1 (meest gezocht / meest getaxeerd)
  ["auto", "Mercedes-Benz", "W123", undefined, 1976, 1986, ["sedan", "stationwagen (T)", "coupé (C)"],
    "De W123 is een van de meest gebouwde Mercedessen en geldt als bijna onverwoestbaar. Veel exemplaren reden lang als taxi of dieselwerkpaard.",
    ["Roest in wielkasten, dorpels en rond de voorruit", "Diesel of benzine, en welke motor", "Originele kleur en interieur", "Onderhoudshistorie en kilometerstand"], 1],
  ["auto", "Mercedes-Benz", "SL", "R107", 1971, 1989, ["cabriolet met hardtop"],
    "De R107 werd bijna twintig jaar gebouwd en is een van de bekendste klassieke cabrio's. De latere 500 SL en 560 SL zijn het meest gewild.",
    ["Motorversie (280 tot 560)", "Aanwezigheid en staat van de hardtop", "Roest onder de kofferbakvloer en in de dorpels", "Europese of Amerikaanse uitvoering"], 1],
  ["auto", "Mercedes-Benz", "190", "W201", 1982, 1993, ["sedan"],
    "De 190 was de eerste compacte Mercedes. De 2.3-16 en 2.5-16 met Cosworth-kop zijn de gezochte sportversies.",
    ["Sportversie of standaarduitvoering", "Roest rond de wielkasten en kofferbak", "Originaliteit van het interieur"], 1],
  ["auto", "Mercedes-Benz", "E-klasse", "W124", 1984, 1997, ["sedan", "stationwagen", "coupé", "cabriolet"],
    "De W124 staat bekend om zijn bouwkwaliteit. Coupé, cabriolet en de 500 E zijn het meest waard.",
    ["Carrosserievorm: cabrio en coupé liggen hoger", "Motor en uitvoering", "Kilometerstand en onderhoudsboekje"], 1],
  ["auto", "Porsche", "911", "G-model", 1973, 1989, ["coupé", "targa", "cabriolet"],
    "Het G-model is de 911 met de grote bumpers. De 3.2 Carrera uit de jaren tachtig is de meest gezochte versie.",
    ["Matching numbers motor en versnellingsbak", "Roest in de bodemplaat en rond de ramen", "Originele lak en documentatie", "Coupé, targa of cabrio"], 1],
  ["auto", "Porsche", "911", "964", 1989, 1994, ["coupé", "targa", "cabriolet"],
    "De 964 is technisch grotendeels vernieuwd ten opzichte van het G-model, met onder meer vierwielaandrijving bij de Carrera 4.",
    ["Carrera 2 of 4, en eventuele RS-uitvoering", "Lekkages van de motor", "Onderhoudshistorie bij een specialist"], 1],
  ["auto", "Porsche", "911", "993", 1993, 1998, ["coupé", "targa", "cabriolet"],
    "De 993 is de laatste luchtgekoelde 911 en daardoor zeer gewild.",
    ["Uitvoering (Carrera, 4S, Turbo)", "Volledige onderhoudshistorie", "Originele staat zonder aanpassingen"], 1],
  ["auto", "BMW", "3-serie", "E30", 1982, 1994, ["sedan", "touring", "coupé", "cabriolet"],
    "De E30 is een van de populairste youngtimers in Nederland. De M3 is een verzamelobject; de zescilinders zijn het meest gewild in het reguliere aanbod.",
    ["Vier- of zescilinder, of M3", "Roest in dorpels, wielkasten en achterpanel", "Ongeschonden en origineel, of aangepast"], 1],
  ["auto", "Volkswagen", "Kever", undefined, 1938, 2003, ["sedan", "cabriolet"],
    "De Kever is de bekendste oldtimer van Nederland. Vroege exemplaren met kleine achterruit en cabrio's zijn het meest waard.",
    ["Bouwjaar en ruitvorm", "Roest in bodemplaat en treeplanken", "Originaliteit van motor en interieur"], 1],
  ["auto", "Volvo", "240", undefined, 1974, 1993, ["sedan", "stationwagen"],
    "De 240 is een degelijke klassieker die in Nederland veel als zakelijke youngtimer wordt gereden.",
    ["Stationwagen ligt meestal hoger dan de sedan", "Roest rond achterklep en wielkasten", "Onderhoud en kilometerstand"], 1],
  ["auto", "Mazda", "MX-5", "NA", 1989, 1998, ["roadster"],
    "De eerste MX-5 met klapkoplampen is een betaalbare en geliefde klassieke roadster.",
    ["Roest in de dorpels", "Staat van de softtop", "Originele of aangepaste uitvoering"], 1],
  ["auto", "Land Rover", "Defender", undefined, 1983, 2016, ["90", "110", "130"],
    "De klassieke Defender is gewild bij zowel liefhebbers als zakelijke rijders.",
    ["Roest in het chassis en de schotten", "Motor (Td5, 200/300Tdi, TDCi)", "Wielbasis en uitvoering", "Aanpassingen en opbouw"], 1],

  // ───────── Auto's: batch 2
  ["auto", "Mercedes-Benz", "S-klasse", "W126", 1979, 1991, ["sedan", "coupé (SEC)"],
    "De W126 was ruim tien jaar het vlaggenschip van Mercedes. De coupé (SEC) is het meest gewild.",
    ["Coupé of sedan", "Motorversie", "Roest en onderhoudshistorie"], 2],
  ["auto", "Mercedes-Benz", "G-klasse", "W460/W463", 1979, 2018, ["kort", "lang", "cabriolet"],
    "De klassieke G-klasse houdt zijn waarde opvallend goed.",
    ["Vroege W460 of latere W463", "Roest en chassis", "Uitvoering en motor"], 2],
  ["auto", "Porsche", "944", undefined, 1982, 1991, ["coupé", "cabriolet"],
    "De 944 is een betaalbare instap in de klassieke Porsche-wereld. De Turbo en S2 zijn het meest gezocht.",
    ["Uitvoering (basis, S2, Turbo)", "Distributieriem vervangen", "Onderhoudshistorie"], 2],
  ["auto", "Porsche", "928", undefined, 1977, 1995, ["coupé"],
    "De 928 met V8 voorin was bedoeld als opvolger van de 911 en is nu een gewilde GT.",
    ["Onderhoudshistorie (duur onderhoud)", "Uitvoering (S, S4, GT, GTS)", "Werking van de elektronica"], 2],
  ["auto", "Porsche", "Boxster", "986", 1996, 2004, ["roadster"],
    "De eerste Boxster is een betaalbare youngtimer met middenmotor.",
    ["Onderhoud en eventuele motorrevisie", "Staat van de kap", "Uitvoering (2.5, 2.7, S)"], 2],
  ["auto", "BMW", "3-serie", "E36", 1990, 2000, ["sedan", "touring", "coupé", "cabriolet", "compact"],
    "De E36 is een betaalbare youngtimer. De M3 en de cabriolet zijn het meest gewild.",
    ["Uitvoering en motor", "Roest en achteras", "Originaliteit"], 2],
  ["auto", "BMW", "3-serie", "E46", 1998, 2006, ["sedan", "touring", "coupé", "cabriolet", "compact"],
    "De E46 komt nu in de youngtimerleeftijd. De M3 is al een verzamelobject.",
    ["M3 of reguliere versie", "Achterasbevestiging (bekend aandachtspunt)", "Onderhoudshistorie"], 2],
  ["auto", "BMW", "3-serie", "E90", 2005, 2013, ["sedan", "touring", "coupé", "cabriolet"],
    "De E90 is de jongste 3-serie die nu een youngtimer wordt. De M3 met V8 en de zescilinders zijn het meest gezocht.",
    ["Motor en onderhoudshistorie (distributieketting bij de N47-diesel)", "Veren, dempers en roest aan de achterklep", "M3 of reguliere versie"], 3, "youngtimer"],
  ["auto", "Volvo", "V70", "Tweede generatie", 2000, 2007, ["stationwagen", "XC70", "R"],
    "De tweede V70 is een duurloper met vaak een hoge kilometerstand. De V70 R en de XC70 zijn de meest bijzondere uitvoeringen.", ["Motor en onderhoudshistorie", "Kilometerstand", "Uitvoering (R, XC70, T5 of D5)"], 3, "youngtimer"],
  ["auto", "Mercedes-Benz", "C-klasse", "W203", 2000, 2007, ["sedan", "stationwagen", "sportcoupé"],
    "De tweede C-klasse is in Nederland nog ruim 20.000 keer op kenteken geregistreerd. Exemplaren na de modelvernieuwing van 2004 hebben de voorkeur.", ["Roest aan carrosserie en bodem", "Bouwjaar voor of na de modelvernieuwing van 2004", "Motor en onderhoudshistorie"], 3, "youngtimer"],
  ["auto", "Audi", "A4", "B7", 2004, 2008, ["sedan", "Avant", "cabriolet"],
    "De derde A4 bouwt voort op de B6. Alle B7's zijn oud genoeg voor de youngtimerregeling; de RS4 met 420 pk is het meest gezocht.", ["Olieverbruik 2.0 TFSI", "Onderhoud Multitronic-automaat", "Uitvoering (S4, RS4, cabriolet)"], 3, "youngtimer"],
  ["auto", "Renault", "Zoe", undefined, 2012, 2024, ["hatchback"],
    "De Zoe was jarenlang een van de meest verkochte elektrische auto's. De laatste exemplaren worden greentimers.", ["Accu (22, 41 of 52 kWh) en conditie", "Huuraccu of koopaccu", "Snelladen via CCS (vanaf 2019)"], 3, "greentimer"],
  ["auto", "Volkswagen", "ID.3", undefined, 2020, 2021, ["hatchback"],
    "De ID.3 is het eerste elektrische model op het MEB-platform. De eerste exemplaren uit 2020 zijn nu greentimers.", ["Accu (58 of 77 kWh) en conditie", "Softwareversie", "Uitvoering (1st, Pro, Pro S)"], 3, "greentimer"],
  ["auto", "Chevrolet", "C/K pick-up", "square body", 1973, 1987, ["pick-up"],
    "De hoekige derde generatie C/K, bij liefhebbers bekend als square body, is een van de populairste klassieke Amerikaanse pick-ups.", ["Roest aan cabinehoeken, dorpels, laadbak en chassis", "C of K, Stepside of Fleetside, uitrustingsniveau", "Originaliteit van motor en techniek"], 3, "klassieke-bedrijfswagen"],
  ["auto", "Chevrolet", "3100", undefined, 1947, 1959, ["pick-up", "panel van", "Suburban"],
    "De halftons pick-up van Chevrolet uit de Advance-Design- en Task Force-periode, in Nederland een gewilde Amerikaanse klassieker.", ["Roest aan chassis, cabine en laadbak", "Originaliteit van motor en techniek", "Kwaliteit van de restauratie"], 3, "klassieke-bedrijfswagen"],
  ["auto", "Hyundai", "Kona Electric", undefined, 2018, 2023, ["SUV"],
    "De eerste volledig elektrische compacte SUV in Europa en met ruim 18.000 exemplaren een van de meest voorkomende EV's in Nederland.", ["Accu (39,2 of 64 kWh) en conditie", "Terugroepactie accusysteem (bouwjaar 2018 tot 2020)", "Voor of na de facelift van 2021 (3-fase laden)"], 3, "greentimer"],
  ["auto", "Kia", "e-Niro", undefined, 2018, 2022, ["crossover"],
    "De e-Niro hielp de Niro in 2020 en 2021 aan de titel best verkochte auto van Nederland. De exemplaren uit 2021 en 2022 worden greentimers.", ["Accu (39,2 of 64 kWh) en conditie", "3-fase laden (vanaf modeljaar 2020)", "Terugroepactie accumanagement uitgevoerd"], 3, "greentimer"],
  ["auto", "Tesla", "Model 3", undefined, 2019, 2021, ["sedan"],
    "De Model 3 was in 2019 de best verkochte auto van Nederland. De eerste exemplaren zijn nu greentimers.", ["Accutype en conditie (State of Health)", "Uitvoering (SR+, Long Range, Performance)", "Afwerking en remschijven"], 3, "greentimer"],
  ["auto", "BMW", "5-serie", "E34", 1988, 1996, ["sedan", "touring"],
    "De E34 is een solide youngtimer; de M5 en de V8-versies zijn het meest gezocht.",
    ["Motor en uitvoering", "Roest", "Onderhoud"], 2],
  ["auto", "BMW", "5-serie", "E39", 1995, 2004, ["sedan", "touring"],
    "De E39 geldt als een van de beste 5-series. De M5 is gewild bij verzamelaars.",
    ["M5 of reguliere versie", "Onderhoud koelsysteem en ophanging", "Kilometerstand"], 2],
  ["auto", "BMW", "5-serie", "E60", 2003, 2010, ["sedan", "touring"],
    "De E60 met het omstreden Bangle-ontwerp is in zijn geheel een youngtimer. De M5 met V10 is de gezochtste.", ["Motor en onderhoudshistorie (distributieketting bij de 520d met N47)", "Werking van elektronica en iDrive", "Sedan of Touring, M Sport of M5"], 3, "youngtimer"],
  ["auto", "BMW", "Z3", undefined, 1995, 2002, ["roadster", "coupé"],
    "De Z3 is een betaalbare klassieke roadster. De M-versies en de coupé zijn het zeldzaamst.",
    ["Vier- of zescilinder, of M", "Staat van de kap", "Originaliteit"], 2],
  ["auto", "Volkswagen", "Golf", "Mk1", 1974, 1983, ["hatchback", "cabriolet"],
    "De eerste Golf, en vooral de GTI, is een icoon onder de jaren-zeventig hatchbacks.",
    ["GTI of standaarduitvoering", "Roest", "Originele staat"], 2],
  ["auto", "Volkswagen", "Golf", "Mk2", 1983, 1992, ["hatchback"],
    "De Golf 2 GTI en G60-varianten zijn gewilde youngtimers.",
    ["GTI, 16V of G60", "Roest", "Aanpassingen"], 2],
  ["auto", "Volvo", "940", undefined, 1990, 1998, ["sedan", "stationwagen"],
    "De 940 is de opvolger van de 240 en een betrouwbare youngtimer.",
    ["Stationwagen of sedan", "Turbo of atmosferisch", "Onderhoud"], 2],
  ["auto", "Volvo", "P1800", undefined, 1961, 1973, ["coupé", "shooting brake (ES)"],
    "De P1800 is een van de bekendste Zweedse klassiekers. De ES met glazen achterklep is apart gewild.",
    ["Roest", "Coupé of ES", "Restauratiekwaliteit"], 2],
  ["auto", "Citroën", "DS", undefined, 1955, 1975, ["sedan", "break", "cabriolet"],
    "De DS met hydropneumatische vering is een Frans icoon. Cabrio's zijn zeldzaam en het meest waard.",
    ["Staat van de hydrauliek", "Roest in de bodem", "Uitvoering (ID, DS, Pallas)"], 2],
  ["auto", "Citroën", "2CV", undefined, 1948, 1990, ["sedan"],
    "De 2CV is een betaalbare en geliefde klassieker met veel liefhebbers in Nederland.",
    ["Chassis gegalvaniseerd of origineel", "Roest", "Bijzondere uitvoeringen"], 2],
  ["auto", "Alfa Romeo", "GT", "Bertone (105)", 1963, 1977, ["coupé"],
    "De Giulia GT van Bertone is een van de mooiste klassieke Italiaanse coupés.",
    ["Uitvoering (1300 junior tot 2000 GTV)", "Roest", "Restauratiekwaliteit"], 2],
  ["auto", "Alfa Romeo", "Spider", "105/115", 1966, 1993, ["roadster"],
    "De Spider werd lang gebouwd. De vroege Duetto met ronde achterkant is het meest gewild.",
    ["Serie (Duetto, Kamm-tail, later)", "Roest", "Staat van de kap"], 2],
  ["auto", "Saab", "900", "Classic", 1978, 1993, ["hatchback", "sedan", "cabriolet"],
    "De klassieke 900 heeft een trouwe schare fans. Turbo en cabrio zijn het meest gezocht.",
    ["Turbo of niet", "Cabrio of dicht", "Roest en onderhoud"], 2],
  ["auto", "Jaguar", "E-type", undefined, 1961, 1975, ["coupé", "roadster", "2+2"],
    "De E-type is een van de bekendste klassieke sportwagens.",
    ["Serie 1, 2 of 3", "Matching numbers", "Restauratiekwaliteit en documentatie"], 2],
  ["auto", "Jaguar", "XJ", "Series", 1968, 1992, ["sedan", "coupé (XJ-C)"],
    "De klassieke XJ is een luxe sedan met een grote prijsrange afhankelijk van de staat.",
    ["Serie en motor (zes- of twaalfcilinder)", "Roest", "Onderhoud"], 2],
  ["auto", "Fiat", "500", "klassiek", 1957, 1975, ["sedan", "giardiniera"],
    "De klassieke Fiat 500 is klein, populair en goed te restaureren.",
    ["Restauratiekwaliteit", "Originaliteit", "Roest"], 2],
  ["auto", "Toyota", "Land Cruiser", "J40/J60/J70", 1960, 2024, ["SUV", "pick-up"],
    "Klassieke Land Cruisers worden steeds meer gezocht vanwege hun robuustheid.",
    ["Serie en motor", "Roest in het chassis", "Aanpassingen"], 2],
  ["auto", "Ford", "Mustang", "eerste generatie", 1964, 1973, ["coupé", "fastback", "cabriolet"],
    "De eerste Mustang is een van de meest geïmporteerde Amerikaanse klassiekers in Nederland.",
    ["Fastback, coupé of cabrio", "Motor (zes- of achtcilinder)", "Importhistorie en restauratie"], 2],
  ["auto", "Ford", "Escort", "Mk1/Mk2", 1968, 1980, ["sedan"],
    "De klassieke Escort, en vooral de RS-versies, is gewild bij rallyliefhebbers.",
    ["RS of standaard", "Originaliteit", "Roest"], 2],
  ["auto", "Opel", "Manta", "B", 1975, 1988, ["coupé", "CC"],
    "De Manta B is een cultklassieker. De GSi en i200 zijn het meest gezocht.",
    ["Uitvoering", "Roest", "Originaliteit"], 2],
  ["auto", "Opel", "GT", undefined, 1968, 1973, ["coupé"],
    "De Opel GT met klapkoplampen is een herkenbare klassieker.",
    ["Roest", "Motor (1.1 of 1.9)", "Restauratiekwaliteit"], 2],
  ["auto", "Peugeot", "205", "GTI", 1984, 1994, ["hatchback"],
    "De 205 GTI is een van de bekendste hot hatches en stijgt in waarde.",
    ["1.6 of 1.9", "Originaliteit (veel zijn aangepast)", "Roest en onderhoud"], 2],
  ["auto", "Lancia", "Fulvia", undefined, 1963, 1976, ["coupé", "sedan", "Zagato"],
    "De Fulvia Coupé is een elegante Italiaanse klassieker met rallyverleden.",
    ["Uitvoering (coupé, HF, Zagato)", "Roest", "Restauratiekwaliteit"], 2],
  ["auto", "MG", "B", undefined, 1962, 1980, ["roadster", "GT"],
    "De MGB is een van de meest verkochte Britse klassieke sportwagens.",
    ["Chroom- of rubberbumper", "Roadster of GT", "Roest"], 2],
  ["auto", "Triumph", "Spitfire", undefined, 1962, 1980, ["roadster"],
    "De Spitfire is een betaalbare Britse roadster.",
    ["Mark en motor", "Roest in chassis en dorpels", "Restauratie"], 2],
  ["auto", "Saab", "96", undefined, 1960, 1980, ["sedan"],
    "De Saab 96 is een eigenzinnige Zweedse klassieker met rallyhistorie.",
    ["Twee- of viertakt", "Roest", "Originaliteit"], 2],
  ["auto", "Toyota", "Celica", "A20/A30", 1970, 1977, ["coupé", "liftback"],
    "De eerste Celica is een gezochte Japanse klassieker.",
    ["Roest", "Uitvoering", "Originaliteit"], 2],
  ["auto", "Audi", "Quattro", "Ur-quattro", 1980, 1991, ["coupé"],
    "De Ur-quattro bracht vierwielaandrijving naar de rallysport en is een verzamelobject.",
    ["Motorversie (WR, MB, RR)", "Onderhoudshistorie", "Originaliteit"], 2],
  ["auto", "Renault", "4", undefined, 1961, 1992, ["hatchback", "F4/F6"],
    "De Renault 4 is een eenvoudige, populaire klassieker.",
    ["Roest in chassis", "Originaliteit", "Uitvoering"], 2],
  ["auto", "Volkswagen", "Corrado", undefined, 1988, 1995, ["coupé"],
    "De Corrado, vooral de VR6 en G60, is een gezochte youngtimer.",
    ["VR6 of G60", "Onderhoud", "Originaliteit"], 2],

  // ───────── Motoren
  ["motor", "Honda", "CB750", "Four", 1969, 1978, ["naked"],
    "De CB750 Four wordt vaak de eerste superbike genoemd.", ["Vroege 'sandcast' of later", "Originaliteit", "Uitlaatsysteem origineel"], 3, "klassieke-motor"],
  ["motor", "Honda", "VF 750", undefined, 1982, 2001, ["cruiser", "toer", "sport"],
    "Honda's eerste V4 voor de straat, als Magna, Sabre en Interceptor. De Magna kwam van 1994 tot 2003 terug.", ["Type en originaliteit", "Nokkenassen bij vroege V4's", "Onderhoudshistorie"], 3, "klassieke-motor"],
  ["motor", "Honda", "CBR 600 F", undefined, 1987, 2000, ["sport"],
    "De CBR 600 F zette in 1987 de standaard voor de 600-klasse en is een van de meest verkochte sportmotoren.", ["Generatie (PC19 tot PC35)", "Staat van de kuip", "Onderhoud en eventuele 25 kW-begrenzing"], 3, "klassieke-motor"],
  ["motor", "BMW", "R 80", undefined, 1977, 1995, ["toer", "G/S", "GS"],
    "De R 80 met boxermotor is betrouwbaar en populair, vooral de G/S.", ["Uitvoering (RT, G/S, GS)", "Onderhoud", "Originaliteit"], 1],
  ["motor", "BMW", "R 1100", undefined, 1993, 2001, ["RS", "GS", "R", "RT", "S"],
    "De R 1100 was de eerste BMW met de vierklepsboxer en Telelever. De GS en RT zijn de bekendste uitvoeringen.", ["Uitvoering (RS, GS, R, RT of S)", "Versnellingsbak en cardan", "Onderhoudshistorie en terugroepacties"], 3],
  ["motor", "Suzuki", "VS Intruder", undefined, 1985, 2005, ["chopper"],
    "De Intruder was de chopper van Suzuki: eerst als VS750, later als VS800 en VS1400.", ["Uitvoering (750, 800 of 1400)", "Origineel of verbouwd", "Onderbouwing kilometerstand"], 3],
  ["motor", "Kawasaki", "Z900", "Z1", 1972, 1976, ["naked"],
    "De Z1 is een van de meest gewilde Japanse klassieke motoren.", ["Originaliteit", "Matching numbers", "Restauratie"], 1],
  ["motor", "Triumph", "Bonneville", "klassiek", 1959, 1988, ["naked"],
    "De klassieke Bonneville is een Brits icoon.", ["Bouwjaar en uitvoering", "Originaliteit", "Restauratie"], 1],
  ["motor", "Yamaha", "XT500", undefined, 1976, 1989, ["enduro"],
    "De XT500 is een legendarische eencilinder enduro.", ["Originaliteit", "Staat van motor", "Bouwjaar"], 1],
  ["motor", "Harley-Davidson", "Sportster", undefined, 1957, 2022, ["cruiser"],
    "De Sportster is een van de langst gebouwde Harley-modellen.", ["Bouwjaar en motor (Ironhead of Evolution)", "Aanpassingen", "Onderhoud"], 2],
  ["motor", "Ducati", "900 SS", undefined, 1975, 1998, ["sport"],
    "De 900 SS is een klassieke Italiaanse sportmotor.", ["Bouwjaar (bevel- of riemaandrijving)", "Originaliteit", "Onderhoud"], 2],
  ["motor", "Moto Guzzi", "Le Mans", undefined, 1976, 1993, ["sport"],
    "De Le Mans is een gezochte Italiaanse klassieke sportmotor.", ["Serie", "Originaliteit", "Onderhoud"], 2],
  ["motor", "Honda", "CBX", undefined, 1978, 1982, ["naked", "toer"],
    "De CBX met zescilindermotor is een bijzondere Japanse klassieker.", ["Originaliteit", "Staat van de motor", "Bouwjaar"], 2],
  ["motor", "BMW", "R 100", undefined, 1976, 1996, ["RS", "RT", "GS"],
    "De R 100-familie omvat sportieve, toer- en terreinversies.", ["Uitvoering", "Originaliteit", "Onderhoud"], 2],

  ["auto", "Mini", "Classic", undefined, 1959, 2000, ["sedan", "cabriolet"],
    "De klassieke Mini van Alec Issigonis werd 41 jaar gebouwd. De Cooper en Cooper S zijn het meest gezocht.",
    ["Cooper, Cooper S of gewone Mini", "Roest in bodem en subframes", "Originaliteit"], 3],

  // ───────── Campers
  ["camper", "Volkswagen", "Transporter", "T2", 1967, 1979, ["camper", "bus"],
    "De T2 ('Bulli') is de bekendste klassieke camper.", ["Westfalia- of andere inbouw", "Roest", "Originaliteit van de inrichting"], 1],
  ["camper", "Volkswagen", "Transporter", "T3", 1979, 1992, ["camper", "bus", "Syncro"],
    "De T3 is een populaire camper; de Syncro met vierwielaandrijving is het meest gewild.", ["Syncro of niet", "Motor", "Staat van de inbouw"], 1],
  ["camper", "Volkswagen", "Transporter", "T1", 1950, 1967, ["bus", "samba", "camper"],
    "De T1 is de eerste Volkswagenbus en inmiddels een verzamelobject.", ["Uitvoering (Samba is het meest waard)", "Restauratiekwaliteit", "Originaliteit"], 1],
  ["camper", "Mercedes-Benz", "T1", "bus", 1977, 1995, ["bestelwagen", "bus", "camper", "open laadbak"],
    "De T1, ook wel Bremer Transporter, is van 1977 tot 1995 gebouwd en vaak omgebouwd tot camper.", ["Roest aan carrosserie en chassis", "Kwaliteit en staat van de ombouw", "Motor (207 D tot 410 D)"], 3, "klassieke-bedrijfswagen"],
  ["camper", "Volkswagen", "Transporter", "T4", 1990, 2003, ["camper", "bus"],
    "De T4 was de eerste Volkswagen-bus met de motor voorin. Als camper (California) en Multivan is hij populair.", ["Uitvoering (Transporter, Caravelle, Multivan of California)", "Roest aan raamframe, dorpels en schuifdeur", "Motor en onderhoud"], 3, "klassieke-bedrijfswagen"],
  ["camper", "Fiat", "Ducato", "eerste generatie", 1981, 1994, ["bestelwagen", "alkoof", "integraal", "halfintegraal"],
    "De eerste Ducato is de basis voor veel klassieke campers van onder meer Hymer.", ["Opbouwmerk en staat", "Vochtschade in de opbouw", "Motor"], 3, "klassieke-bedrijfswagen"],
];

/** Standaardsegment als een rij er geen opgeeft: motoren zijn klassieke motoren, auto's die na 2001 nog gebouwd werden youngtimers. */
function standaardSegment(categorie: Categorie, vanaf: number, tot: number): Segment {
  if (categorie === "motor") return "klassieke-motor";
  return tot > 2001 && vanaf >= 1990 ? "youngtimer" : "oldtimer";
}

export const GENERATIES: Generatie[] = RIJEN.map(([categorie, merk, model, generatie, vanaf, tot, carrosserie, kenmerk, letOp, batch, segment]) => ({
  categorie, merk, model, generatie, vanaf, tot, carrosserie, kenmerk, letOp, batch, status: "concept",
  segment: segment ?? standaardSegment(categorie, vanaf, tot),
}));

/** Overzichtspagina's per segment. Een overzicht verschijnt pas (en komt in de sitemap) vanaf MIN_PER_SEGMENT pagina's. */
export const MIN_PER_SEGMENT = 3;
export const SEGMENTEN: Record<Segment, { slug: string; titel: string; meervoud: string; intro: string }> = {
  oldtimer: { slug: "oldtimers", titel: "Oldtimers", meervoud: "oldtimers", intro: "Klassieke auto's van 25 jaar en ouder: geschiedenis, uitvoeringen, waar u op let bij aankoop en wat ze waard zijn." },
  youngtimer: { slug: "youngtimers", titel: "Youngtimers", meervoud: "youngtimers", intro: "Auto's die oud genoeg zijn voor de youngtimerregeling, gekozen op basis van RDW-registraties. Met geschiedenis, uitvoeringen en waarde." },
  greentimer: { slug: "greentimers", titel: "Greentimers", meervoud: "greentimers", intro: "Elektrische auto's van vijf jaar en ouder die in Nederland veel op kenteken staan. Met batterij, actieradius, uitvoeringen en waarde." },
  "klassieke-motor": { slug: "klassieke-motoren", titel: "Klassieke motoren", meervoud: "klassieke motoren", intro: "Motorfietsen van 25 jaar en ouder die in Nederland het meest op kenteken staan. Met geschiedenis, uitvoeringen en waarde." },
  "klassieke-bedrijfswagen": { slug: "klassieke-bedrijfswagens", titel: "Klassieke bedrijfswagens", meervoud: "klassieke bedrijfswagens", intro: "Bestelwagens, pick-ups, terreinwagens en vrachtwagens van 25 jaar en ouder die in Nederland nog op kenteken staan." },
};

export function generatiesVanSegment(segment: Segment) {
  return GENERATIES.filter((g) => g.segment === segment);
}

export function segmentOpSlug(slug: string): Segment | undefined {
  return (Object.keys(SEGMENTEN) as Segment[]).find((k) => SEGMENTEN[k].slug === slug);
}

export function zichtbareSegmenten(): Segment[] {
  return (Object.keys(SEGMENTEN) as Segment[]).filter((k) => generatiesVanSegment(k).length >= MIN_PER_SEGMENT);
}

export function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function pad(gen: Generatie) {
  const delen = [slugify(gen.merk), slugify(gen.model)];
  if (gen.generatie) delen.push(slugify(gen.generatie));
  return delen;
}

export function naam(gen: Generatie) {
  return [gen.merk, gen.model, gen.generatie].filter(Boolean).join(" ");
}

export function merken(categorie?: Categorie) {
  const set = new Map<string, Generatie[]>();
  for (const g of GENERATIES) {
    if (categorie && g.categorie !== categorie) continue;
    const k = slugify(g.merk);
    set.set(k, [...(set.get(k) ?? []), g]);
  }
  return set;
}

export function generatiesVanMerk(merkSlug: string) {
  return GENERATIES.filter((g) => slugify(g.merk) === merkSlug);
}

/**
 * Hoe een modelpagina in het RDW-register terug te vinden is: merk zoals de RDW het schrijft,
 * een patroon op de handelsbenaming en zo nodig eigen bouwjaren. Alleen voor modellen waar de
 * RDW-namen dat betrouwbaar toelaten (bij Mercedes-Benz W123, W124 en W126 is dat niet zo).
 */
/** merk: één RDW-merknaam of een lijst (de klassieke Mini staat bij de RDW onder Mini, Rover, Austin, Morris en Innocenti). */
/**
 * live: SoQL-voorwaarde op handelsbenaming om aantallen rechtstreeks bij de RDW op te halen (modellen jonger dan 15 jaar).
 * elektrisch: alleen volledig elektrische voertuigen (geen cilinders), voor modellen die de RDW onder één naam met hybride en benzine registreert.
 */
export const RDW_ZOEK: Record<string, { merk: string | string[]; patroon: string; vanaf?: number; tot?: number; live?: string; elektrisch?: boolean }> = {
  "mercedes-benz/w123": { merk: "MERCEDES-BENZ", patroon: "^(200|220|230|240|250|280|300)( ?(D|E|C|CE|CD|T|TD|TE))?$", vanaf: 1976, tot: 1984 },
  "mercedes-benz/e-klasse/w124": {
    merk: "MERCEDES-BENZ",
    patroon: "^((200|220|230|250|260|280|300|320|400|420|500) ?(D|E|C|CE|CD|T|TD|TE|DT)(-24)?|E ?(200|220|230|250|280|290|300|320|420|500))( |$)",
    vanaf: 1985,
    tot: 1995,
  },
  "mercedes-benz/s-klasse/w126": { merk: "MERCEDES-BENZ", patroon: "^(260|280|300|350|380|420|500|560) ?(SE|SEL|SEC|SD|SDL)( |$)", vanaf: 1980, tot: 1991 },
  "mini/classic": { merk: ["MINI", "ROVER", "AUSTIN", "MORRIS", "INNOCENTI"], patroon: "^(AUSTIN )?MINI( (1000|850|COOPER|MK ?I|MAYFAIR|CITY|SPRITE|CLUBMAN|MINOR|1\\.3)|$)", tot: 2000 },
  "mercedes-benz/sl/r107": { merk: "MERCEDES-BENZ", patroon: "^[0-9]{3} ?SLC?( |$)" },
  "mercedes-benz/190/w201": { merk: "MERCEDES-BENZ", patroon: "^190" },
  "mercedes-benz/g-klasse/w460-w463": { merk: "MERCEDES-BENZ", patroon: "^(G ?[0-9]{3}|[0-9]{3} ?G[DE]?)( |$)" },
  "porsche/911/g-model": { merk: "PORSCHE", patroon: "^911" },
  "porsche/911/964": { merk: "PORSCHE", patroon: "^(911|964)", vanaf: 1990, tot: 1993 },
  "porsche/911/993": { merk: "PORSCHE", patroon: "^(911|993)", vanaf: 1994 },
  "porsche/944": { merk: "PORSCHE", patroon: "^944" },
  "porsche/928": { merk: "PORSCHE", patroon: "^928" },
  "porsche/boxster/986": { merk: "PORSCHE", patroon: "BOXSTER|^986" },
  "bmw/3-serie/e30": { merk: "BMW", patroon: "^(3[12][0-9]|M3|3ER)", tot: 1990 },
  "bmw/3-serie/e36": { merk: "BMW", patroon: "^(3[12][0-9]|M3|3ER)", vanaf: 1991, tot: 1997 },
  "bmw/3-serie/e46": { merk: "BMW", patroon: "^(3[123][0-9]|M3|3ER)", vanaf: 1999, tot: 2004 },
  "bmw/3-serie/e90": { merk: "BMW", patroon: "^(3[123][0-9]|M3|3ER)", vanaf: 2005, tot: 2011 },
  "mercedes-benz/t1/bus": { merk: "MERCEDES-BENZ", patroon: "^[234](07|08|09|10) ?D?( ?-?[A-Z]{1,3})?( KAMPEERAUTO)?$", vanaf: 1977, tot: 1996 },
  "volkswagen/transporter/t4": { merk: "VOLKSWAGEN", patroon: "^(TRANSPORTER|CARAVELLE|MULTIVAN|CALIFORNIA|7D|70)", vanaf: 1990, tot: 2003 },
  "fiat/ducato/eerste-generatie": { merk: "FIAT", patroon: "^(280|290|DUCATO|TALENTO)", vanaf: 1981, tot: 1994 },
  "honda/cb750/four": { merk: "HONDA", patroon: "^CB ?750( ?(FOUR|K[0-9]?|F[0-9]?|A|C))?$", vanaf: 1969, tot: 1978, live: "handelsbenaming like 'CB%750%'" },
  "mercedes-benz/c-klasse/w203": { merk: "MERCEDES-BENZ", patroon: "^C [0-9]{3}", vanaf: 2000, tot: 2007 },
  "volvo/v70/tweede-generatie": { merk: "VOLVO", patroon: "^(VOLVO )?V70", vanaf: 2000, tot: 2007 },
  "honda/vf-750": { merk: "HONDA", patroon: "^VF ?7[05]0", vanaf: 1982, tot: 2001, live: "handelsbenaming like 'VF 7%' OR handelsbenaming like 'VF7%'" },
  "honda/cbr-600-f": { merk: "HONDA", patroon: "^(CBR ?600 ?F.*|CBR 600|PC ?(19|23|25|31|35)( .*)?)$", vanaf: 1987, tot: 2000, live: "handelsbenaming like '%CBR%600%'" },
  "audi/a4/b7": { merk: "AUDI", patroon: "^(AUDI +)?(A4|S4|RS ?4)( (AVANT|CABRIO|CABRIOLET|QUATTRO).*)?$", vanaf: 2005, tot: 2007 },
  "renault/zoe": { merk: "RENAULT", patroon: "^ZOE$", vanaf: 2012, tot: 2024, live: "handelsbenaming='ZOE'" },
  "volkswagen/id-3": { merk: "VOLKSWAGEN", patroon: "^ID\\.? ?3", vanaf: 2020, tot: 2021, live: "handelsbenaming like 'ID.3%' OR handelsbenaming like 'ID3%' OR handelsbenaming like 'ID 3%'" },
  "chevrolet/c-k-pick-up/square-body": { merk: "CHEVROLET", patroon: "^(C ?[123]0|K ?[123]0|C[CK] ?[0-9]|SILVERADO|SCOTTSDALE|CHEYENNE|CUSTOM DE ?LUXE|PICK[ -]?UP)", vanaf: 1973, tot: 1987, live: "(handelsbenaming like 'C10%' OR handelsbenaming like 'C 10%' OR handelsbenaming like 'C20%' OR handelsbenaming like 'C 20%' OR handelsbenaming like 'C30%' OR handelsbenaming like 'C 30%' OR handelsbenaming like 'K10%' OR handelsbenaming like 'K 10%' OR handelsbenaming like 'K20%' OR handelsbenaming like 'K 20%' OR handelsbenaming like 'K30%' OR handelsbenaming like 'K 30%' OR handelsbenaming like 'CC%' OR handelsbenaming like 'CK%' OR handelsbenaming like '%SILVERADO%' OR handelsbenaming like '%SCOTTSDALE%' OR handelsbenaming like '%CHEYENNE%' OR handelsbenaming like '%CUSTOM DELUXE%' OR handelsbenaming like 'PICK%UP%' OR handelsbenaming like 'PICKUP%') AND handelsbenaming not like '%SUBURBAN%' AND handelsbenaming not like '%BLAZER%'" },
  "chevrolet/3100": { merk: "CHEVROLET", patroon: "(^|[^0-9])(3100|3200|3600)([^0-9]|$)|THRIFT ?MASTER|LOADMASTER", vanaf: 1947, tot: 1959, live: "handelsbenaming like '%3100%' OR handelsbenaming like '%3200%' OR handelsbenaming like '%3600%' OR handelsbenaming like '%THRIFT%' OR handelsbenaming like '%LOADMASTER%'" },
  "hyundai/kona-electric": { merk: "HYUNDAI", patroon: "^(KONA|KONA, ?KAUAI)( ELECTRIC| EV)?$", vanaf: 2018, tot: 2023, elektrisch: true, live: "upper(handelsbenaming) like '%KONA%' AND (typegoedkeuringsnummer like 'e4*2007/46*1259%' OR typegoedkeuringsnummer like 'e4*2007/46*1522%')" },
  "kia/e-niro": { merk: "KIA", patroon: "^(E-)?NIRO( EV.*)?$", vanaf: 2018, tot: 2022, elektrisch: true, live: "handelsbenaming in('NIRO','E-NIRO','NIRO EV 64 KWH') AND typegoedkeuringsnummer like 'e4*2007/46*1139%'" },
  "tesla/model-3": { merk: "TESLA", patroon: "^MODEL 3$", vanaf: 2019, tot: 2021, live: "handelsbenaming='MODEL 3'" },
  "bmw/r-1100": { merk: "BMW", patroon: "^R ?1100", vanaf: 1993, tot: 2001, live: "handelsbenaming like 'R1100%' OR handelsbenaming like 'R 1100%'" },
  "suzuki/vs-intruder": { merk: "SUZUKI", patroon: "^(VS ?(6|7|8|14)[0-9]{2}|INTRUDER$|VS5[12][A-Z])", vanaf: 1985, tot: 2005, live: "handelsbenaming like 'VS%' OR handelsbenaming='INTRUDER'" },
  "bmw/5-serie/e34": { merk: "BMW", patroon: "^(5[123][0-9]|M5|5ER)", tot: 1995 },
  "bmw/5-serie/e39": { merk: "BMW", patroon: "^(5[234][0-9]|M5|5ER)", vanaf: 1996, tot: 2003 },
  "bmw/5-serie/e60": { merk: "BMW", patroon: "^(5[234][0-9]|M5|5ER|5 SERIES)", vanaf: 2004, tot: 2010 },
  "bmw/z3": { merk: "BMW", patroon: "Z3|Z REIHE|M ROADSTER|M COUPE" },
  "volkswagen/kever": { merk: "VOLKSWAGEN", patroon: "KEVER|^11[13][0-9]{3}$|^1[2-5]0[0-3]( |$)", tot: 1985 },
  "volkswagen/golf/mk1": { merk: "VOLKSWAGEN", patroon: "GOLF", tot: 1983 },
  "volkswagen/golf/mk2": { merk: "VOLKSWAGEN", patroon: "GOLF", vanaf: 1984 },
  "volkswagen/corrado": { merk: "VOLKSWAGEN", patroon: "CORRADO" },
  "volvo/240": { merk: "VOLVO", patroon: "^24[0-5]" },
  "volvo/940": { merk: "VOLVO", patroon: "^940" },
  "volvo/p1800": { merk: "VOLVO", patroon: "1800" },
  "mazda/mx-5/na": { merk: "MAZDA", patroon: "MX-5", tot: 1997 },
  "land-rover/defender": { merk: "LAND ROVER", patroon: "DEFENDER|^(90|110|130)$" },
  "citroen/ds": { merk: "CITROEN", patroon: "^(DS|ID|D SPECIAL|D SUPER|D16|D21)" },
  "citroen/2cv": { merk: "CITROEN", patroon: "2 ?CV" },
  "alfa-romeo/gt/bertone-105": { merk: "ALFA ROMEO", patroon: "GT(V| JUNIOR| [0-9])|^[0-9]{4} ?GTV" },
  "alfa-romeo/spider/105-115": { merk: "ALFA ROMEO", patroon: "SPIDER" },
  "saab/900/classic": { merk: "SAAB", patroon: "^900" },
  "saab/96": { merk: "SAAB", patroon: "^96" },
  "jaguar/e-type": { merk: "JAGUAR", patroon: "E.?TYPE" },
  "jaguar/xj/series": { merk: "JAGUAR", patroon: "^XJ ?(6|12)|SOVEREIGN" },
  "fiat/500/klassiek": { merk: "FIAT", patroon: "^(NUOVA )?500" },
  "toyota/land-cruiser/j40-j60-j70": { merk: "TOYOTA", patroon: "LAND ?CRUISER", tot: 1996 },
  "toyota/celica/a20-a30": { merk: "TOYOTA", patroon: "CELICA" },
  "ford/mustang/eerste-generatie": { merk: "FORD", patroon: "MUSTANG" },
  "ford/escort/mk1-mk2": { merk: "FORD", patroon: "ESCORT" },
  "opel/manta/b": { merk: "OPEL", patroon: "MANTA" },
  "opel/gt": { merk: "OPEL", patroon: "^GT( |$)" },
  "peugeot/205/gti": { merk: "PEUGEOT", patroon: "205 (GTI|CTI)" },
  "lancia/fulvia": { merk: "LANCIA", patroon: "FULVIA" },
  "mg/b": { merk: "MG", patroon: "^(MG ?)?B( |$|GT|\\.|TOURER)|^MGB" },
  "triumph/spitfire": { merk: "TRIUMPH", patroon: "SPITFIRE" },
  "audi/quattro/ur-quattro": { merk: "AUDI", patroon: "^(AUDI )?QUATTRO" },
  "renault/4": { merk: "RENAULT", patroon: "^R? ?4( ?(GTL|TL|L|F4|F6))?$" },
};

/** Nederlands meervoud van een modelnaam: Kevers, Spiders, maar 2CV's, MX-5's, Fiat 500's en Panda's. */
export function meervoudModel(n: string) {
  if (/[A-Z]S$/.test(n)) return `${n}'en`;
  return /[aiouyAIOUY0-9]$|[A-Z]{2}$/.test(n) ? `${n}'s` : `${n}s`;
}

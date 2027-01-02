/**
 * articleMeta.ts
 *
 * Lightweight article metadata registry for articles that use ArticleTemplate.
 * Each entry requires only 4 fields; all OG / Twitter meta tags are auto-derived.
 *
 * When to use this file vs shared/seo.ts:
 *   - NEW articles using ArticleTemplate  → add a minimal entry here.
 *   - Existing articles / custom layouts  → seo.ts entries take priority and
 *     continue to work exactly as before.
 *
 * The full SEO data object is built automatically by buildSEOFromArticleMeta(),
 * which is used by:
 *   1. The SeoMeta client-side component  (for meta tag injection in the browser)
 *   2. scripts/generate-seo-pages.ts      (for static pre-rendered HTML)
 *   3. server/index.ts                    (for server-side injection on every request)
 */

const SITE_BASE = "https://novitalas.org";
const BRAND_SUFFIX = " — Novi Talas";

export interface ArticleStaticMeta {
  path: string;
  title: string;
  seoTitle?: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  datePublished?: string;
  author?: string;
  section?: string;
  keywords?: string;
}

export function buildOgImageUrl(imageSrc: string): string {
  if (!imageSrc) return "";
  if (imageSrc.startsWith("http")) return imageSrc;
  return `${SITE_BASE}${imageSrc}`;
}

export function buildSEOFromArticleMeta(meta: ArticleStaticMeta) {
  const ogImage = buildOgImageUrl(meta.imageSrc);
  const ogUrl = `${SITE_BASE}${meta.path}`;
  const fullTitle = meta.seoTitle ?? `${meta.title}${BRAND_SUFFIX}`;
  return {
    title: fullTitle,
    description: meta.description,
    ogTitle: meta.title,
    ogDescription: meta.description,
    ogUrl,
    ogImage,
    twitterTitle: meta.title,
    twitterDescription: meta.description,
    twitterImage: ogImage,
    datePublished: meta.datePublished,
    author: meta.author,
    section: meta.section,
    keywords: meta.keywords,
  };
}

export const generateSEO = buildSEOFromArticleMeta;

export function buildJsonLd(meta: {
  title: string;
  description: string;
  ogUrl: string;
  ogImage: string;
  datePublished?: string;
  author?: string;
  section?: string;
}) {
  const jsonLd: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: meta.title,
    description: meta.description,
    ...(meta.ogImage ? { image: [meta.ogImage] } : {}),
    publisher: {
      "@type": "Organization",
      name: "Novi Talas",
      url: SITE_BASE,
      logo: { "@type": "ImageObject", url: `${SITE_BASE}/logo.svg` },
    },
    url: meta.ogUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": meta.ogUrl },
  };

  if (meta.author) {
    jsonLd["author"] = [{
      "@type": meta.author === "Novi Talas" ? "Organization" : "Person",
      name: meta.author,
      url: SITE_BASE,
    }];
  }
  if (meta.section) jsonLd["articleSection"] = meta.section;
  if (meta.datePublished) jsonLd["datePublished"] = `${meta.datePublished}T00:00:00+01:00`;
  return jsonLd;
}

export const articleMeta: ArticleStaticMeta[] = [
  {"title":"SAD upotrebile jednu od najrazornijih konvencionalnih bombi protiv Irana","seoTitle":"SAD upotrebile jednu od najrazornijih konvencionalnih bombi protiv Irana | Novi Talas","description":"Vašington i Izrael obnovili su zajedničke vojne napade na Iran, dok je Teheran uzvratio. Bliski istok ponovo je pred opasnošću od šireg rata.","imageSrc":"/news/sad-izrael-iran-2027.jpg","imageAlt":"AI ilustracija silueta dva vojna aviona iznad planinskog pejzaža i grada.","datePublished":"2027-01-02","author":"Novi Talas","section":"Geopolitika","path":"/geopolitika/sad-konvencionalna-bomba-protiv-irana","keywords":"Iran, SAD, Izrael, Bliski istok, Ormuski moreuz, geopolitika"},
  {"title":"2027: Svet sa sve manje rezervi","seoTitle":"2027: Svet sa sve manje rezervi | Novi Talas","description":"Globalna privreda mogla bi da ubrza rast, ali će ratovi, klimatski poremećaji i tehnološka transformacija istovremeno iskušavati sposobnost država da odgovore na nove krize.","imageSrc":"/news/global-outlook-2027.jpg","imageAlt":"Stilizovani globus u krhkoj ravnoteži na zategnutoj čeličnoj žici.","datePublished":"2027-01-02","author":"Novi Talas","section":"Geopolitika","path":"/geopolitika/2027-svet-sa-sve-manje-rezervi","keywords":"2027, globalni poredak, geopolitika, svetska privreda, veštačka inteligencija, klima, Srbija"},
  {"path":"/srbija/evropa-se-odrice-ruskog-gasa-gde-je-srbija","title":"Evropa se odriče ruskog gasa. Gde je Srbija?","seoTitle":"Evropa se odriče ruskog gasa. Gde je Srbija? | Novi Talas","description":"Zabrana uvoza ruskog tečnog prirodnog gasa u Evropsku uniju menja okolnosti u kojima će buduća vlada Srbije oblikovati odnose sa Briselom i Moskvom.","imageSrc":"/news/srbija-ruski-gas-2027.jpg","imageAlt":"Gasovod koji se račva u dva pravca kao simbol energetskih i spoljnopolitičkih izbora Srbije.","datePublished":"2027-01-01","author":"Novi Talas","section":"Srbija","keywords":"Srbija, ruski gas, LNG, Evropska unija, Gasprom, Dejan Šoškić, spoljnopolitička autonomija"},
  {"path":"/nasa-planeta/2027-godina-gubitka-kontrole-nad-ai","title":"2027: Godina u kojoj bi čovek mogao izgubiti kontrolu nad veštačkom inteligencijom","seoTitle":"2027: Godina u kojoj bi čovek mogao izgubiti kontrolu nad veštačkom inteligencijom | Novi Talas","description":"Direktor Microsoft AI upozorava na mogućnost ozbiljnog incidenta sa autonomnim sistemima, dok istovremeno predviđa izuzetne naučne i medicinske proboje.","imageSrc":"/news/ai-2027-gubitak-kontrole.jpg","imageAlt":"Futuristička sfera veštačke inteligencije širi svetlosnu mrežu izvan prozirnog okvira, dok je posmatra usamljena ljudska figura.","datePublished":"2026-12-31","author":"Novi Talas","section":"Naša planeta","keywords":"veštačka inteligencija, Mustafa Sulejman, Microsoft AI, 2027, autonomni AI agenti, bezbednost, medicina"},
  {"path":"/obavestajni-izvori/izraelski-obavestajni-podaci-kuba","title":"Izraelski obaveštajni podaci u pozadini američkog napada na Kubu","seoTitle":"Izraelski obaveštajni podaci u pozadini američkog napada na Kubu","description":"Reutersovo istraživanje o izraelskim obaveštajnim procenama predstavljenim Donaldu Trampu otvara pitanje pouzdanosti informacija na kojima se zasnivaju političke i vojne odluke.","imageSrc":"/news/izraelski-obavestajni-podaci-kuba.webp","imageAlt":"Konceptualna ilustracija obaveštajnog dosijea sa senkama američke i izraelske zastave i geografskom kartom Kube.","datePublished":"2026-12-30","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"Kuba, Izrael, SAD, Iran, Donald Tramp, Benjamin Netanjahu, obaveštajni podaci, Reuters"},
  {"path":"/geopolitika/svet-reaguje-na-napad-na-kubu","title":"Svet reaguje na napad na Kubu: Vašington sve usamljeniji","seoTitle":"Svet reaguje na napad na Kubu: Vašington sve usamljeniji | Novi Talas","description":"Međunarodne reakcije na američki napad na Kubu otvaraju pitanja suvereniteta, međunarodnog prava i budućnosti kolektivne bezbednosti.","imageSrc":"/news/kuba-medjunarodno-pravo-reakcije-sveta.webp","imageAlt":"Sala Saveta bezbednosti Ujedinjenih nacija u Njujorku, 6. septembra 2024. godine, arhivska fotografija.","datePublished":"2026-12-29","author":"Novi Talas","section":"Geopolitika","keywords":"Kuba, SAD, međunarodno pravo, Savet bezbednosti UN, diplomatske reakcije, Vašington"},
  {"path":"/geopolitika/sad-vojni-napad-na-kubu","title":"SAD izvršile direktan vojni napad na Kubu","seoTitle":"SAD izvršile direktan vojni napad na Kubu | Novi Talas","description":"Američko bombardovanje Havane otvorilo je novu međunarodnu krizu. Ujedinjene nacije pozvale su na obustavu neprijateljstava, poštovanje međunarodnog prava i sprečavanje dalje vojne eskalacije.","imageSrc":"/news/sad-vojni-napad-na-kubu.webp","imageAlt":"Crveno-crna grafička ilustracija aviona iznad obale Havane.","datePublished":"2026-12-29","author":"Novi Talas","section":"Geopolitika","keywords":"Kuba, SAD, Havana, Donald Tramp, Ujedinjene nacije, međunarodno pravo, Ženevske konvencije, Karibi"},
  {"path":"/geopolitika/kuba-pred-novom-vojnom-krizom","title":"Kuba pred novom vojnom krizom","seoTitle":"Kuba pred novom vojnom krizom | Novi Talas","description":"Američki ratni brod snimljen je nadomak kubanske obale, dok Pentagon, prema izveštajima američkih medija, razmatra mogućnost vojne operacije.","imageSrc":"/news/kuba-americki-brod.jpg","imageAlt":"Američki vojni brod USS Hershel „Woody“ Williams na Atlantiku 17. oktobra 2020. godine, arhivska fotografija.","datePublished":"2026-12-26","author":"Novi Talas","section":"Geopolitika","keywords":"Kuba, SAD, Pentagon, američka mornarica, Gvantanamo, Karibi"},
  {"path":"/srbija/srbija-novi-ekonomski-model","title":"Srbija pred novim ekonomskim modelom","seoTitle":"Srbija pred novim ekonomskim modelom | Novi Talas","description":"Bečki institut za međunarodne ekonomske studije predlaže promenu razvojne politike Srbije, sa snažnijim osloncem na domaću privredu, tehnološke inovacije i produktivnost.","imageSrc":"/news/srbija-novi-ekonomski-model.jpg","imageAlt":"Otvorena knjiga iz čijih stranica izrastaju krovovi fabričkih hala.","datePublished":"2026-12-25","author":"Novi Talas","section":"Srbija","keywords":"Srbija, ekonomski model, Bečki institut, domaća privreda, inovacije, produktivnost, razvojna banka"},
  {"path":"/nasa-planeta/ciklon-sobova","title":"Zašto se stotine sobova vrte u krug?","seoTitle":"Zašto se stotine sobova vrte u krug? | Novi Talas","description":"Zašto se stotine sobova kreću u gotovo savršenim krugovima? Nauka iza fascinantnog prirodnog fenomena poznatog kao ciklon sobova.","imageSrc":"/news/ciklon-sobova.jpg","imageAlt":"Umetnička rekonstrukcija stada sobova koje se kreće u kružnoj formaciji u snežnom arktičkom pejzažu.","datePublished":"2026-12-24","author":"Novi Talas","section":"Naša planeta","keywords":"sobovi, ciklon sobova, Arktik, priroda, narod Sami, kolektivno ponašanje životinja"},
  {"path":"/geopolitika/prva-zena-na-celu-ujedinjenih-nacija","title":"Prvi put u istoriji, žena na čelu Ujedinjenih nacija","seoTitle":"Prvi put u istoriji, žena na čelu Ujedinjenih nacija | Novi Talas","description":"Ketrin Polard iz Gvajane imenovana je za privremenu generalnu sekretarku Ujedinjenih nacija. Dužnost preuzima 1. januara 2027. godine.","imageSrc":"/news/catherine-pollard.jpg","imageAlt":"Ketrin Polard, diplomatkinja iz Gvajane i dugogodišnja zvaničnica Ujedinjenih nacija.","datePublished":"2026-12-24","author":"Novi Talas","section":"Geopolitika","keywords":"Ketrin Polard, Catherine Pollard, Ujedinjene nacije, UN, generalna sekretarka, Savet bezbednosti"},
  {"path":"/kultura/u-svetu-u-kojem-je-aristotel-poducavao-aleksandra","title":"U svetu u kojem je Aristotel podučavao Aleksandra","seoTitle":"U svetu u kojem je Aristotel podučavao Aleksandra","description":"Arheolozi su u antičkoj Miezi otkrili monumentalni mozaik iz četvrtog veka pre nove ere, na lokalitetu povezanom sa Aristotelom i Aleksandrom Makedonskim.","imageSrc":"/news/aristotel-aleksandar-mieza.webp","imageAlt":"Rimska staklena kameja plave boje sa portretom Aleksandra Makedonskog u lavljoj koži.","datePublished":"2026-12-24","author":"Novi Talas","section":"Kultura","keywords":"Aristotel, Aleksandar Makedonski, Mieza, Filip II, antička Makedonija, mozaik, arheologija"},
  {"path":"/kultura/od-kana-do-oskara-ben-imana","title":"Od Kana do Oskara: Ruandski film o nasleđu ćutanja","seoTitle":"Od Kana do Oskara: Ruandski film o nasleđu ćutanja | Novi Talas","description":"Posle Zlatne kamere u Kanu, debitantsko ostvarenje Marie-Clémentine Dusabejambo „Ben’Imana“ ušlo je u uži izbor za Oskara. Priča o životu posle genocida nad Tutsijima prerasta u intimnu studiju o granicama ljudskog praštanja.","imageSrc":"/news/ben-imana.jpg","datePublished":"2026-12-16","author":"Novi Talas","section":"Kultura","keywords":"Ben’Imana, Marie-Clémentine Dusabejambo, Ruanda, Zlatna kamera, Oskar, Kan"},
  {"path":"/geopolitika/vasington-novi-bezbednosni-poredak-evrope","title":"Vašington traži novi bezbednosni poredak Evrope","seoTitle":"Vašington traži novi bezbednosni poredak Evrope | Novi Talas","description":"Vašington povezuje bezbednosne garancije Ukrajini sa širim dogovorom o budućim odnosima Evrope i Rusije.","imageSrc":"/news/evropa-novi-bezbednosni-poredak.jpg","datePublished":"2026-12-22","author":"Novi Talas","section":"Geopolitika","keywords":"evropska bezbednost, Ukrajina, Rusija, SAD, NATO, Džared Kušner, geopolitika"},
  {"path":"/geopolitika/tramp-preti-seulu-povlacenjem-vojske","title":"Tramp preti Seulu povlačenjem američke vojske","seoTitle":"Tramp preti Seulu povlačenjem američke vojske | Novi Talas","description":"Predsednik SAD povezao je troškove vojnog prisustva u Južnoj Koreji s trgovinskim pregovorima, dok za 2027. najavljuje mogućnost susreta s Kim Džong Unom.","imageSrc":"/news/koreja-saveznistvo-na-niti.jpg","datePublished":"2026-12-19","author":"Novi Talas","section":"Geopolitika","keywords":"Južna Koreja, Sjedinjene Države, Donald Tramp, Kim Džong Un, Seul"},
  {"path":"/obavestajni-izvori/nemacka-nova-ovlascenja-tajnih-sluzbi","title":"Nemačke tajne službe dobijaju pravo da intervenišu","seoTitle":"Nemačke tajne službe dobijaju pravo da intervenišu | Novi Talas","description":"Reforma nemačkog obaveštajnog zakonodavstva donosi nova operativna ovlašćenja tajnim službama i otvara pitanje granica državne moći.","imageSrc":"/news/nemacka-obavestajne-sluzbe.jpg","datePublished":"2026-12-19","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"Nemačka, BND, BfV, Bundesrat, reforma obaveštajnih službi"},
  {"path":"/obavestajni-izvori/london-kraj-anonimnosti-na-ulicama","title":"London: Kraj anonimnosti na ulicama?","seoTitle":"London: Kraj anonimnosti na ulicama? | Novi Talas","description":"London uvodi fiksne kamere za prepoznavanje lica. Gde je granica između javne bezbednosti i prava građana na privatnost?","imageSrc":"/news/grad-koji-prepoznaje-svako-lice.jpg","datePublished":"2026-12-19","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"London, prepoznavanje lica, biometrijski nadzor, privatnost"},
  {"path":"/obavestajni-izvori/anatomija-digitalnog-kriminala-akira","title":"Udar na Akiru: Kako je digitalna ucena postala industrija","seoTitle":"Udar na Akiru: Međunarodna operacija protiv digitalnih ucena | Novi Talas","description":"Šta je operacija „Distopija“ oduzela mreži Akira, koliko su iznosile digitalne ucene i zašto istraga nije završena.","imageSrc":"/news/akira-digitalni-kriminal.jpg","datePublished":"2026-12-15","author":"Novi Talas","section":"Obaveštajni izvori"},
  {"path":"/kultura/leonid-sejka-potraga-za-izgubljenom-celinom","title":"Leonid Šejka, 56 godina kasnije: Šta je slikar video u odbačenim stvarima?","seoTitle":"Leonid Šejka, 56 godina kasnije: Šta je slikar video u odbačenim stvarima? | Novi Talas","description":"Na godišnjicu smrti jednog od pokretača Mediale, vraćamo se slikaru koji je odbačene predmete unosio u umetnost da bi pokazao veze koje u svakodnevnom životu više ne primećujemo.","imageSrc":"/news/leonid-sejka.jpg","datePublished":"2026-12-15","author":"Novi Talas","section":"Kultura"},
  {"path":"/geopolitika/g20-svet-izmedju-saradnje-i-suparnistva","title":"Tramp je objavio deklaraciju G20. Brazil je rekao ne.","seoTitle":"Tramp je objavio deklaraciju G20. Brazil je rekao ne. | Novi Talas","description":"Bela kuća objavila je završni tekst koji Brazil nije podržao. U njemu se poziva na sigurnije snabdevanje energijom, ali svaka članica zadržava pravo da bira sopstvene izvore.","imageSrc":"/news/g20-samit-2026.jpg","datePublished":"2026-12-15","author":"Novi Talas","section":"Geopolitika"},
  {"path":"/obavestajni-izvori/baric-u-svetskim-medijima","title":"Barič u svetskim medijima: Šta su novinari zaista otkrili?","description":"Razgovori BBC-ja i Financial Timesa sa sindikalnim poverenikom „Prve iskre“ ponovo otvaraju pitanje skladišnih kapaciteta fabrike. Iako je katastrofa u kojoj je poginulo 14 ljudi privukla pažnju vodećih svetskih medija, uzrok eksplozija još nije javno utvrđen.","imageSrc":"/news/baric-arhivska-2015.jpg","datePublished":"2026-12-14","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"Barič, Prva iskra, međunarodni mediji, BBC, Financial Times, skladišni kapaciteti"},
  {"path":"/obavestajni-izvori/baric-evropski-talas-sabotaza","title":"Barič i evropski talas sabotaža: Ima li osnova za poređenje?","seoTitle":"Barič i evropski talas sabotaža: Šta pokazuju dokazi? | Novi Talas","description":"Šta je potvrđeno o tragediji u Bariču, šta znamo o ranijim nesrećama u „Prvoj iskri“ i šta evropski slučajevi mogu da objasne.","imageSrc":"/news/baric-eksplozija.jpg","datePublished":"2026-12-12","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"Barič, Prva iskra, eksplozija, sindikat, bezbednost, sabotaža"},
  {"title":"Mastilo i moć: Novi film Denija Bojla o rađanju medijskog populizma","imageSrc":"/news/ink-premijera-toronto.jpg","description":"Novi film oskarovca Denija Bojla vraća nas u London 1969. godine, kada su Rupert Mardok i urednik Lari Lamb započeli transformaciju britanske štampe, čije posledice prepoznajemo i u savremenom medijskom svetu.","path":"/kultura/mastilo-i-moc-ink-deni-bojl","datePublished":"2026-12-11","author":"Novi Talas","section":"Kultura","keywords":"Ink, Deni Bojl, Rupert Mardok, Lari Lamb, The Sun, tabloid, Netflix"},
  {"title":"Netanjahu je izgubio vlast. Od koga zavisi nova vlada?","description":"Gadi Ajzenkot preuzeo je dužnost zahvaljujući i poslanicima koji ne ulaze u njegov kabinet. Njegov prvi politički test biće istraga bezbednosnih propusta koje je prethodna vlada odbijala da prepusti nezavisnoj komisiji.","imageSrc":"/news/izrael-posle-netanjahua.jpg","path":"/geopolitika/netanjahu-izgubio-vlast-ajzenkot","datePublished":"2026-12-11","author":"Novi Talas","section":"Geopolitika","keywords":"Benjamin Netanjahu, Gadi Ajzenkot, Izrael, Kneset, Gaza"},
  {"path":"/geopolitika/vojni-sengen-evropa-otvara-granice","title":"Vojni Šengen: Evropa otvara granice za svoje armije","description":"Brisel je postigao dogovor o novim pravilima za ubrzano kretanje vojske i vojne opreme širom Evropske unije, čime evropska odbrambena integracija ulazi u novu fazu.","imageSrc":"/news/military-schengen.jpg","datePublished":"2026-12-10","author":"Novi Talas","section":"Geopolitika","keywords":"vojni Šengen, Evropska unija, vojna mobilnost, Evropski parlament, NATO"},
  {"path":"/geopolitika/afd-vodi-saksoniju-anhalt","title":"AfD prvi put vodi nemačku pokrajinu. Šta to menja?","description":"Ulrih Zigmund dobio je više glasova nego što njegova stranka ima poslanika. Ko ga je podržao i da li će mu ti glasovi biti na raspolaganju pri usvajanju zakona i budžeta, ostaje otvoreno.","imageSrc":"/news/landtag-saksonija-anhalt.webp","datePublished":"2026-12-08","author":"Novi Talas","section":"Geopolitika","keywords":"AfD, Saksonija-Anhalt, Ulrih Zigmund, Nemačka, Magdeburg"},
  {"path":"/obavestajni-izvori/eksploziv-rusija-srbija-optuznica-subotica","title":"Eksploziv iz Rusije preko Srbije? Šta tvrdi optužnica iz Subotice","description":"Postupak je pokrenut protiv sedam osoba. Tužilaštvo nije objavilo ko je trebalo da primi pošiljke ni čemu su bile namenjene.","imageSrc":"/news/geografija-skrivene-pretnje.jpg","datePublished":"2026-12-07","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"Subotica, optužnica, Srbija, Rusija, Evropska unija"},
  {"path":"/nasa-planeta/umetnost-iz-ledenog-doba-ptice-hohle-fels","title":"Umetnost iz ledenog doba: Čudesno otkriće staro 40.000 godina","description":"Dve minijaturne skulpture ptica od mamutove kljove, pronađene u nemačkoj pećini, otkrivaju fascinantne detalje o umetničkom stvaralaštvu praistorijskog čoveka.","imageSrc":"/news/ice-age-birds-share.jpg","datePublished":"2026-12-07","author":"Novi Talas","section":"Naša planeta","keywords":"Hohle Fels, ledeno doba, mamutova kljova, praistorijska umetnost, arheologija"},
  {"path":"/srbija/nis-rafinerija-pancevo-ofac-licenca","title":"Zašto sudbina rafinerije u Pančevu zavisi od Vašingtona?","description":"Dozvola za rad ističe 11. decembra. Mađarski MOL ima odvojena odobrenja za pregovore i pripremne poslove, ali kupoprodaja ruskog udela nije završena.","imageSrc":"/news/pancevo-marek-slusarczyk.jpg","datePublished":"2026-12-04","author":"Novi Talas","section":"Srbija","keywords":"NIS, Pančevo, OFAC, MOL"},
  {"path":"/srbija/nova-vlada-do-kraja-decembra","title":"Nova vlada do kraja decembra?","description":"Poslanica Studentske liste Katarina Šćepanović očekuje izbor vlade do kraja godine. Dogovori su u toku, ali predlog mandatara još nije objavljen.","imageSrc":"/news/dom-narodne-skupstine.jpg","datePublished":"2026-12-04","author":"Novi Talas","section":"Srbija","keywords":"Vlada Srbije, Katarina Šćepanović, Studentska lista"},
  {"path":"/nasa-planeta/kako-je-nastao-zivot-asteroid-benu","title":"Kako je nastao život? Trag iz prašine asteroida","description":"U materijalu koji je NASA donela sa asteroida otkrivena su jednostavna jedinjenja sa vezama kakve koriste žive ćelije. Nalaz pokazuje da takve veze mogu nastati i u neživoj materiji.","imageSrc":"/news/benu-nasa.jpg","datePublished":"2026-12-04","author":"Novi Talas","section":"Naša planeta","keywords":"asteroid Benu, fosfoestri, OSIRIS-REx, NASA, poreklo života"},
  {"path":"/srbija/studentski-pokret-pred-izazovom-demokratije","title":"Studentski pokret pred izazovom demokratije ili kako sačuvati duh studentskog pokreta?","description":"Studentski pokret otvorio je novo poglavlje političke istorije Srbije. Pred njim je sada možda i zahtevniji istorijski izazov – kako da svoj demokratski potencijal prenese na čitavo društvo, a da sam ne postane novi centar koncentracije političke moći.","imageSrc":"/news/vise-oslonaca-studentski-pokret.png","datePublished":"2026-12-03","author":"Novi Talas","section":"Srbija","keywords":"studentski pokret, Studentska lista, demokratija, Srbija, plenumi, Narodna skupština"},
  {"path":"/geopolitika/spanija-posle-izbora-hoce-li-krajnja-desnica-uci-u-vladu","title":"Španija posle izbora: Hoće li krajnja desnica ući u vladu?","description":"Konzervativci su osvojili najviše mandata, ali im nedostaje većina. Posle sastanka lidera dveju stranaka, Narodna stranka zagovara ulazak Voksa u kabinet. Dogovor još nije postignut.","imageSrc":"/news/spanija-posle-izbora.png","datePublished":"2026-12-03","author":"Novi Talas","section":"Geopolitika","keywords":"Španija, izbori u Španiji, Voks, Narodna stranka, Alberto Nunjes Feiho, Santjago Abaskal"},
  {"path":"/kultura/oce-nas-izmedju-vere-i-straha","title":"„Oče naš“: Između vere i straha","description":"Međunarodno nagrađivani debitantski dugometražni igrani film Gorana Stankovića, koji preispituje granice vere, poslušnosti i zloupotrebe autoriteta, od 3. decembra je pred domaćom bioskopskom publikom.","imageSrc":"","datePublished":"2026-12-02","author":"Novi Talas","section":"Kultura","keywords":"Oče naš, Goran Stanković, srpski film, Vučić Perović, Boris Isaković"},
  {"path":"/nasa-planeta/vukovi-po-meri-proslosti","title":"Može li čovek da poništi izumiranje?","description":"Američka kompanija Colossal predstavila je dva nova mladunca sa osobinama koje pripisuje praistorijskom vuku. Izgleda da je lakše ponoviti neke od tih osobina nego obnoviti vrstu kojoj su pripadale.","imageSrc":"/news/vukovi-po-meri-proslosti.webp","datePublished":"2026-12-02","author":"Novi Talas","section":"Naša planeta","keywords":"vukovi, Colossal, Aenocyon dirus, biodiverzitet"},
  {"path":"/nasa-planeta/tragovi-erupcije-u-marijanskom-rovu","title":"Vulkani u najdubljem rovu sveta","description":"Robotska ronilica pronašla je najdublje dosad poznate naslage eksplozivnog vulkanizma. Kako se magma raspršila pod tolikim pritiskom, još nije razjašnjeno.","imageSrc":"/news/marijanski-rov-vulkanski-tragovi.webp","datePublished":"2026-12-02","author":"Novi Talas","section":"Naša planeta","keywords":"Marijanski rov, vulkanizam, Pacifik, okeansko dno"},
  {"path":"/nasa-planeta/zemlja-koju-je-terra-zabelezila","title":"Poslednji pogled na Zemlju","description":"Posle gotovo 27 godina NASA završava naučna posmatranja satelita Terra. Njegova arhiva čuva nešto što nijedan novi satelit ne može da snimi: Zemlju kakva je bila na početku ovog veka.","imageSrc":"/news/terra-poslednji-pogled.webp","datePublished":"2026-12-02","author":"Novi Talas","section":"Naša planeta","keywords":"NASA, Terra, ASTER, sateliti, klima"},
  {"path":"/geopolitika/evropa-pred-skupom-zimom","title":"Evropa pred skupom zimom","description":"Evropska komisija zasad ne očekuje nestašice. Manje zalihe, međutim, znače da bi duži hladni talas mogao da primora Uniju da kupuje više gasa upravo kada poraste potražnja.","imageSrc":"/news/europe-energy-crisis.jpg","datePublished":"2026-12-02","author":"Novi Talas","section":"Geopolitika","keywords":"Evropa, gas, energetska bezbednost, LNG, TTF, zalihe gasa"},
  {"path":"/geopolitika/kina-vojni-manevri-tajvan-pacifik","title":"Kina rasporedila više od 100 brodova oko Tajvana i u Pacifiku: Veliki vojni manevri bez najave","description":"Prema informacijama koje je 13. novembra objavio Reuters, kineske pomorske snage početkom meseca izvele su opsežne manevre u zapadnom Pacifiku. Tajvanski zvaničnici tvrde da je u jednom trenutku bilo raspoređeno više od stotinu brodova.","imageSrc":"https://www.novitalas.org/og/kineska-flota-5b388e5.png","datePublished":"2026-11-13","author":"Novi Talas","section":"Geopolitika"},
  {"path":"/geopolitika/tramp-si-putin-susret-tri-sile","title":"Tramp, Si i Putin: susret tri sile koji bi mogao da promeni međunarodne odnose","description":"Predsednici SAD, Kine i Rusije sastaju se 19. novembra u Šenženu. Nuklearno naoružanje, Ukrajina i rivalstvo velikih sila u središtu su međunarodne pažnje.","imageSrc":"https://www.novitalas.org/og/three-leaders-df41892.png","datePublished":"2026-11-18","author":"Novi Talas","section":"Geopolitika"},
{"path":"/nasa-planeta/slom-civilizacije","title":"Slom civilizacije","description":"Međunarodni dan borbe protiv nasilja nad ženama ponovo je razotkrio poražavajuću sliku čovečanstva u 21. veku.","imageSrc":"/news/slom-civilizacije.jpg","datePublished":"2026-11-28","author":"Novi Talas","section":"Naša planeta","keywords":"nasilje nad ženama, femicid, Avganistan, Iran, ljudska prava, urednički komentar"},
{"path":"/geopolitika/albanija-studenti-traze-ostavku-edija-rame","title":"Albanija na nogama: studenti traže ostavku Edija Rame","description":"Dan nezavisnosti Albanije obeležili su masovni antivladini protesti i sukobi demonstranata sa policijom.","imageSrc":"/news/albanija-protesti.jpg","datePublished":"2026-11-28","author":"Novi Talas","section":"Geopolitika","keywords":"Albanija, Tirana, Edi Rama, studentski protesti, Evropska unija"},
{"path":"/srbija/deutsche-welle-suzava-se-obruc-oko-aleksandra-vucica","title":"Deutsche Welle: Sužava se obruč oko Aleksandra Vučića?","description":"Deutsche Welle analizira slučajeve koji otvaraju pitanje moguće krivične odgovornosti bivšeg predsednika Srbije.","imageSrc":"/news/chair-court.jpg","datePublished":"2026-11-27","author":"Novi Talas","section":"Srbija","keywords":"Deutsche Welle, Aleksandar Vučić, pravosuđe, Srbija"},
{"path":"/nasa-planeta/covecanstvo-zaustavilo-ledeno-doba","title":"Čovečanstvo je zaustavilo ledeno doba?","description":"Drevni biljni ostaci na kanadskom Arktiku otkrivaju kako je zagrevanje preokrenulo širenje leda započeto pre oko 2.000 godina.","imageSrc":"/news/ice-age-stoped.jpg","datePublished":"2026-11-24","author":"Novi Talas","section":"Naša planeta","keywords":"ledeno doba, Arktik, klima, globalno zagrevanje, ledena kapa Barns"},
{"path":"/kultura/andrej-zvjagincev-minotaur-beograd-festival-autorskog-filma","title":"Veliki povratak Andreja Zvjaginceva: „Minotaur“ stiže u Beograd","description":"Novi film Andreja Zvjaginceva, dobitnik Gran prija u Kanu, stiže na Festival autorskog filma u Beogradu. Pogledajte zvanični trejler i saznajte kada su projekcije.","imageSrc":"https://img.youtube.com/vi/hTHeFP0mcuk/hqdefault.jpg","datePublished":"2026-11-21","author":"Novi Talas","section":"Kultura","keywords":"Andrej Zvjagincev, Minotaur, Festival autorskog filma, Beograd, Kan, MUBI, trejler"},
{"path":"/srbija/sta-sada-ceka-srbiju-nova-vlada-predsednicki-izbori","title":"Šta sada čeka Srbiju? Nova vlada, predsednički izbori i prvih 100 dana promena","description":"Koji su naredni koraci posle izborne pobede Studentske liste? Predsednički izbori, izbor nove vlade i prve odluke koje će pokazati pravac promena u Srbiji.","imageSrc":"/news/vlada-rs.jpg","datePublished":"2026-11-20","author":"Novi Talas","section":"Srbija","keywords":"Srbija, nova vlada, predsednički izbori, Studentska lista, prvih sto dana, političke promene"},
{"path":"/obavestajni-izvori/sajbernapad-evropska-komisija-vestacka-inteligencija","title":"Sajbernapad na srce Evropske unije: Brisel potvrdio da su napadači koristili veštačku inteligenciju","description":"Evropska komisija potvrdila je 19. novembra sajbernapad otkriven 22. oktobra. Pojedine aplikacije bile su isključene, dok identitet napadača još nije saopšten.","imageSrc":"/news/brussels.jpg","datePublished":"2026-11-19","author":"Novi Talas","section":"Obaveštajni izvori","keywords":"Evropska komisija, Brisel, sajbernapad, veštačka inteligencija, CERT-EU, bezbednost"},
{"path":"/geopolitika/prag-ustao-protiv-vlasti-protest-400000","title":"Prag ustao protiv vlasti: do 400.000 ljudi na najvećem protestu u istoriji samostalne Češke","description":"Stotine hiljada ljudi okupile su se 15. novembra na praškoj Letni protiv plana vlade Andreja Babiša da promeni finansiranje javnih medija. Organizatori procenjuju između 350.000 i 450.000 učesnika.","imageSrc":"https://raw.githubusercontent.com/Nenad-777/novitalas-Redesign/main/public/news/ceska-protest.jpg","datePublished":"2026-11-16","author":"Novi Talas","section":"Geopolitika","keywords":"Prag, Češka, Letna, protesti, Andrej Babiš, javni servis, sloboda medija"},
{"path":"/kultura/kada-drzava-odlucuje-ko-je-dobar-roditelj-fjord","title":"Zlatna palma stiže u Beograd: „Fjord“ otvara Festival autorskog filma","description":"Film „Fjord“ Kristijana Munđijua, dobitnik Zlatne palme u Kanu u maju 2026, otvoriće 32. Festival autorskog filma 20. novembra u 19 časova u MTS dvorani. Beogradska publika upoznaće priču o granicama roditeljstva i državne zaštite dece.","imageSrc":"https://img.youtube.com/vi/vu9Tq0WkuYc/hqdefault.jpg","datePublished":"2026-11-15","author":"Novi Talas","section":"Kultura","keywords":"Fjord, Kristijan Munđiju, Cristian Mungiu, Sebastijan Sten, Renate Reinsve, Zlatna palma, Kan 2026"},
{"path":"/geopolitika/donbas-za-nato-uslov-za-kraj-rata","title":"Donbas za NATO – uslov za kraj rata?","description":"Zelenski je izjavio da su američki pregovarači otvorili pitanje povlačenja ukrajinskih snaga iz Donbasa u zamenu za članstvo u NATO-u. Formalni predlog i dogovor nisu potvrđeni.","imageSrc":"/news/donbas-nato.jpg","datePublished":"2026-11-14","author":"Novi Talas","section":"Geopolitika","keywords":"Donbas, NATO, Zelenski, Putin, Ukrajina, mirovni pregovori, Abu Dabi"},
{"path":"/geopolitika/da-li-je-pocela-nova-era-srpske-diplomatije","title":"Da li je počela nova era srpske diplomatije?","description":"Diplomatski kontakti Studentske liste sa SAD, Rusijom, Italijom i Kanadom otvaraju pitanje može li Srbija dobiti predvidljiviju, institucionalno odgovorniju spoljnu politiku.","imageSrc":"/news/srbija-nova-diplomatija.jpg","datePublished":"2026-11-13","author":"Novi Talas","section":"Geopolitika","keywords":"Studentska lista, diplomatija Srbije, SAD, Rusija, EU, Italija, Kanada"},
{"path": "/geopolitika/da-li-je-na-pomolu-kraj-rata", "title": "Da li je na pomolu kraj rata?", "description": "Posle pregovora u Abu Dabiju, američki izaslanici doputovali su u Moskvu na razgovore sa Vladimirom Putinom. Diplomatski kontakti se intenziviraju, ali teritorijalna pitanja i bezbednosne garancije za Ukrajinu ostaju najveće prepreke mogućem mirovnom sporazumu.", "imageSrc": "/news/kraj-rata-ukrajina.jpg", "datePublished": "2026-11-12", "author": "Novi Talas", "section": "Geopolitika", "keywords": "Ukrajina, Rusija, Putin, Vitkof, Kušner, Abu Dabi, mirovni pregovori"},
{"path":"/geopolitika/svet-pozdravlja-promene-u-srbiji-izborna-pobeda-nije-dovoljna","title":"Svet pozdravlja promene u Srbiji, ali upozorava: izborna pobeda nije dovoljna","description":"Politički preokret u Srbiji izazvao je reakcije Vašingtona, Brisela, Moskve i Kijeva. Međunarodni partneri prate budući pravac Beograda, dok se očekuju konkretne institucionalne reforme.","imageSrc":"/news/world-serbia.jpg","datePublished":"2026-11-10","author":"Novi Talas","section":"Geopolitika","keywords":"Srbija, EU, SAD, Rusija, Ukrajina, međunarodne reakcije, izbori, demokratija"},
{"path":"/srbija/pocinje-rad-nove-skupstine-sta-srbiju-ceka-posle-17-novembra","title":"Počinje rad nove Skupštine: šta Srbiju čeka posle 17. novembra?","description":"Konstitutivna sednica zakazana je za 17. novembar. Objašnjavamo kako se potvrđuju mandati, bira skupštinsko rukovodstvo i formira nova Vlada.","imageSrc":"/news/skupstina-pocetak.jpg","datePublished":"2026-11-08","author":"Novi Talas","section":"Srbija","keywords":"Narodna skupština, 17. novembar, konstitutivna sednica, nova Vlada, Srbija"},
{"path": "/geopolitika/moskva-kijev-abu-dabi-pregovori", "title": "Moskva i Kijev šalju visoke zvaničnike u Abu Dabi: Novi pokušaj da se zaustavi rat", "description": "Rusija, Ukrajina i Sjedinjene Američke Države pripremaju novi krug pregovora, najavljen za 10. i 11. novembar u Ujedinjenim Arapskim Emiratima. Najavljene teme obuhvataju posleratne bezbednosne aranžmane, smanjenje napetosti, humanitarna pitanja i naredne korake ka okončanju rata.", "imageSrc": "/news/abu-dabi-pregovori.jpg", "datePublished": "2026-11-08", "author": "Novi Talas", "section": "Geopolitika", "keywords": "Abu Dabi, Rusija, Ukrajina, SAD, pregovori, bezbednosne garancije"},
{"path":"/geopolitika/amerika-pred-preokretom-demokrate-predstavnicki-dom","title":"Amerika pred preokretom: Demokrate na putu da preuzmu Predstavnički dom","description":"Američki mediji projektuju demokratsku većinu u Predstavničkom domu. Prebrojavanje glasova još traje.","imageSrc":"/news/capitol-night.jpg","datePublished":"2026-11-04","author":"Novi Talas","section":"Geopolitika"},
{"path": "/geopolitika/nemacka-bunt-nove-generacije-frankfurt", "title": "Nemačka pred buntom nove generacije: Šta se dogodilo u Frankfurtu?", "seoTitle": "Nemačka pred buntom nove generacije: Šta se dogodilo u Frankfurtu? | Novi talas", "description": "Protesti mladih širom Nemačke, nemiri u Frankfurtu i zahtevi nove generacije. Šta je pokrenulo demonstracije i kakve su reakcije vlasti?", "imageSrc": "/news/frankfurt-nova-generacija.jpg", "datePublished": "2026-11-01", "author": "Novi Talas", "section": "Geopolitika", "keywords": "Nemačka, Frankfurt, protesti mladih, nova generacija, demonstracije, društveno nezadovoljstvo, evropska politika"},
{"path": "/srbija/sest-dana-koji-su-promenili-srbiju", "title": "Šest dana koji su promenili Srbiju: Šta se dogodilo posle izborne noći?", "description": "Šta se promenilo u Srbiji šest dana posle izbora: ostavke, nadzor tužilaštava i zahtevi za odgovornost, dok se čeka završetak izbornog postupka.", "imageSrc": "/news/sest-dana-srbija-analiza.jpg", "datePublished": "2026-10-31", "author": "Novi Talas", "section": "Srbija", "keywords": "Srbija, analiza, izbori 2026, Studentska lista, institucije"},
{"path": "/geopolitika/putin-ponudio-obnovu-odnosa-sa-evropom", "title": "Putin ponudio obnovu odnosa sa Evropom: „Ne želimo rat“", "description": "Ruski predsednik Vladimir Putin izjavio je da je Moskva spremna za obnovu odnosa sa evropskim državama, nakon neuobičajenog telefonskog razgovora sa liderima Finske i Norveške. Istovremeno je upozorio da bi eventualni sukob Rusije i Evrope mogao imati posledice iz kojih niko ne bi izašao kao pobednik.", "imageSrc": "/news/putin-odnosi-evropa.jpg", "datePublished": "2026-10-30", "author": "Novi Talas", "section": "Geopolitika", "keywords": "Putin, Evropa, Rusija, Finska, Norveška, Ukrajina, Abu Dabi"},
{"path": "/kultura/pompeja-posle-2000-godina-otkriva-tajnu-jednog-doma", "title": "Pompeja posle 2.000 godina otkriva tajnu jednog doma", "description": "Arheolozi su u drevnoj Pompeji rekonstruisali sadržaj drvenog ormara koji je gotovo dva milenijuma ostao zatrpan pod vulkanskim pepelom. Među pronađenim predmetima nalaze se nakit, parfemi, novac i dečje amajlije, tragovi života prekinutog erupcijom Vezuva 79. godine.", "imageSrc": "/news/pompeja-otkrice.jpg", "datePublished": "2026-10-30", "author": "Novi Talas", "section": "Kultura", "keywords": "Pompeja, Vezuv, arheologija, drveni ormar, amajlije"},
{"path": "/nasa-planeta/iza-plutona-otkriven-novi-svet", "title": "Iza Plutona otkriven novi svet: možda je reč o još jednoj patuljastoj planeti", "description": "Astronomi su otkrili udaljeno nebesko telo čiji se prečnik procenjuje na 600 do 1.500 kilometara. Dodatna posmatranja pokazaće da li Sunčev sistem dobija još jednu zvanično priznatu patuljastu planetu.", "imageSrc": "/news/ed138-2026-10-29.webp", "datePublished": "2026-10-29", "author": "Novi Talas", "section": "Naša planeta", "keywords": "2026 ED138, Pluton, patuljasta planeta, Vera Rubin, astronomija"},
{"path":"/srbija/izbori-se-ponavljaju-na-53-biracka-mesta-evo-sta-to-znaci","title":"Izbori se ponavljaju na 53 biračka mesta: Evo šta to znači","description":"Republička izborna komisija odlučila je da se u nedelju, 1. novembra, ponovi glasanje na 53 biračka mesta u 24 grada i opštine širom Srbije. Pravo glasa ima ukupno 24.438 birača. Iako dosadašnji rezultati pokazuju jasnu prednost Studentske liste, izborni postupak još nije završen. Zašto se glasanje ponavlja, gde će građani ponovo izaći na birališta i može li to uticati na konačan izborni rezultat?","imageSrc":"/news/izbori-ostatak.jpg","datePublished":"2026-10-29","author":"Novi Talas","section":"Srbija","keywords":"RIK, izbori Srbija 2026, ponavljanje glasanja, 53 biračka mesta, 1. novembar"},
{"path":"/geopolitika/netanjahu-pred-gubitkom-vlasti-izbori-bez-pobednika","title":"Netanjahu pred gubitkom vlasti: Izrael glasao protiv njegove koalicije, ali pobednika još nema","description":"Izlazne ankete sa parlamentarnih izbora u Izraelu ukazuju na ozbiljan pad podrške koaliciji Benjamina Netanjahua, ali nijedan od dva glavna politička bloka nema većinu potrebnu za formiranje vlade. Opozicija govori o istorijskom porazu premijera, dok bi konačnu odluku o budućoj vlasti mogli da donesu koalicioni pregovori i stranke koje ne pripadaju nijednom bloku.","imageSrc":"/news/elections-israel.jpg","datePublished":"2026-10-28","author":"Novi Talas","section":"Geopolitika","keywords":"Izrael, izbori 2026, Netanjahu, Ajzenkot, Lapid, Kneset"},
{"path": "/srbija/izbori-su-zavrseni-problemi-nisu-sta-je-odihr-utvrdio-o-srbiji", "title": "Izbori su završeni, problemi nisu: Šta je ODIHR utvrdio o Srbiji", "description": "Međunarodni posmatrači ocenili su da su vanredni parlamentarni izbori u Srbiji 25. oktobra protekli uz visoku izlaznost i uglavnom pozitivno ocenjen postupak glasanja, ali i ozbiljno narušenu ravnopravnost tokom kampanje. Preliminarni nalazi ODIHR-a ukazuju na zloupotrebu javnih resursa, pritiske na birače, pristrasno medijsko izveštavanje i nedostatke u zaštiti izbornog prava. Posle političkog preokreta, ovi nalazi otvaraju pitanje reformi koje predstoje državnim institucijama.", "imageSrc": "/news/odihr-izbori-problemi-2026-10-27.jpg", "datePublished": "2026-10-27", "author": "Novi Talas", "section": "Srbija", "keywords": "ODIHR, Srbija, izbori, analiza, izborni uslovi"},
{"path": "/srbija/srbija-primer-celoj-evropi-nenasilni-protesti-doveli-do-politickog-preokreta", "title": "Srbija primer celoj Evropi: nenasilni protesti doveli do političkog preokreta", "description": "Posle gotovo dve godine studentskih i građanskih protesta, Srbija je na vanrednim parlamentarnim izborima doživela istorijsku političku promenu. Pobeda Studentske liste i priznanje izbornog poraza Aleksandra Vučića otvorili su novo poglavlje u zemlji, dok evropski mediji i zvaničnici pažljivo prate događaje koji bi mogli postati važan primer građanske mobilizacije.", "imageSrc": "/news/srbija-primer-evropi-2026-10-26-og.jpg", "datePublished": "2026-10-26", "author": "Novi Talas", "section": "Srbija"},
{"path":"/geopolitika/aramko-evakuise-sediste-rat-se-priblizava-srcu-svetske-naftne-industrije","title":"Aramko evakuiše sedište: rat se približava srcu svetske naftne industrije","description":"Saudijski naftni gigant naredio je zaposlenima da napuste centralu u Dahranu, nakon niza napada na energetsku i civilnu infrastrukturu. Cena nafte premašila je 115 dolara po barelu, dok sukobi na Bliskom istoku sve ozbiljnije ugrožavaju stabilnost globalnog energetskog tržišta.","imageSrc":"/news/aramco-dhahran-2026-10-23.png","datePublished":"2026-10-24","author":"Novi Talas","section":"Geopolitika","keywords":"Aramko, Dahran, Saudijska Arabija, nafta, Brent, Bliski istok"},
{"path": "/obavestajni-izvori/bec-proteruje-ruske-diplomate-moskva-najavljuje-odgovor", "title": "Beč proteruje ruske diplomate, Moskva najavljuje odgovor", "description": "Austrija je četvorici ruskih diplomata naložila da napuste zemlju. Među njima je i predstavnik pri OEBS-u koji se bavio vojnom bezbednošću i kontrolom naoružanja.", "imageSrc": "/news/bec-moskva-diplomate-2026-10-23.webp", "datePublished": "2026-10-23", "author": "Novi Talas", "section": "Obaveštajni izvori", "keywords": "Austrija, Beč, Rusija, Moskva, diplomate, OEBS, špijunaža"},
{"path": "/kultura/na-kraju-jedne-velicanstvene-karijere-dzudi-denc", "title": "Na kraju jedne veličanstvene karijere", "description": "Džudi Denč godinama je učila tekst slušajući prijatelje. Sada kaže da više ne može na scenu. Šekspirove stihove i dalje nosi u pamćenju.", "imageSrc": "/news/dzudi-denc-paladium-2023.jpg", "datePublished": "2026-10-22", "author": "Novi Talas", "section": "Kultura", "keywords": "Džudi Denč, Judi Dench, pozorište, Šekspir, soneti, Old Vik"},
{"path":"/srbija/da-li-vucic-gubi-vlast-gardijan-o-snazi-studentskog-pokreta","title":"Da li Vučić gubi vlast? Gardijan o snazi studentskog pokreta","description":"Četiri dana pred parlamentarne izbore, studentski pokret suočava vlast sa ozbiljnim političkim izazovom. Međutim, snaga protesta i izborna pobeda nisu isto: presudno je koliko će se podrške pretvoriti u glasove.","imageSrc":"/news/gardijan-studentski-pokret-2026-10-21.png","datePublished":"2026-10-21","author":"Novi Talas","section":"Srbija","keywords":"Srbija, izbori, studenti, Gardijan, Rojters, Vučić, CRTA"},
{
  "path": "/kultura/posle-430-godina-otkrivena-tajna-sekspirovog-autorstva",
  "title": "Posle 430 godina otkrivena tajna Šekspirovog autorstva",
  "description": "Novo istraživanje britanskih univerziteta pokazuje da su Vilijam Šekspir i Kristofer Marlo zajedno napisali istorijsku dramu „Edvard III”. Nalazi donose nove dokaze o saradnji dvojice velikih dramatičara.",
  "imageSrc": "/news/shakespeare-shadow-2026-10-20.png",
  "datePublished": "2026-10-20",
  "author": "Novi Talas",
  "section": "Kultura"
},
{"path":"/srbija/sta-medjunarodni-posmatraci-vec-znaju-o-izborima-u-srbiji","title":"Šta međunarodni posmatrači već znaju o izborima u Srbiji?","description":"Pet dana pred parlamentarne izbore, međunarodne institucije već upozoravaju na ozbiljne probleme u izbornom procesu. Savet Evrope ukazuje na neravnopravne uslove, političke pritiske i rizik da deo dijaspore ostane bez mogućnosti glasanja. Prva zajednička međunarodna ocena očekuje se 26. oktobra.","imageSrc":"/news/medjunarodni-posmatraci-izbori-2026-10-20.jpg","datePublished":"2026-10-20","author":"Novi Talas","section":"Srbija","keywords":"Srbija, izbori, međunarodni posmatrači, Savet Evrope, OEBS, ODIHR, dijaspora, 26. oktobar"},
  { path: "/srbija/ko-ce-pobediti-na-izborima", title: "Ko će pobediti na izborima?", description: "Šta ako Aleksandar Vučić 25. oktobra proglasi pobedu, a njegova vlast se već narednog jutra suoči sa mnogo težim pitanjem: koliko je takva pobeda politički održiva pred međunarodnom javnošću?", imageSrc: "/news/ko-ce-pobediti-na-izborima-2026-10-19.png", datePublished: "2026-10-19", author: "Novi Talas", section: "Srbija", keywords: "Srbija, izbori, 2026, 25. oktobar, posmatrači, legitimitet, izborni proces" },
  {
    path: "/kultura/klara-i-sunce-premijera-film-po-romanu-nobelovca-kazua-isigura",
    title: "Premijera „Klare i Sunca“ po romanu nobelovca Kazua Išigura: Može li robot razumeti čoveka?",
    description: "Džena Ortega tumači humanoidnog robota u filmu Taike Vaititija, snimljenom prema romanu dobitnika Nobelove nagrade za književnost. Priča o ljubavi, usamljenosti i složenom odnosu čoveka i veštačke inteligencije.",
    imageSrc: "https://img.youtube.com/vi/wixzainceAE/maxresdefault.jpg",
    datePublished: "2026-10-18",
    author: "Novi Talas",
    section: "Kultura",
    keywords: "Klara i Sunce, Klara and the Sun, premijera, Kazuo Išiguro, Nobelova nagrada, Džena Ortega, Taika Vaititi, Londonski filmski festival, BFI, veštačka inteligencija, AI, film, robot"
  },
  // Recovered directly from the existing article components, 17 October 2026.
  {"path":"/srbija/srbija-bez-republike-moze-li-se-obnoviti-drzava-posle-cetrnaest-godina-vlasti-sns-a","title":"Srbija bez republike: može li se obnoviti država posle četrnaest godina vlasti SNS-a?","description":"Rasprava o nepoverenju Vladi Srbije samo je povod za mnogo veće pitanje: šta se dogodilo sa zemljom u kojoj Vlada više nije stvarni centar izvršne vlasti, parlament ne kontroliše mesto na kojem se odluke donose, a institucije potvrđuju političku volju oblikovanu izvan njih?","imageSrc":"/news/lost-republic.jpg","datePublished":"2026-07-28","author":"Novi Talas","section":"Srbija"},
  {"path":"/srbija/posle-slavije-vlast-ulazi-u-fazu-politicke-nervoze","title":"Posle Slavije: vlast ulazi u fazu političke nervoze","description":"Studentski pokret pokazuje sve jasnije obrise političke artikulacije, dok vlast istovremeno pokušava da kupi vreme i spreči formiranje studentske izborne liste čiji identitet još nije poznat javnosti.","imageSrc":"/news/slavija-protest.jpg","datePublished":"2026-05-26","author":"Novi Talas","section":"Srbija"},
  {"path":"/srbija/potpuni-slom-vuciceve-medjunarodne-reputacije","title":"Potpuni slom Vučićeve međunarodne reputacije","description":"Zabrana ulaska grupi državljana Srbije u Crnu Goru otvorila je pitanje međunarodnog ugleda Aleksandra Vučića i političkog sistema koji je gradio više od decenije.","imageSrc":"/news/slom-medjunarodni.jpg","datePublished":"2026-06-04","author":"Novi Talas","section":"Srbija"},
  {"path":"/srbija/lokalni-izbori-analiza","title":"Analiza predstojećih izbora: da li je moguć početak promena?","description":"Ovi lokalni izbori u Srbiji deluju mali samo na prvi pogled. U stvarnosti, oni jasno pokazuju kako danas izgleda politička borba u zemlji.","imageSrc":"/news/lokalni-izbori.jpg","datePublished":"2026-03-21","author":"Novi Talas","section":"Srbija"},
  {"path":"/srbija/akademija-novisad","title":"Grad odlučuje, studenti na ulici: Akademiji umetnosti preti gubitak prostora","description":"Odbornici odlučuju o oduzimanju prostora Akademiji umetnosti u Novom Sadu, dok studenti i profesori protestuju i upozoravaju na posledice.","imageSrc":"/news/akademija-novisad.jpg","datePublished":"2026-03-18","author":"Novi Talas","section":"Srbija"},
  {
    path: "/obavestajni-izvori/reuters-starshield-bela-kuca-ogranicenje-ukrajina",
    title: "Bela kuća ograničila satelitsku vezu Ukrajini: ko je izdao nalog i zašto?",
    description: "Reuters navodi da je nalog za ograničenje vojnog sistema Starshield stigao iz Bele kuće. Identitet nalogodavca nije poznat, a pristup je kasnije obnovljen.",
    imageSrc: "/news/starshield-approved.jpg",
    datePublished: "2026-10-16",
    author: "Novi Talas",
    section: "Obaveštajni izvori",
    keywords: "Bela kuća, White House, Starshield, Starlink, SpaceX, Reuters, Ukrajina, SAD, satelitske komunikacije",
  },

  {"path":"/srbija/izbori-25-oktobra-odihr-biracki-spisak-kontrola-kampanje","title":"Izbori 25. oktobra: ODIHR upozorava na probleme sa biračkim spiskom i kontrolom kampanje","description":"Međunarodni posmatrači ukazuju na otvorena pitanja o tačnosti biračkog spiska, korišćenju javnih sredstava i nadzoru medija.","imageSrc":"/news/odihr-approved-full.webp","datePublished":"2026-10-10","author":"Novi Talas","section":"Srbija"},
  { path: "/nasa-planeta/najstariji-brodolom-kekova-turska-4700-godina", title: "Najstariji poznati brodolom na svetu pronađen kod Turske: teret ležao na dnu skoro pet milenijuma", description: "Kod ostrva Kekova na jugu Turske arheolozi su pronašli ostatke brodoloma starog između 4.400 i 4.700 godina. Istraživači smatraju da bi mogao biti najstariji poznati brodolom na svetu.", imageSrc: "/news/kekova-approved-full.webp", datePublished: "2026-10-16", author: "Novi Talas", section: "Naša planeta", keywords: "Kekova, Turska, brodolom, arheologija, 4700 godina, bronzano doba, amfore, Mediteran" },

  { path: "/srbija/vilson-upozorio-na-beloruski-scenario-svet-ce-pratiti-izbore-u-srbiji", title: "Vilson upozorio na beloruski scenario: Svet će pratiti izbore u Srbiji", description: "Američki kongresmen razgovarao je sa predstavnicima CRTE o izbornim uslovima u Srbiji. Posmatrači upozoravaju na nasilje, pritiske na birače i neravnopravnu kampanju.", imageSrc: "/news/wilson-crta-approved.webp", datePublished: "2026-10-15", author: "Novi Talas", section: "Srbija", keywords: "Džo Vilson, Joe Wilson, CRTA, Srbija, izbori 25. oktobar, demokratija, SRBIJA Act" },
  {
    path: "/srbija/posle-svedocenja-o-cacilendu-i-15-martu-sve-glasniji-zahtevi-za-istragom",
    title: "Posle svedočenja o Ćacilendu i događajima 15. marta 2025. godine, sve glasniji zahtevi za istragom",
    description: "Sve više glasova zahteva od tužilaštva da ispita navode o organizovanju plaćenih grupa, mogućoj zloupotrebi državnih resursa i ulozi policije tokom protesta u Beogradu.",
    imageSrc: "/news/cacilend-15-mart-2025-nenad-maricic.avif",
    datePublished: "2026-10-14",
    author: "Novi Talas",
    section: "Srbija",
    keywords: "Momčilo Marjanović, BIRN, Ćacilend, 15. mart 2025, tužilaštvo, istraga, BRAVO, Terzić, Prelević, policija",
  },

  {
    path: "/obavestajni-izvori/spijunska-afera-nemacka-evropske-sluzbe-strahuju-za-tajne",
    title: "Špijunska afera u Nemačkoj: evropske službe strahuju za svoje tajne",
    seoTitle: "Špijunska afera u Nemačkoj: evropske službe strahuju za svoje tajne | Novi Talas",
    description: "Hapšenje bivšeg direktora BND-a Augusta Haninga pokrenulo je procene evropskih obaveštajnih službi o mogućem ugrožavanju poverljivih informacija koje su razmenjivane sa Berlinom.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Zentrale_des_Bundesnachrichtendienst%2C_Berlin.jpg",
    datePublished: "2026-10-11",
    author: "Novi Talas",
    section: "Obaveštajni izvori",
    keywords: "BND, August Hanning, Nemačka, obaveštajne službe, Reuters, državne tajne, špijunaža, Evropa",
  },
  {
    path: "/nasa-planeta/dzonatan-kornjaca-194-godine-tajna-dugovecnosti",
    title: "Živi već 194 godine, a njegove ćelije kriju moguću tajnu dugovečnosti",
    seoTitle: "Živi već 194 godine, a njegove ćelije kriju moguću tajnu dugovečnosti | Novi Talas",
    description: "Najstarija poznata živa kopnena životinja na svetu postala je predmet izuzetnog naučnog istraživanja. Analiza DNK Džonatana otkriva moguće mehanizme dugovečnosti.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Jonathan_Tortoise_2022.jpg",
    datePublished: "2026-10-10",
    author: "Novi Talas",
    section: "Naša planeta",
    keywords: "Džonatan, 194 godina, kornjača, dugovečnost, genetika, epigenetika, mitohondrije, DNK, Sveta Jelena, Science Advances",
  },
  {
    path: "/srbija/vucic-i-zapad-optuzbe-za-autokratiju-stigle-su-u-centre-moci",
    title: "Vučić i Zapad: optužbe za autokratiju stigle su u centre moći",
    seoTitle: "Vučić i Zapad: optužbe za autokratiju stigle su u centre moći | Novi Talas",
    description: "Godinama su Kosovo, regionalna stabilnost i geopolitika držali pitanja demokratije, slobode medija i vladavine prava u Srbiji u drugom planu odnosa sa Zapadom. Danas su optužbe za autoritarizam stigle mnogo dalje.",
    imageSrc: "/news/vucic-zapad-centri-moci.webp",
    datePublished: "2026-10-07",
    author: "Novi Talas",
    section: "Srbija",
    keywords: "Aleksandar Vučić, Zapad, autokratija, demokratija, sloboda medija, EPP, Evropski parlament, SRBIJA Act, Amnesty, Reporteri bez granica",
  },

  {
    path: "/geopolitika/srbija-act-stigao-i-u-senat-wilson-podrzao-inicijativu-i-ponovo-otvorio-pitanje-izbora-u-srbiji",
    title: "SRBIJA Act stigao i u Senat: Wilson podržao inicijativu i ponovo otvorio pitanje izbora u Srbiji",
    seoTitle: "SRBIJA Act stigao i u Senat: Wilson podržao inicijativu | Novi Talas",
    description: "U Senatu SAD uveden je S. 5611, uz dvostranačku podršku Grassleyja i Blumenthala. Joe Wilson je inicijativu javno povezao sa SRBIJA Act-om i ponovo otvorio pitanje izbora u Srbiji.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a6/US_Senate_Session_Chamber.jpg",
    datePublished: "2026-10-01",
    author: "Novi Talas",
    section: "Geopolitika",
    keywords: "SRBIJA Act, S. 5611, H.R. 10183, Joe Wilson, Chuck Grassley, Richard Blumenthal, Senat SAD, Srbija, izbori, EPP, SNS",
  },

  {
    path: "/srbija/vazno-za-gradjane-srbije-u-inostranstvu-rok-za-prijavu-za-glasanje-istice-3-oktobra-u-ponoc",
    title: "Važno za građane Srbije u inostranstvu: Rok za prijavu za glasanje ističe 3. oktobra u ponoć",
    seoTitle: "Glasanje u inostranstvu: rok za prijavu ističe 3. oktobra | Novi Talas",
    description: "Studenti u blokadi traže hitnu reakciju MSP-a i RIK-a zbog prijavljenih problema sa zahtevima birača u inostranstvu. Rok za prijavu ističe 3. oktobra 2026. u ponoć.",
    imageSrc: "/news/glasanje-dijaspora-3-oktobar-hd.jpg",
    datePublished: "2026-09-26",
    author: "Novi Talas",
    section: "Srbija",
    keywords: "glasanje u inostranstvu, dijaspora, izbori Srbija 2026, birački spisak, MSP, RIK, MDULS, 3. oktobar",
  },

  {
    path: "/nasa-planeta/tarantino-je-napisao-novi-film-fincer-ga-je-rezirao",
    title: "Tarantino je napisao novi film. Finčer ga je režirao",
    seoTitle: "Tarantino je napisao novi film. Finčer ga je režirao | Novi Talas",
    description: "Brad Pitt se vraća kao Cliff Booth. Quentin Tarantino potpisuje scenario, David Fincher režiju, a Netflix je objavio prvi puni trejler.",
    imageSrc: "https://img.youtube.com/vi/RjEZaUBbUvU/maxresdefault.jpg",
    datePublished: "2026-09-25",
    author: "Novi Talas",
    section: "Kultura",
    keywords: "Quentin Tarantino, David Fincher, Brad Pitt, Cliff Booth, Netflix, film, trailer, Holivud",
  },
  {
    path: "/geopolitika/pred-razgovore-trampa-i-sija-amerika-ostaje-zavisna-od-kineskih-kriticnih-minerala",
    title: "Pred razgovore Trampa i Sija: Amerika ostaje zavisna od kineskih kritičnih minerala",
    seoTitle: "Pred razgovore Trampa i Sija: Amerika ostaje zavisna od kineskih kritičnih minerala | Novi Talas",
    description: "Kina kontroliše ključne delove lanca retkih zemalja potrebnih američkoj industriji, tehnologiji i odbrani. Pred razgovore Trampa i Sija, američka zavisnost ostaje strateški problem.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/0/08/President_Donald_Trump_participates_in_a_bilateral_meeting_with_Chinese_President_Xi_Jinping_at_the_Gimhae_International_Airport_terminal_%2854889568887%29.jpg",
    datePublished: "2026-09-24",
    author: "Novi Talas",
    section: "Geopolitika",
    keywords: "Donald Tramp, Si Đinping, Kina, SAD, kritični minerali, retke zemlje, itrijum, trgovina, tehnologija",
  },
  {
    path: "/geopolitika/afd-menja-politicku-mapu-nemacke-ruski-gas-se-vraca-u-igru",
    title: "AfD menja političku mapu Nemačke, a ruski gas se vraća u igru",
    seoTitle: "AfD menja političku mapu Nemačke, a ruski gas se vraća u igru | Novi Talas",
    description: "AfD je sa 38,2 odsto pobedio u Meklenburgu-Zapadnoj Pomeraniji, dok se ruski gas i Nord Stream vraćaju u nemačku političku raspravu.",
    imageSrc: "/news/afd-weidel.jpg",
    datePublished: "2026-09-21",
    author: "Novi Talas",
    section: "Geopolitika",
    keywords: "AfD, Nemačka, Alice Weidel, Mecklenburg-Vorpommern, CDU, Friedrich Merz, Rusija, ruski gas, Nord Stream, Kirill Dmitriev",
  },
  {
    path: "/nasa-planeta/tacka-bez-povratka-ai",
    title: "Tačka bez povratka",
    seoTitle: "Tačka bez povratka: ko će kontrolisati veštačku inteligenciju? | Novi Talas",
    description: "Kralj Čarls upozorava na egzistencijalne rizike, dok sumnje u tempo razvoja i mogućnost kontrole AI-ja sve češće dolaze iz samih vodećih laboratorija.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Prince_Charles_%288398765111%29.jpg",
    datePublished: "2026-09-20",
    author: "Novi Talas",
    section: "Naša planeta",
    keywords: "veštačka inteligencija, AI, kralj Čarls, OpenAI, Anthropic, AI bezbednost, kontrola AI, egzistencijalni rizik",
  },
  {
    path: "/geopolitika/francuska-se-suocava-sa-velikom-drustvenom-i-politickom-krizom",
    title: "Francuska se suočava sa velikom društvenom i političkom krizom",
    description: "Više od pola miliona građana izašlo je na ulice širom Francuske zbog rasta troškova života i nezadovoljstva javnim službama. Masovne demonstracije prerasle su u nasilne sukobe u više gradova, dodatno produbljujući krizu vlasti predsednika Emanuela Makrona.",
    imageSrc: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Paris_riots%2C_17_October_2026_-_Crowd_facing_Place_de_la_R%C3%A9publique_in_tear_gas_-_JJxFile_0012.jpg/1280px-Paris_riots%2C_17_October_2026_-_Crowd_facing_Place_de_la_R%C3%A9publique_in_tear_gas_-_JJxFile_0012.jpg",
    datePublished: "2026-10-18",
    author: "Novi Talas",
    section: "Geopolitika",
    keywords: "Francuska, protesti, Pariz, Makron, društvena kriza, javne službe, sindikati, 17. oktobar 2026",
  },
  {"path":"/srbija/studenti-su-pobedili-sta-sad-i-kako-dalje","title":"Studenti su pobedili. Šta sad i kako dalje?","description":"Pobeda Studentske liste otvorila je novo poglavlje u Srbiji, ali promena vlasti sama po sebi ne znači i promenu sistema. U osetljivom periodu između odlazeće i buduće vlasti, odgovornost za obnovu institucija ne može ostati samo na studentima. Ona pripada i ljudima u pravosuđu, obrazovanju, kulturi, zdravstvu, medijima i javnoj upravi.","imageSrc":"/news/kako-dalje.jpg","datePublished":"2026-10-27","author":"Novi Talas","section":"Srbija","keywords":"Srbija, studenti, izbori, tranzicija, lustracija, institucije, pravna država, odgovornost"},
];

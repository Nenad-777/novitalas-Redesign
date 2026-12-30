import ArticleTemplate from "@/components/ArticleTemplate";

export default function IzraelskiObavestajniPodaciKubaArticle() {
  return (
    <ArticleTemplate
      path="/obavestajni-izvori/izraelski-obavestajni-podaci-kuba"
      sectionLabel="OBAVEŠTAJNI IZVORI"
      dateLabel="30. DECEMBAR 2026."
      title="Izraelski obaveštajni podaci u pozadini američkog napada na Kubu"
      deck="Ekskluzivno istraživanje Reutersa otkriva da je Donald Tramp još tokom leta 2025. godine bio upoznat sa izraelskim obaveštajnim procenama o navodnoj vojnoj pretnji sa Kube, koje američke službe nisu potvrdile."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/izraelski-obavestajni-podaci-kuba.webp"
      imageAlt="Konceptualna ilustracija obaveštajnog dosijea sa senkama američke i izraelske zastave i geografskom kartom Kube."
      imageCredit="Ilustracija: Novi Talas / AI-generisana konceptualna ilustracija."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/obavestajni-izvori"
      backLabel="← Obaveštajni izvori"
      paragraphs={[
        { type: "paragraph", content: <>{"Više od godinu dana pre američkog vojnog napada na Kubu, u Beloj kući razmatrane su informacije izraelskih obaveštajnih službi prema kojima je Iran isporučio Havani bespilotne letelice sposobne da ugroze teritoriju Sjedinjenih Država. Kako navodi "}<a className="underline underline-offset-2" href="https://www.reuters.com/world/trump-was-briefed-israeli-intelligence-asserting-cuba-drone-threat-sources-say-2026-12-29/">Reuters</a>{", pozivajući se na tri anonimna izvora neposredno upoznata sa sadržajem razgovora, američki predsednik bio je informisan o tim procenama tokom niza sastanaka u Ovalnom kabinetu."}</> },
        { type: "paragraph", content: <>{"Prema dvama drugim sagovornicima Reutersa, upoznatim sa američkim obaveštajnim podacima, američke službe nisu potvrdile navodnu isporuku iranskih bespilotnih letelica niti postojanje iranskog plana za napad na Sjedinjene Države sa kubanske teritorije. Njihova saznanja ukazuju na pokušaje Havane da dođe do iranske tehnologije. U "}<a className="underline underline-offset-2" href="https://www.state.gov/wp-content/uploads/2026/07/Cuba-Report.pdf#page=94">izveštaju Stejt departmenta</a>{" iz jula 2026. godine pominju se obaveštajne informacije o nabavci iranskih letelica i saradnji kubanskih vojnih zvaničnika sa iranskim savetnicima, ali nije navedeno poreklo tih informacija."}</> },
        { type: "paragraph", content: <>{"Kabinet bivšeg izraelskog premijera Benjamina Netanjahua danas je odbacio navode o njegovim razgovorima sa Trampom o kubanskoj pretnji, saopštivši da Netanjahu nije imao saznanja o takvoj opasnosti. Demanti, koji prenosi "}<a className="underline underline-offset-2" href="https://www.jpost.com/israel-news/article-919813">The Jerusalem Post</a>{", odnosi se na Netanjahuovo lično učešće i saznanja. Reuters nije uspeo da utvrdi da li su izraelske obaveštajne procene uticale na konačnu odluku američkog predsednika da naredi vojni napad 28. decembra."}</> },
        { type: "paragraph", content: "Istraživanje otvara pitanje odnosa između obaveštajnih procena i političkog odlučivanja, naročito kada se na osnovu informacija o potencijalnoj pretnji razmatra upotreba vojne sile. U međunarodnim odnosima razlika između obaveštajne pretpostavke i utvrđene činjenice nije samo pitanje profesionalnih standarda bezbednosnih službi. Od te razlike mogu zavisiti mir, suverenitet država i ljudski životi." },
      ]}
    />
  );
}

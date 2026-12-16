import ArticleTemplate from "@/components/ArticleTemplate";

export default function BaricAnalizaArticle() {
  return (
    <ArticleTemplate
      path="/obavestajni-izvori/baric-evropski-talas-sabotaza"
      sectionLabel="OBAVEŠTAJNI IZVORI"
      dateLabel="12. DECEMBAR 2026."
      title="Barič i evropski talas sabotaža: Ima li osnova za poređenje?"
      deck="Višedecenijska istorija eksplozija u „Prvoj iskri“, strateški značaj fabrike i dokumentovani slučajevi sabotaže širom Evrope zahtevaju sagledavanje tragedije u Bariču iz više različitih perspektiva."
      deckBeforeImage
      imageSrc="/news/baric-eksplozija.jpg"
      imageAlt="Grafička ilustracija velikog crnog oblaka eksplozije na crvenoj podlozi."
      imageCredit="Ilustracija: Novi Talas / AI"
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/obavestajni-izvori"
      backLabel="← Obaveštajni izvori"
      paragraphs={[
        { type: "paragraph", content: <>{"Katastrofalne eksplozije u fabrici „Prva iskra – Namenska“ u Bariču odnele su 11 života, dok su "}<a className="underline underline-offset-2" href="https://www.rts.rs/lat/vesti/politika/6105511/djuro-macut-baric-dani-zalosti.html">1.772 osobe zatražile pomoć u bolnicama</a>{". Vlada Srbije proglasila je trodnevnu žalost, a postupanje u ovom slučaju povereno je "}Javnom tužilaštvu za organizovani kriminal{". Dok uzrok katastrofe još nije utvrđen, istorija fabrike, okolnosti njenog poslovanja i promenjeno evropsko bezbednosno okruženje otvaraju niz pitanja."}</> },
        { type: "heading", text: "Strateški značaj i istorija eksplozija" },
        { type: "paragraph", content: <>{"Fabrika u Bariču proizvodi eksplozivne materije "}od 1946. godine{". Njen istorijski proizvodni program obuhvatao je trotil (TNT), heksogen (RDX), oktogen (HMX), pentrit (PETN) i različite eksplozivne kompozicije za vojnu i civilnu upotrebu. Strateški značaj „Prve iskre“ proizlazi iz njene pozicije u proizvodnom lancu namenske industrije, budući da njeni proizvodi predstavljaju važnu osnovu za proizvodnju municije i drugih sredstava naoružanja."}</> },
        { type: "paragraph", content: <>{"Prema "}arhivskom istraživanju NIN-a{", meštani su svedočili o eksploziji još početkom pedesetih godina prošlog veka, dok su nesreće beležene i tokom sedamdesetih, krajem osamdesetih i 1996. godine. Fabrika je pretrpela razaranja tokom NATO bombardovanja 1999, a u eksploziji 2006. godine "}poginula su tri radnika{"."}</> },
        { type: "paragraph", content: <>{"I tada se razmatrala mogućnost diverzije. Međutim, prema "}<a className="underline underline-offset-2" href="https://www.politika.rs/scc/clanak/38826/sudski-epilog-eksplozije-u-prvoj-iskri-u-baricu">izveštaju Politike iz aprila 2008. godine</a>{", tužilaštvo je zatražilo istragu protiv četvorice odgovornih lica zbog sumnje na nepoštovanje propisa i mera zaštite. Konačan sudski epilog nije potvrđen u dostupnim javnim izvorima. Novi proizvodni objekti "}otvoreni su 2016.{" i "}2020. godine.{""}</> },
        { type: "heading", text: "Deset dana pre katastrofe" },
        { type: "paragraph", content: <>{"Posebnu pažnju privlači "}<a className="underline underline-offset-2" href="https://sms.org.rs/2026/12/02/saopstenje-za-javnost/">saopštenje Samostalnog sindikata metalaca Srbije</a>{" od 2. decembra 2026. godine. Svega deset dana pre katastrofe sindikat je upozorio na rastuću popunjenost magacina gotovim proizvodima u namenskoj industriji i teškoće u njihovom plasmanu. Sednici je prisustvovao i predsednik sindikalne organizacije „Prve iskre“."}</> },
        "U javnom saopštenju sindikata Barič se ne navodi kao mesto gde su se magacini punili. Upozorenje otvara pitanje da li su teškoće u plasmanu proizvoda dovele do povećanja količine uskladištenih eksplozivnih materija i da li su postojeći kapaciteti odgovarali takvim okolnostima.",
        { type: "paragraph", content: <>{""}<a className="underline underline-offset-2" href="https://www.dri.rs/storage/newaudits/2025-4-PR%20Prva%20Iskra%20Baric.pdf#page=10">Državna revizorska institucija</a>{" je 2025. godine utvrdila da pojedine nepravilnosti u finansijskom upravljanju i obračunu vrednosti zaliha nisu zadovoljavajuće otklonjene. Revizorski nalazi nisu se odnosili na fizičku popunjenost magacina niti na bezbednost skladištenja, ali predstavljaju dodatni razlog za ispitivanje načina upravljanja preduzećem."}</> },
        { type: "heading", text: "Evropski talas sabotaža" },
        { type: "paragraph", content: <>{"Od početka rata u Ukrajini evropske bezbednosne institucije sve veću pažnju posvećuju zaštiti namenske industrije i strateške infrastrukture. "}<a className="underline underline-offset-2" href="https://acleddata.com/report/testing-waters-suspected-russian-activity-challenges-europes-support-ukraine">Međunarodna istraživačka organizacija ACLED</a>{" evidentirala je između januara 2022. i aprila 2025. godine 190 incidenata kod kojih je postojala sumnja na rusku umešanost, od kojih je 45 klasifikovano kao sabotaža. Ovi podaci ne predstavljaju bilans dokazanih ruskih operacija niti sveobuhvatnu evidenciju evropskih diverzija."}</> },
        { type: "paragraph", content: <>{"Dok je "}češka policija{" 2024. godine odgovornost za eksplozije u Vrbjeticama iz 2014. pripisala pripadnicima ruske vojne obaveštajne službe, istraga sabotaže gasovoda Severni tok pokazala je koliko početne geopolitičke pretpostavke mogu biti nepouzdane. Nemačko tužilaštvo podiglo je optužnicu protiv ukrajinskog državljanina, a "}sudski postupak{" još nije okončan."}</> },
        "U savremenim geopolitičkim sukobima nije dovoljno razmatrati samo ko bi mogao imati interes da izazove određeni incident, već i ko bi mogao profitirati od pripisivanja odgovornosti drugoj strani. Interesi izvršilaca, nalogodavaca i aktera kojima odgovara određena interpretacija događaja ne moraju se podudarati. Međutim, geopolitički interes nije zamena za materijalne dokaze.",
        { type: "heading", text: "Barič između industrijskih i geopolitičkih rizika" },
        { type: "paragraph", content: <>{"Prema "}<a className="underline underline-offset-2" href="https://radar.nova.rs/drustvo/ekskluzivno-dokazi-izvoza-oruzja-u-ukrajinu/">istraživanju nedeljnika Radar</a>{", „Prva iskra“ je u prvih šest meseci 2024. godine ostvarila direktan izvoz vredan oko 6,53 miliona dolara. Iako evropske bezbednosne institucije upozoravaju na povećanu ugroženost kompanija koje učestvuju u snabdevanju ukrajinskih oružanih snaga, nema pouzdane javne potvrde o konkretnoj ulozi fabrike u Bariču u tom lancu snabdevanja."}</> },
        "Međunarodne okolnosti opravdavaju razmatranje različitih bezbednosnih rizika, ali za sada nema javno predočenih dokaza da je tragedija u Bariču posledica diverzije. Istovremeno, višedecenijska istorija eksplozija i nedavno upozorenje sindikata nalažu temeljno ispitivanje organizacije proizvodnje, uslova skladištenja, bezbednosnih procedura i prethodnih inspekcijskih nadzora.",
        "Porodice stradalih, povređeni radnici i stanovnici Bariča imaju pravo ne samo da saznaju šta je izazvalo eksplozije, već i da dobiju odgovor na pitanje da li je tragedija mogla biti sprečena.",
      ]}
    />
  );
}

import ArticleTemplate from "@/components/ArticleTemplate";

export default function GlobalOutlook2027Article() {
  return (
    <ArticleTemplate
      path="/geopolitika/2027-svet-sa-sve-manje-rezervi"
      sectionLabel="SPECIJALNO IZDANJE"
      dateLabel="2. JANUAR 2027."
      title="2027: Svet sa sve manje rezervi"
      deck="Globalna privreda mogla bi da ubrza rast, ali će ratovi, klimatski poremećaji i tehnološka transformacija istovremeno iskušavati sposobnost država da odgovore na nove krize."
      authorLabel="Novi Talas"
      imageSrc="/news/global-outlook-2027.jpg"
      imageAlt="Stilizovani globus u krhkoj ravnoteži na zategnutoj čeličnoj žici."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      deckBeforeImage
      paragraphs={[
        { type: "paragraph", content: <><a className="underline underline-offset-2" href="https://www.imf.org/en/Publications/WEO/Issues/2026/10/13/world-economic-outlook-october-2026">Međunarodni monetarni fond</a>{" predviđa ubrzanje svetskog privrednog rasta sa procenjenih 3,1 odsto u 2026. na 3,4 odsto u 2027. godini. Ipak, visoki javni dugovi i troškovi zaduživanja sužavaju prostor mnogim državama za ulaganja i zaštitu životnog standarda. Nadmetanje Sjedinjenih Država i Kine, rat u Ukrajini i nestabilnost na Bliskom istoku dodatno opterećuju svetsku privredu. Najveća opasnost ne leži nužno u razmerama pojedinačnih kriza, već u njihovom međusobnom dejstvu. Poremećaj u snabdevanju energentima i suša koja istovremeno ugrožava proizvodnju hrane i električne energije mogu izazvati rast cena upravo u trenutku kada države raspolažu sa sve manje novca da ublaže njegove posledice."}</> },
        { type: "paragraph", content: <>{"Razvoj veštačke inteligencije možda najbolje odražava tu protivrečnost. Prema istraživanju objavljenom u decembru u biltenu "}<a className="underline underline-offset-2" href="https://www.bis.org/publications/bulletin-143-who-funding-ai-build-out-and-who-bears-risk.pdf#page=3">Banke za međunarodna poravnanja</a>{", dug posmatrane grupe kompanija i investicionih struktura povezanih sa tom tehnologijom porastao je za približno četvrtinu, sa 1,2 biliona dolara krajem 2025. na 1,5 biliona sredinom 2026. godine. Za oko 18 odsto duga s kraja 2025. istraživači nisu mogli da utvrde ni kom sektoru pripadaju poverioci. Ulaganja u centre podataka i računarsku infrastrukturu sve čvršće povezuju tehnološke kompanije sa bankama, osiguravajućim društvima i investicionim fondovima. Ako bi prihodi zaostali za očekivanjima, a troškovi energije i finansiranja porasli, posledice bi mogle osetiti i privredne grane koje nemaju neposredne veze sa veštačkom inteligencijom."}</> },
        { type: "paragraph", content: <>{"Britanska meteorološka služba "}<a className="underline underline-offset-2" href="https://www.metoffice.gov.uk/about-us/news-and-media/media-centre/weather-and-climate-news/2026/2027-heading-for-a-global-temperature-record">Met Office</a>{" predviđa da će globalna prosečna temperatura u 2027. biti oko 1,7 stepeni Celzijusa iznad proseka iz perioda 1850–1900, usled dugoročnog zagrevanja dodatno pojačanog izuzetno snažnim El Ninjom. Prekoračenje granice od 1,5 stepeni u jednoj godini nije isto što i prekoračenje dugoročnog cilja Pariskog sporazuma. Istovremeno, nauka otvara mogućnosti koje su donedavno bile teško ostvarive. Prema "}<a className="underline underline-offset-2" href="https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-acanu-media-briefing---16-december-2026">Svetskoj zdravstvenoj organizaciji</a>{", do sredine decembra gotovo 190.000 ljudi u devet afričkih zemalja počelo je da prima lenakapavir, lek za prevenciju infekcije HIV-om koji se daje dva puta godišnje. Domet tog medicinskog napretka zavisiće od dostupnosti leka onima kojima je najpotrebniji."}</> },
        { type: "paragraph", content: <>{"Jedan od verovatnijih scenarija za 2027. godinu jeste nastavak međunarodne nestabilnosti bez njenog prerastanja u opštu krizu: privredna međuzavisnost i visoka cena eskalacije podstiču ograničene dogovore, dok duboka politička neslaganja otežavaju trajna rešenja. Za Srbiju će, u okolnostima postepenog odricanja Evropske unije od ruskog gasa, sigurnost snabdevanja biti i pitanje spoljnopolitičke autonomije. I u obrazovanju i u umetnosti nove tehnologije proširuju mogućnosti stvaranja, ali istovremeno otvaraju pitanja pouzdanosti znanja i zaštite autorstva. Najdragocenija rezerva sveta možda će biti sposobnost da donosi odluke pre nego što ga na njih primora kriza."}</> },
      ]}
    />
  );
}

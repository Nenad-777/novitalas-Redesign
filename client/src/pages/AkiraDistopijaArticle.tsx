import ArticleTemplate from "@/components/ArticleTemplate";

export default function AkiraDistopijaArticle() {
  return (
    <ArticleTemplate
      path="/obavestajni-izvori/anatomija-digitalnog-kriminala-akira"
      sectionLabel="OBAVEŠTAJNI IZVORI"
      dateLabel="15. DECEMBAR 2026."
      title="Udar na Akiru: Kako je digitalna ucena postala industrija"
      deck="Operacija „Distopija“ onesposobila je deo infrastrukture mreže sa više od 12.000 žrtava. Istraga pokazuje da put do odgovornih vodi i preko službi koje su mreži omogućavale da radi."
      deckBeforeImage
      imageSrc="/news/akira-digitalni-kriminal.jpg"
      imageAlt="Mreža tankih crnih linija i čvorišta sa dva tamnocrvena kraja u središtu."
      imageCredit="Ilustracija: Novi Talas / AI"
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/obavestajni-izvori"
      backLabel="← Obaveštajni izvori"
      paragraphs={[
        { type: "paragraph", content: <>{"Više od 300 servera i internet domena zaplenjeno je ili onesposobljeno u međunarodnoj akciji protiv mreže Akira, a u Rumuniji je uhapšen jedan osumnjičeni. Operacija „Distopija“, sprovedena 9. decembra uz koordinaciju Evropola i Evrodžasta, obelodanjena je pet dana kasnije. "}<a className="underline underline-offset-2" href="https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat">{"Evrodžast"}</a>{" navodi da je zaplenjeno sredstva u vrednosti većoj od tri miliona evra, u novcu i kriptovalutama. Prema "}<a className="underline underline-offset-2" href="https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks">{"američkom Ministarstvu pravde"}</a>{", uhapšeni je osumnjičen da je mreži pružao usluge hostinga. Vlasti ga nisu označile kao njenog vođu."}</> },
        { type: "paragraph", content: <>{"Akira deluje od proleća 2023. Među žrtvama su bolnice, škole i javne ustanove, kao i preduzeća. "}<a className="underline underline-offset-2" href="https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation">{"Evropol"}</a>{" procenjuje da je mreža širom sveta iznudila oko 355 miliona evra, od čega oko 224 miliona od septembra 2025. Prema istražiteljima, Akira je posao delila među saradnicima, redovno ih plaćala i deo otkupnina ulagala u dalje poslovanje. Žrtvama je pretila i gubitkom pristupa podacima i njihovim objavljivanjem. Za one koji vode bolnicu ili školu to znači da odluku o otkupnini moraju da donesu dok istovremeno pokušavaju da održe rad ustanove."}</> },
        { type: "paragraph", content: <>{"Na inicijativu švedskih vlasti, Švedska, Finska, Francuska, Nemačka, Italija, Poljska, Rumunija, Švajcarska i Ujedinjeno Kraljevstvo formirali su zajednički istražni tim pri Evrodžastu. Sarađivale su i vlasti Holandije, SAD i Japana, a "}<a className="underline underline-offset-2" href="https://www.police.gov.sg/media-hub/news/2026/12/20261215_police_support_international_law_enforcement_operation_targeting_akira_ransomware_group">{"singapurska policija"}</a>{" potvrdila je da je zaplenila infrastrukturu na svojoj teritoriji. Zajednička istraga omogućila je da se povežu podaci o žrtvama, novcu i infrastrukturi pod različitim nadležnostima. Neke organizacije dobile su upozorenje na vreme da spreče napad."}</> },
        { type: "paragraph", content: <>{"Akira je izgubila deo sredstava za rad, ali vlasti nisu saopštile da je mreža prestala da postoji. Visina otkupnina daje tek deo slike: kad bolnica ostane bez pristupa podacima ili preduzeće obustavi rad, cenu plaćaju i ljudi od kojih niko nije tražio novac. Zato su važni i dokazi koji su ostali iza ugašenih servera. Od njih zavisi mogu li istražitelji da utvrde ko je omogućavao napade i da upozore buduće žrtve pre nego što ucena počne."}</> },
      ]}
    />
  );
}

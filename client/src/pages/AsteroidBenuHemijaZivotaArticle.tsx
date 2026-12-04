import ArticleTemplate from "@/components/ArticleTemplate";

export default function AsteroidBenuHemijaZivotaArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/kako-je-nastao-zivot-asteroid-benu"
      sectionLabel="NAŠA PLANETA"
      dateLabel="4. DECEMBAR 2026."
      title="Kako je nastao život? Trag iz prašine asteroida"
      deck="U materijalu koji je NASA donela sa asteroida otkrivena su jednostavna jedinjenja sa vezama kakve koriste žive ćelije. Nalaz pokazuje da takve veze mogu nastati i u neživoj materiji."
      deckBeforeImage
      imageSrc="/news/benu-nasa.jpg"
      imageAlt="Kamenčići i prašina asteroida Benu u otvorenom sakupljaču sonde OSIRIS-REx."
      imageCredit="Prašina i kamenčići asteroida Benu u otvorenom sakupljaču sonde OSIRIS-REx. Foto: NASA / Erika Blumenfeld i Joseph Aebersold."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        {type:"paragraph",content:<>{"U uzorcima sa asteroida Benu naučnici su otkrili metilne i etilne fosfoestre, jednostavna organska jedinjenja u kojima su ugljenik i fosfor povezani preko kiseonika. Tim čiji je prvi autor japanski geohemičar Juta Hirakava otkrio ih je u dva odvojena uzorka materijala koji je NASA-ina sonda OSIRIS-REx donela na Zemlju 2023. Rad je objavljen 2. decembra u časopisu "}<em>Nature</em>{"."}</>},
        "Sonda je dopremila ukupno 121,6 grama prašine i kamenčića. U ranijim analizama tog materijala prepoznati su i šećeri riboza i glukoza. Sada su u vodenim ekstraktima iz dva uzorka izmereni tragovi fosfoestara, u koncentracijama reda desetina do stotina pikomola po gramu. Veze iste vrste u živim ćelijama učestvuju u čuvanju naslednih informacija i prenosu energije. Sama jednostavna jedinjenja pronađena na Benuu nisu DNK niti dokaz da je tamo bilo života.",
        "Autori pretpostavljaju da su jedinjenja nastala u većem nebeskom telu od kojeg potiče Benu. Voda je iz stena mogla da rastvori fosfate, a isparavanje da ih koncentriše i olakša njihovo vezivanje za jednostavne organske molekule. U uzorku sa izraženijim tragovima delovanja vode nađeno je više fosfoestara. Laboratorijski ogledi podržavaju predloženo objašnjenje, ali ne utvrđuju tačan sled događaja na matičnom telu.",
        "Slična hemija mogla je da se odvija i na ranoj Zemlji. Još nije poznato koliki je deo tih jedinjenja mogao da nastane ovde, a koliki da stigne meteoritima. Vrednost uzoraka sa Benua je što jedno pitanje o poreklu života čine konkretnijim: sada znamo da za nastanak ove vrste veze prirodi nije bila potrebna ćelija.",
      ]}
    />
  );
}

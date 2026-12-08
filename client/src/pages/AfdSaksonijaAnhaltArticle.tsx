import ArticleTemplate from "@/components/ArticleTemplate";

export default function AfdSaksonijaAnhaltArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/afd-vodi-saksoniju-anhalt"
      sectionLabel="GEOPOLITIKA"
      dateLabel="8. DECEMBAR 2026."
      title="AfD prvi put vodi nemačku pokrajinu. Šta to menja?"
      deck="Ulrih Zigmund dobio je više glasova nego što njegova stranka ima poslanika. Ko ga je podržao i da li će mu ti glasovi biti na raspolaganju pri usvajanju zakona i budžeta, ostaje otvoreno."
      deckBeforeImage
      imageSrc="/news/landtag-saksonija-anhalt.webp"
      imageAlt="Prazna plenarna sala pokrajinskog parlamenta Saksonije-Anhalt u Magdeburgu"
      imageCredit="Plenarna sala pokrajinskog parlamenta Saksonije-Anhalt u Magdeburgu, arhivski snimak. Foto: © ltlsa/stb."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        "Parlament Saksonije-Anhalt izabrao je u utorak Ulriha Zigmunda iz Alternative za Nemačku (AfD) za premijera te pokrajine. U drugom krugu tajnog glasanja dobio je 44 glasa u skupštini sa 83 poslanika. Zigmund i članovi njegove vlade položili su zakletvu istog dana. Prvi put od Drugog svetskog rata krajnja desnica predvodi vladu jedne nemačke pokrajine.",
        "AfD je na septembarskim izborima osvojio 43,8 odsto glasova i 39 mandata, tri manje od apsolutne većine. Zigmund je u prvom krugu ostao jedan glas ispod praga, a u drugom je dobio najmanje pet glasova izvan sopstvene poslaničke grupe. Tajno glasanje ne otkriva iz kojih su stranaka došli. Kad na dnevni red stignu budžet i zakoni, videće se da li je podrška koju je dobio za izbor dovoljna i za vođenje pokrajine.",
        "Zigmund je obećao da će ubrzati deportacije ljudi koji su dužni da napuste zemlju. Njegova vlada sada može da odredi prioritete pokrajinske policije i uprave i da utiče na obrazovnu politiku. AfD se protivi i pomoći Ukrajini i traži ukidanje sankcija Rusiji, ali o tome Magdeburg ne može sam da odlučuje. Razlika između tih ovlašćenja određuje gde se prve posledice promene vlasti mogu osetiti: u radu pokrajinskih ustanova, pre nego u nemačkoj spoljnoj politici.",
        "Kancelar Fridrih Merc ocenio je da izbor predstavlja dubok prelom za Nemačku. Promena će se osetiti i u Bundesratu, gde pokrajinske vlade učestvuju u donošenju saveznih zakona i gde će Saksoniju-Anhalt predstavljati članovi nove vlade. Za stranke koje su godinama odbijale saradnju sa AfD-om, dilema više nije samo kako da ga zadrže izvan vlasti. Sada će morati da odlučuju kako da pregovaraju o saveznim zakonima kada za stolom sedi i vlada koju AfD vodi.",
      ]}
    />
  );
}

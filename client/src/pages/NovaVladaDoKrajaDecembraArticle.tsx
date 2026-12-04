import ArticleTemplate from "@/components/ArticleTemplate";

export default function NovaVladaDoKrajaDecembraArticle() {
  return (
    <ArticleTemplate
      path="/srbija/nova-vlada-do-kraja-decembra"
      sectionLabel="SRBIJA"
      dateLabel="4. DECEMBAR 2026."
      title="Nova vlada do kraja decembra?"
      deck="Poslanica Studentske liste Katarina Šćepanović očekuje izbor vlade do kraja godine. Dogovori su u toku, ali predlog mandatara još nije objavljen."
      deckBeforeImage
      imageSrc="/news/dom-narodne-skupstine.jpg"
      imageAlt="Arhivska fotografija Doma Narodne skupštine u Beogradu."
      imageCredit={<>{"Dom Narodne skupštine u Beogradu, arhivski snimak iz 2023. Foto: Radosław Botev / Fundacja Nomos, "}<a href="https://commons.wikimedia.org/wiki/File:National_Assembly_of_Serbia_building_(2).jpg">Wikimedia Commons</a>{", "}<a href="https://creativecommons.org/licenses/by/3.0/pl/">CC BY 3.0 PL</a>{"."}</>}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/srbija"
      backLabel="← Srbija"
      paragraphs={[
        "Katarina Šćepanović, poslanica Studentske liste i predsednica skupštinskog Odbora za obrazovanje, nauku, tehnološki razvoj i informatičko društvo, izjavila je u petak za FoNet da očekuje formiranje nove vlade do kraja decembra. Rekla je da se na tome intenzivno radi, ali da za dogovor treba vremena. Govorila je i o ranije najavljenom povećanju plata u prosveti, kojim će se u međuvremenu baviti nadležni odbori.",
        {type:"paragraph",content:<>{"Potpredsednik Skupštine Adem Mavrić dan ranije rekao je da su razgovori u toku i da bi vlada mogla da bude izabrana do Nove godine. Poslanik Studentske liste Vladan Kuzmanović za Insajder nije isključio januar: način izbora kandidata za premijera i ministre još se usaglašava. Nekoliko medija prenelo je da su "}<a className="underline underline-offset-4" href="/srbija/studentski-pokret-pred-izazovom-demokratije">plenumi</a>{" suzili krug imena za premijera. To je deo razgovora unutar pokreta, ne formalni predlog Skupštini."}</>},
        "Prema Ustavu, predsednik Republike predlaže kandidata za premijera pošto sasluša predstavnike izbornih lista. Tu dužnost trenutno vrši predsednik Skupštine Aleksandar Čupić. Kandidat pred Skupštinom iznosi program i predlaže sastav vlade, a za izbor je potrebno najmanje 126 glasova. Studentska lista osvojila je 140 mandata. Ustavni rok ističe 15. februara 2027, devedeset dana posle konstituisanja Skupštine. Ako vlada do tada ne bude izabrana, Skupština se raspušta i raspisuju se izbori.",
        "Nova vlada bi, čak i ako bude izabrana u decembru, mogla da zatekne državu bez budžeta za 2027. Skupština ima rok do 20. decembra da ga usvoji. Ako budžet ne bude usvojen do kraja godine, država će 2027. početi s privremenim finansiranjem. Takav ishod očekuje Jovo Bakić, šef poslaničke grupe Studentska lista. Pre budžetskog roka, 11. decembra, ističe i američka dozvola NIS-u za rad. Dok se parlamentarna većina dogovara o sastavu vlade, država već mora da planira kako će plaćati svoje obaveze i obezbediti snabdevanje gorivom.",
      ]}
    />
  );
}

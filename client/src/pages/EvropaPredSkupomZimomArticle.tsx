import ArticleTemplate from "@/components/ArticleTemplate";

export default function EvropaPredSkupomZimomArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/evropa-pred-skupom-zimom"
      sectionLabel="GEOPOLITIKA"
      dateLabel="2. DECEMBAR 2026."
      title="Evropa pred skupom zimom"
      deck="Evropska komisija zasad ne očekuje nestašice. Manje zalihe, međutim, znače da bi duži hladni talas mogao da primora Uniju da kupuje više gasa upravo kada poraste potražnja."
      deckBeforeImage
      imageSrc="/news/europe-energy-crisis.jpg"
      imageAlt="Zaleđena karta Evrope preko koje prolazi gasovod sa narandžastim plamenom."
      imageCredit="Ilustracija: Novi Talas (AI)"
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        "Skladišta gasa u Evropskoj uniji bila su 1. decembra popunjena 64,5 odsto. Nemačka skladišta bila su popunjena tek nešto više od polovine, a italijanska više od 80 odsto. Na holandskom tržištu TTF, čija cena služi kao merilo za Evropu, referentna cena gasa za terminsku isporuku iznosila je oko 83 evra po megavat-satu u jutarnjem trgovanju 2. decembra. Cena je pala u odnosu na kraj oktobra, ali Unija raspolaže manjim zalihama nego što je uobičajeno u ovo doba godine.",
        "Posle ruske invazije na Ukrajinu, udeo Rusije u ukupnom uvozu gasa u EU pao je sa gotovo polovine 2021. na nešto više od desetine 2025. Najviše gasa koji u Uniju stiže gasovodima dolazi iz Norveške, dok je američki tečni prirodni gas (LNG) tokom letnje sezone činio gotovo trećinu ukupnog snabdevanja Unije. Američke isporuke Evropi porasle su u novembru. One ublažavaju posledice poremećaja u katarskom izvozu kroz Ormuski moreuz, ali se za pošiljke koje nisu unapred ugovorene evropski kupci nadmeću sa azijskim.",
        "Evropski terminali mogu da prime više tečnog gasa nego ranije, ali njihov kapacitet ne garantuje da će isporuke biti dovoljne. Evropski operatori gasovoda procenjuju da bi, ako isporuke ostanu ograničene, popunjenost skladišta do kraja zime mogla da padne znatno ispod 30 odsto. Visoke cene već imaju posledice: norveška Yara smanjila je proizvodnju amonijaka u evropskim pogonima, a prema prvoj proceni Eurostata, potrošačke cene energije u evrozoni bile su u novembru 18,1 odsto više nego godinu ranije. Pad cene gasa na berzi do računa domaćinstava stiže sa zakašnjenjem.",
        "Stanje zaliha na proleće odrediće koliko će gasa Evropa morati da kupi za sledeću zimu. Komisija je 2. decembra predložila da se redovni cilj popunjenosti od 90 odsto ne produži po isteku važećih pravila, uz mogućnost da se ponovo uvede ako EU proglasi uzbunu. Rasprava o tom predlogu otvara pitanje koje prevazilazi ovu grejnu sezonu. Evropa se s više dobavljača lakše nosi s prekidom pojedinačnih isporuka, ali joj skladišta daju nešto što joj svetsko tržište ne garantuje: vreme da ne kupuje pod pritiskom."
      ]}
    />
  );
}

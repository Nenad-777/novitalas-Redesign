import ArticleTemplate from "@/components/ArticleTemplate";

export default function BenImanaArticle() {
  return (
    <ArticleTemplate
      path="/kultura/od-kana-do-oskara-ben-imana"
      sectionLabel="KULTURA"
      dateLabel="16. DECEMBAR 2026."
      title="Od Kana do Oskara: Ruandski film o nasleđu ćutanja"
      deck="Posle Zlatne kamere u Kanu, debitantsko ostvarenje Marie-Clémentine Dusabejambo „Ben’Imana“ ušlo je u uži izbor za Oskara. Priča o životu posle genocida nad Tutsijima prerasta u intimnu studiju o granicama ljudskog praštanja."
      deckBeforeImage
      videoHero={{
        youtubeId: "c9R0E2ZN2sw",
        title: "„Ben’Imana“ — zvanični trejler filma.",
        credit: "„Ben’Imana“ — zvanični trejler filma.",
        placement: "afterDeck",
      }}
      backHref="/kultura"
      backLabel="← Kultura"
      paragraphs={[
        { type: "paragraph", content: <>{"Ruanda je ove godine prvi put u svojoj istoriji prijavila film za Oskara. Ostvarenje „Ben’Imana“ našlo se među petnaest kandidata za najbolji međunarodni film, prema "}<a className="underline underline-offset-2" href="https://press.oscars.org/news/99th-oscarsr-shortlists-12-award-categories-announced">{"listi koju je američka Akademija objavila 15. decembra"}</a>{". Pet nominovanih filmova biće poznato 21. januara. Za rediteljku Marie-Clémentine Dusabejambo ovo je nastavak izuzetne godine: njen dugometražni prvenac u maju je ušao u zvaničnu selekciju Kanskog festivala i osvojio Zlatnu kameru, nagradu za najbolji debitantski film."}</> },
        { type: "paragraph", content: <>{"Radnja filma smeštena je u 2012. godinu, osamnaest godina posle genocida nad Tutsijima. Veneranda, koja je preživela genocid, posvećuje život uspostavljanju dijaloga između preživelih i porodica počinilaca zločina. U zemlji u kojoj žrtve i počinioci neretko nastavljaju da žive jedni pored drugih, pitanje pomirenja ne pripada samo istoriji i pravosuđu već i svakodnevnom životu. Sud može da utvrdi krivicu, ali nijedna presuda ne može da odredi kako će izgledati susret dvoje ljudi koji se posle nje ponovo nađu licem u lice."}</> },
        { type: "paragraph", content: <>{"Venerandina vera u snagu razgovora dolazi u iskušenje kada sazna da joj je ćerka trudna. Žena koja godinama pomaže drugima da progovore o prošlosti suočava se sa sopstvenim ćutanjem. "}<a className="underline underline-offset-2" href="https://www.festival-cannes.com/en/2026/ben-imana-as-seen-by-marie-clementine-dusabejambo/">{"Govoreći u Kanu o nastanku filma"}</a>{", Dusabejambo je istakla da ju je zanimao odnos između intimne traume i društvene potrebe za obnovom. U njenoj priči posebno mesto zauzima ruandski pejzaž, zamišljen kao nemi svedok istorije, ali i kao metafora ljudskog pamćenja: iza svakog brda krije se drugo, baš kao što se iza svakog sećanja otvara novo."}</> },
        { type: "paragraph", content: <>{"U vremenu u kojem se o istorijskim tragedijama najčešće govori jezikom politike, statistike i kolektivne odgovornosti, „Ben’Imana“ vraća pažnju na pojedinca i njegovo pravo na sopstveno sećanje. Najteže pitanje koje ovaj film postavlja nije može li jedno društvo da nastavi život posle zločina, već kakvu cenu za taj novi početak plaćaju oni koji su zločin preživeli. Jer pomirenje može biti istorijska nužnost, ali oproštaj ostaje duboko lični čin."}</> },
      ]}
    />
  );
}

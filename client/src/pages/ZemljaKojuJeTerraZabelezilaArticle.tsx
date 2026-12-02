import ArticleTemplate from "@/components/ArticleTemplate";

export default function ZemljaKojuJeTerraZabelezilaArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/zemlja-koju-je-terra-zabelezila"
      sectionLabel="NAŠA PLANETA"
      dateLabel="2. DECEMBAR 2026."
      title={"Zemlja koju je Terra zabeležila"}
      deck={"Posle gotovo 27 godina NASA završava naučna posmatranja satelita Terra. Njegova arhiva čuva nešto što nijedan novi satelit ne može da snimi: Zemlju kakva je bila na početku ovog veka."}
      deckBeforeImage
      imageSrc="/news/terra-poslednji-pogled.webp"
      imageAlt={"Mali satelit Terra iznad tamnog Zemljinog horizonta, oivičenog tankom plavom linijom atmosfere."}
      imageCredit={"Satelit Terra iznad Zemljinog horizonta. Urednička ilustracija: Novi Talas (AI)."}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        "NASA je 1. decembar odredila za kraj novih naučnih merenja satelita Terra. Lansiran 18. decembra 1999. i projektovan da radi šest godina, satelit je gotovo 27 godina posmatrao Zemlju iz orbite. Prestanak merenja i gašenje letelice nisu isti događaj. NASA planira da preostalim gorivom spusti orbitu, pa da u januaru 2027. isključi sve sisteme satelita.",
        "Terra je bila prva velika misija NASA-inog programa za posmatranje Zemlje. Njenih pet instrumenata pratilo je sneg i led, promene vegetacije, temperaturu i boju površine okeana, kao i čestice i gasove u atmosferi. Jedan instrument merio je i koliko energije Zemlja prima i koliko je vraća u svemir. Vrednost tih merenja bila je u tome što su naučnici mogli da ih čitaju zajedno: da, recimo, vide gde je šuma gorela i prate kuda je vetar nosio dim.",
        { type: "paragraph", content: <>{"Na osnovu snimaka instrumenta ASTER, istraživači su u časopisu "}<em>{"Nature"}</em>{" pokazali da su glečeri širom sveta od 2000. do 2019. gubili u proseku oko 267 milijardi tona leda godišnje i da se taj gubitak ubrzavao. U drugom istraživanju, satelitska merenja kojima je doprinela i Terra, zajedno sa merenjima toplote u okeanima, pokazala su da se od sredine 2005. do sredine 2019. približno udvostručila razlika između energije koju Zemlja prima i one koju vraća u svemir. Takve promene jedan prelet ne može da pokaže. Njihova mera nastaje poređenjem podataka prikupljanih iz godine u godinu."}</> },
        "Deo posmatranja nastavljaju noviji instrumenti, među njima VIIRS na satelitima NOAA-20 i NOAA-21, a Terrini podaci ostaju javno dostupni. Novi satelit može da snimi isti glečer, ali ne može da se vrati u 2000. godinu. Vrednost Terrine arhive zato nije samo u onome što je već pokazala. Dok nova merenja budu pristizala, ona će nam pomoći da odredimo kada su promene počele i koliko su se ubrzale.",
      ]}
    />
  );
}

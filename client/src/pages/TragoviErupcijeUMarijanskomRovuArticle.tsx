import ArticleTemplate from "@/components/ArticleTemplate";

export default function TragoviErupcijeUMarijanskomRovuArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/tragovi-erupcije-u-marijanskom-rovu"
      sectionLabel="NAŠA PLANETA"
      dateLabel="2. DECEMBAR 2026."
      title={"Tragovi erupcije u Marijanskom rovu"}
      deck={"Robotska ronilica pronašla je najdublje dosad poznate naslage eksplozivnog vulkanizma. Kako se magma raspršila pod tolikim pritiskom, još nije razjašnjeno."}
      deckBeforeImage
      imageSrc="/news/marijanski-rov-vulkanski-tragovi.webp"
      imageAlt={"Snop svetla robotske ronilice otkriva kamene naslage na padini rova."}
      imageCredit={"Snop svetla robotske ronilice otkriva kamene naslage na padini rova. Urednička ilustracija: Novi Talas (AI)."}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        { type: "paragraph", content: <>{"Na padini u južnom delu Marijanskog rova, u zapadnom Pacifiku, kamera robotske ronilice Džejson/Medeja snimila je ivice tankih slojeva vulkanske stene na 6.148 metara ispod površine. U uzorcima prikupljenim tokom zarona istraživači su pronašli uglaste komade stene i vulkanskog stakla povezane u čvrstu masu. U radu objavljenom 23. novembra u časopisu "}<em>{"Frontiers in Earth Science"}</em>{" opisuju ih kao najdublje dosad poznate naslage eksplozivnog vulkanizma u okeanu. Ronilica je 2024. snimila tragove nekadašnjih erupcija; erupciju nije posmatrala."}</> },
        "Na drugom snimku vide se ispucale vulkanske ploče na 6.334 metra. Brojka od 6.500 metara, koju navodi Reuters, odnosi se na dubinu do koje je ronilica mogla da istražuje dno, a ne na utvrđeni položaj vulkanskog otvora. Čelendžer dip, najdublja tačka rova, leži gotovo 11 kilometara ispod površine. Istraživači nisu našli otvor iz kojeg je izbio materijal niti su utvrdili tačnu starost naslaga.",
        "Na kopnu naglo širenje gasova može da rastrgne magmu. Više od šest kilometara pod morem pritisak vode snažno ograničava njihovo širenje. Autori pretpostavljaju da se iz magme izdvojio vreli fluid koji pod tim pritiskom nema jasnu granicu između tečnog i gasovitog stanja. Mogao je da rasprši magmu, ali se ne bi širio kao para pri manjem pritisku. Naslage upućuju na slabiji oblik eksplozivnog vulkanizma nego na kopnu, ali ne otkrivaju tačan mehanizam erupcije.",
        "Prema Međunarodnoj hidrografskoj organizaciji, po savremenim merilima kartirano je nešto manje od trećine svetskog okeanskog dna. Karta može da pokaže oblik padine, ali ne i da li je sloj na njoj ostavila erupcija. Za to su bili potrebni kamera, uzorci i pregled stena. Decenijama merimo dubinu Marijanskog rova, ali nam je tek pogled izbliza otkrio šta se dogodilo na jednoj njegovoj padini.",
      ]}
    />
  );
}

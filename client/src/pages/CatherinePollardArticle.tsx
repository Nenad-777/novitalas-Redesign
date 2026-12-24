import ArticleTemplate from "@/components/ArticleTemplate";

export default function CatherinePollardArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/prva-zena-na-celu-ujedinjenih-nacija"
      sectionLabel="GEOPOLITIKA"
      dateLabel="24. DECEMBAR 2026."
      title="Prvi put u istoriji, žena na čelu Ujedinjenih nacija"
      deck="Diplomatkinja iz Gvajane Ketrin Polard preuzeće 1. januara privremeno rukovođenje svetskom organizacijom, nakon što Savet bezbednosti nije uspeo da postigne dogovor o nasledniku Antonija Gutereša."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/catherine-pollard.jpg"
      imageAlt="Ketrin Polard, diplomatkinja iz Gvajane i dugogodišnja zvaničnica Ujedinjenih nacija."
      imageCredit={<>Foto: © <a className="underline underline-offset-2" href="https://www.flickr.com/photos/iaea_imagebank/54827045163">Dean Calma / IAEA</a> / <a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> (kadrirano).</>}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Osam decenija nakon osnivanja Ujedinjenih nacija, na čelo ove organizacije prvi put dolazi žena. "}<a className="underline underline-offset-2" href="https://transcripts.un.org/en/ga/81/55">{"Generalna skupština UN imenovala je 23. decembra Ketrin Polard za privremenu generalnu sekretarku"}</a>{", sa mandatom od 1. januara do 28. februara 2027. godine. Odluka je doneta aklamacijom, bez formalnog glasanja, na osnovu preporuke Saveta bezbednosti. Polard će naslediti Antonija Gutereša, kojem 31. decembra ističe drugi petogodišnji mandat."}</> },
        { type: "paragraph", content: "Rođena u Gvajani, šezdesetšestogodišnja Polard gotovo četiri decenije radi u sistemu Ujedinjenih nacija. Organizaciji se pridružila 1989. godine, a od 2019. obavlja funkciju podsekretarke za strategiju upravljanja, politiku i usklađenost sa propisima. Njeno dugogodišnje iskustvo u upravljanju institucijom dobija poseban značaj u trenutku kada političke podele među velikim silama otežavaju funkcionisanje svetske organizacije." },
        { type: "paragraph", content: <>{"Imenovanje privremene generalne sekretarke posledica je neuspeha Saveta bezbednosti da postigne saglasnost o Guterešovom nasledniku. Kako navodi "}<a className="underline underline-offset-2" href="https://apnews.com/article/0f15911af66bf8e17f5c923582916725">{"Associated Press"}</a>{", ni nakon jedanaest krugova neformalnog glasanja nije pronađen kandidat prihvatljiv za svih pet stalnih članica Saveta bezbednosti. Ujedinjene nacije prvi put od 1961. godine pribegavaju privremenom rukovodstvu. Polard će tokom dvomesečnog mandata raspolagati punim ovlašćenjima generalnog sekretara, ali, prema "}<a className="underline underline-offset-2" href="https://www.un.org/pga/wp-content/uploads/sites/111/2026/12/PGA81-Security-Council-Letter-Caretaker-Secretary-General-21-December-2026.pdf">{"rezoluciji Saveta bezbednosti 2846"}</a>{", neće biti razmatrana kao kandidatkinja za redovni mandat."}</> },
        { type: "paragraph", content: "Svih devet dosadašnjih generalnih sekretara Ujedinjenih nacija bili su muškarci. Imenovanje Ketrin Polard predstavlja istorijski trenutak za zastupljenost žena u međunarodnoj diplomatiji, ali istovremeno svedoči o dubini neslaganja unutar Saveta bezbednosti. Dok će svetska organizacija od januara prvi put imati ženu na čelu, pitanje njenog dugoročnog rukovodstva ostaje otvoreno." },
      ]}
    />
  );
}

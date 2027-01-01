import ArticleTemplate from "@/components/ArticleTemplate";

export default function SrbijaRuskiGas2027Article() {
  return (
    <ArticleTemplate
      path="/srbija/evropa-se-odrice-ruskog-gasa-gde-je-srbija"
      sectionLabel="SRBIJA"
      dateLabel="1. JANUAR 2027."
      title="Evropa se odriče ruskog gasa. Gde je Srbija?"
      deck="Zabrana uvoza ruskog tečnog prirodnog gasa u Evropsku uniju menja okolnosti u kojima će buduća vlada Srbije oblikovati odnose sa Briselom i Moskvom."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/srbija-ruski-gas-2027.jpg"
      imageAlt="Gasovod koji se račva u dva pravca kao simbol energetskih i spoljnopolitičkih izbora Srbije."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/srbija"
      backLabel="← Srbija"
      paragraphs={[
        { type: "paragraph", content: <>{"Od 1. januara Evropska unija više ne dozvoljava uvoz ruskog tečnog prirodnog gasa ni na osnovu ranije zaključenih dugoročnih ugovora. Prema odluci "}<a className="underline underline-offset-2" href="https://www.consilium.europa.eu/en/press/press-releases/2026/01/26/russian-gas-imports-council-gives-final-greenlight-to-a-stepwise-ban/">Saveta Evropske unije</a>{", zabrana preostalih isporuka gasovodima predviđena je za 30. septembar 2027, uz mogućnost ograničenog odlaganja do 1. novembra, ako Evropska komisija utvrdi rizik da ciljevi popunjenosti skladišta neće biti ispunjeni. Srbija, kao zemlja izvan Unije, nije neposredno obuhvaćena tim merama, a tranzit ruskog gasa kroz Bugarsku za potrebe srpskog tržišta ostaje dozvoljen. Ipak, promena evropske energetske politike dolazi u trenutku kada je ugovor Beograda sa Gaspromom produžen samo do kraja januara."}</> },
        { type: "paragraph", content: <>{"Studentska lista, koja je na oktobarskim izborima osvojila parlamentarnu većinu, protivila se uvođenju sankcija Rusiji. Mandatar za sastav nove vlade Dejan Šoškić u decembru je, kako je preneo "}<a className="underline underline-offset-2" href="https://www.blic.rs/biznis/soskic-o-sankcijama-rusiji-takva-odluka-mogla-bi-da-proizvede-negativne-posledice/s1gw7sc">Blic</a>{", ukazao na činjenicu da i sama Evropska unija kupuje ruski gas, ocenjujući da bi sankcije Moskvi proizvele negativne ekonomske posledice za Srbiju. Današnja zabrana menja okolnosti u kojima je taj argument iznet. Evropska unija će, međutim, tokom većeg dela 2027. godine još moći da uvozi ruski gas gasovodima na osnovu određenih postojećih ugovora."}</> },
        { type: "paragraph", content: <>{"Brisel od Srbije već godinama očekuje usklađivanje spoljne i bezbednosne politike sa zajedničkim evropskim stavovima. U "}<a className="underline underline-offset-2" href="https://enlargement.ec.europa.eu/document/download/521eb077-2033-495a-895f-2abc9e7593d9_en?filename=serbia-report-2026.pdf#page=114">izveštaju Evropske komisije o Srbiji za 2026. godinu</a>{" navedeno je da je stepen te usklađenosti iznosio 63 odsto početkom septembra, u odnosu na 67 odsto tokom 2025. godine, uz konstataciju da se Beograd nije pridružio sankcijama Rusiji zbog rata u Ukrajini. Političke promene u Srbiji otvaraju mogućnost za obnovu poverenja između Beograda i Brisela, ali same po sebi ne uklanjaju postojeća spoljnopolitička neslaganja."}</> },
        { type: "paragraph", content: "Izazov buduće vlade zato neće biti samo da ugovori povoljnu cenu gasa, već i da proširi prostor u kojem Srbija može samostalno da donosi spoljnopolitičke odluke. Gasovod prema Bugarskoj već omogućava snabdevanje iz Azerbejdžana i pristup grčkim terminalima, dok povezivanje sa drugim regionalnim tržištima zahteva dalja ulaganja. Smanjenje energetske zavisnosti Srbije tako postaje ne samo ekonomsko pitanje, već i pitanje njene spoljnopolitičke autonomije." },
      ]}
    />
  );
}

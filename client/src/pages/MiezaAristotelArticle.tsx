import ArticleTemplate from "@/components/ArticleTemplate";

export default function MiezaAristotelArticle() {
  return (
    <ArticleTemplate
      path="/kultura/u-svetu-u-kojem-je-aristotel-poducavao-aleksandra"
      sectionLabel="KULTURA"
      dateLabel="24. DECEMBAR 2026."
      title="U svetu u kojem je Aristotel podučavao Aleksandra"
      deck="Monumentalni mozaik otkriven u antičkoj Miezi, na severu Grčke, otvara novo poglavlje u razumevanju umetnosti i obrazovanja u doba Filipa II Makedonskog."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/aristotel-aleksandar-mieza.webp"
      imageAlt="Rimska staklena kameja plave boje sa portretom Aleksandra Makedonskog u lavljoj koži."
      imageCredit={<>Rimska staklena kameja sa portretom Aleksandra Makedonskog (I vek pre n. e. – III vek n. e.); ne prikazuje mozaik iz Mieze. Foto: <a className="underline underline-offset-2" href="https://www.metmuseum.org/art/collection/search/248229">The Metropolitan Museum of Art</a> / CC0 (Public Domain).</>}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/kultura"
      backLabel="← Kultura"
      paragraphs={[
        { type: "paragraph", content: <>{"Gotovo dvadeset četiri veka nakon što je Aristotel stigao u Miezu da podučava mladog Aleksandra, arheolozi su na mestu nekadašnjeg kraljevskog gimnazijuma otkrili monumentalni podni mozaik površine oko 150 kvadratnih metara. Nastao sredinom četvrtog veka pre nove ere, mozaik pripada kompleksu koji se smatra jednim od najznačajnijih obrazovnih središta antičke Makedonije. "}<a className="underline underline-offset-2" href="https://www.culture.gov.gr/el/Information/SitePages/view.aspx?nID=5875">{"Grčko Ministarstvo kulture"}</a>{" predstavilo je otkriće 21. decembra, ocenjujući ga kao jedno od najlepših sačuvanih ostvarenja ove vrste iz klasičnog perioda."}</> },
        { type: "paragraph", content: <>{"Od hiljada sitnih kamenčića antički umetnici oblikovali su raskošnu kompoziciju cvetova, isprepletanih biljaka i četiri mitološke figure nimfi, čija se tela stapaju sa vegetacijom. Mozaik je ukrašavao prostoriju za koju istraživači pretpostavljaju da je služila za svečane gozbe i simpozijume u vreme Filipa II. Arheolozi su do sada "}<a className="underline underline-offset-2" href="https://apnews.com/article/bd486931ac4f5d11db2bdcc9136b8c4e">{"očistili približno polovinu njegove površine"}</a>{", uklanjajući naslage zemlje, pepela i soli. Ostatak kompozicije trebalo bi da bude otkriven tokom naredne istraživačke sezone."}</> },
        { type: "paragraph", content: "U Miezi je Aristotel podučavao Aleksandra i mlade pripadnike makedonske aristokratije, od kojih će neki kasnije upravljati velikim delovima helenističkog sveta. Antički gimnazijum nije bio samo mesto fizičkog vežbanja, već i prostor intelektualnog i društvenog formiranja. Učenje filozofije, upoznavanje književnosti i negovanje umetničkog ukusa pripadali su obrazovanju generacije koja će iz temelja promeniti političku i kulturnu geografiju tada poznatog sveta." },
        { type: "paragraph", content: "Nije poznato da li su Aristotel i Aleksandar ikada boravili u dvorani čiji je pod sada otkriven. Ali njena raskoš govori o mestu koje je obrazovanje zauzimalo u ambicijama makedonskog dvora. Istorija je sačuvala imena filozofa i osvajača, dok su imena umetnika koji su stvarali svet oko njih uglavnom nestala. U Miezi danas ponovo otkrivamo delo njihovih ruku." },
      ]}
    />
  );
}

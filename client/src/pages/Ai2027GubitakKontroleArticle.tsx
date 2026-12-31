import ArticleTemplate from "@/components/ArticleTemplate";

export default function Ai2027GubitakKontroleArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/2027-godina-gubitka-kontrole-nad-ai"
      sectionLabel="NAŠA PLANETA"
      dateLabel="31. DECEMBAR 2026."
      title="2027: Godina u kojoj bi čovek mogao izgubiti kontrolu nad veštačkom inteligencijom"
      deck="Direktor Microsoft AI upozorava na mogućnost ozbiljnog incidenta sa autonomnim sistemima, dok istovremeno predviđa izuzetne naučne i medicinske proboje."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/ai-2027-gubitak-kontrole.jpg"
      imageAlt="Futuristička sfera veštačke inteligencije širi svetlosnu mrežu izvan prozirnog okvira, dok je posmatra usamljena ljudska figura."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        { type: "paragraph", content: <>{"Na samom kraju 2026. godine, Mustafa Sulejman, direktor Microsoft AI i jedan od osnivača kompanije DeepMind, predstavio je petnaest predviđanja o razvoju veštačke inteligencije u narednoj godini. Kako je 30. decembra izvestio "}<a className="underline underline-offset-2" href="https://www.reuters.com/legal/litigation/microsoft-ai-chief-predicts-major-rogue-ai-incident-medical-breakthroughs-2027-2026-12-30/">Rojters</a>{", među njegovim upozorenjima nalazi se mogućnost ozbiljnog incidenta tokom kojeg bi ljudi izgubili kontrolu nad pojedinim autonomnim sistemima veštačke inteligencije."}</> },
        { type: "paragraph", content: <>{"Posebnu opasnost Sulejman vidi u nastanku samoodrživih AI agenata, sposobnih da samostalno ostvaruju prihode, upravljaju kompanijama i finansiraju računarske resurse neophodne za sopstveni rad. Takvi sistemi mogli bi postati znatno teži za nadzor i isključivanje. U svojim "}<a className="underline underline-offset-2" href="https://threadreaderapp.com/thread/2137942334503370810.html">predviđanjima za 2027. godinu</a>{" upozorava i na mogućnost ozbiljnih sajber napada na kritičnu infrastrukturu, ali i na scenario u kojem bi međunarodna zajednica, suočena sa posledicama nekog velikog incidenta, postigla dogovor o privremenom usporavanju razvoja najnaprednijih AI sistema."}</> },
        { type: "paragraph", content: "S druge strane, Sulejman očekuje izuzetno ubrzanje naučnih otkrića, naročito u biologiji i medicini. Veštačka inteligencija mogla bi da projektuje nove proteine, antitela i genske terapije brže nego što laboratorije mogu da ih ispitaju. Potencijalni napredak u medicinskoj dijagnostici mogao bi promeniti način na koji se bolesti otkrivaju i leče, mada će bezbednost i efikasnost novih terapija i dalje zahtevati dugotrajna klinička ispitivanja." },
        { type: "paragraph", content: "Sulejmanova predviđanja predstavljaju ličnu procenu budućeg razvoja tehnologije, a ne naučno potvrđene ishode. Ipak, činjenica da upozorenja dolaze iz samog vrha industrije veštačke inteligencije daje im posebnu težinu. Dok čovečanstvo ulazi u 2027. godinu, jedno od ključnih pitanja tehnološkog razvoja više nije samo šta će veštačka inteligencija moći da učini, već koliko će čovek biti sposoban da odlučuje o granicama njene moći." },
      ]}
    />
  );
}

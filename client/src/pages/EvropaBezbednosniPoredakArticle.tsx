import ArticleTemplate from "@/components/ArticleTemplate";

export default function EvropaBezbednosniPoredakArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/vasington-novi-bezbednosni-poredak-evrope"
      sectionLabel="GEOPOLITIKA"
      dateLabel="22. DECEMBAR 2026."
      title="Vašington traži novi bezbednosni poredak Evrope"
      deck="Vašington razmatranje bezbednosnih garancija Ukrajini povezuje sa širim dogovorom evropskih država i Rusije o sprečavanju budućih sukoba na kontinentu."
      deckBeforeImage
      imageSrc="/news/evropa-novi-bezbednosni-poredak.jpg"
      imageAlt="Stilizovana mapa Evrope u obliku pregovaračkog stola preko kojeg se pružaju tri ljudske senke."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Sjedinjene Američke Države otvorile su pitanje koje prevazilazi okvire pregovora o završetku rata u Ukrajini. Džared Kušner, izaslanik američkog predsednika Donalda Trampa, u "}<a className="underline underline-offset-2" href="https://www.politico.eu/article/europe-eu-donald-trump-russia-vladimir-putin-rewrite-security-order/">{"pisanoj izjavi za Politico"}</a>{" poručio je da će Vašington moći da odluči o pružanju posleratnih bezbednosnih garancija Ukrajini tek kada bude utvrđen širi bezbednosni okvir između Evrope i Rusije. Prema američkom stanovištu, obaveze koje bi preuzeli Kijev i njegovi evropski saveznici, kao i dogovori sa Moskvom o smanjenju vojnih tenzija i sprečavanju budućih sukoba, moraju se razmatrati istovremeno."}</> },
        { type: "paragraph", content: <>{"Takav pristup nailazi na otpor pojedinih evropskih vlada. Predstavnici Litvanije i Švedske odbacuju mogućnost pregovora o novoj bezbednosnoj arhitekturi dok traju borbe u Ukrajini. Evropska komisija takođe smatra da ozbiljni razgovori o budućem bezbednosnom okviru mogu početi tek nakon uspostavljanja primirja. Kako prenosi "}<a className="underline underline-offset-2" href="https://www.pravda.com.ua/eng/news/2026/12/22/8068816/">{"Ukrainska pravda"}</a>{", među mogućim predmetima budućih pregovora pominju se kontrola naoružanja, obnavljanje komunikacije između NATO-a i Moskve i mehanizmi za sprečavanje vojnih incidenata. Konkretan američki predlog, međutim, još nije predstavljen javnosti."}</> },
        { type: "paragraph", content: <>{"U središtu diplomatskog neslaganja nalazi se pitanje evropskog poretka uspostavljenog nakon završetka Hladnog rata. Proširenje NATO-a, pravo država da samostalno biraju svoje saveze i načelo nepovredivosti međunarodno priznatih granica decenijama su oblikovali evropsku bezbednost. Moskva već godinama "}<a className="underline underline-offset-2" href="https://www.reuters.com/business/aerospace-defense/natos-eastern-positions-not-up-discussion-any-peace-talks-rutte-says-2026-12-07/">{"zahteva ograničavanje vojnog prisustva NATO-a u istočnoj Evropi"}</a>{", dok evropske države koje se protive reviziji postojećeg poretka upravo rusku invaziju na Ukrajinu smatraju dokazom neophodnosti njegovog očuvanja. Američka inicijativa sada ponovo otvara pitanje odnosa između suverenog izbora pojedinačnih država i bezbednosnih interesa velikih sila."}</> },
        { type: "paragraph", content: <>{"Razlika između Vašingtona i evropskih prestonica nije samo u redosledu diplomatskih koraka. Dok evropski zvaničnici primirje vide kao preduslov za razgovore o budućnosti kontinenta, američka administracija širi bezbednosni dogovor posmatra kao sastavni deo procesa okončanja rata. Od ishoda tih pregovora mogla bi zavisiti ne samo budućnost Ukrajine već i uloga Sjedinjenih Država u evropskoj bezbednosti tokom narednih decenija."}</> },
      ]}
    />
  );
}

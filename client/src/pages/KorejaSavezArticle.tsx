import ArticleTemplate from "@/components/ArticleTemplate";

export default function KorejaSavezArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/tramp-preti-seulu-povlacenjem-vojske"
      sectionLabel="GEOPOLITIKA"
      dateLabel="19. DECEMBAR 2026."
      title="Tramp preti Seulu povlačenjem američke vojske"
      deck="Predsednik SAD povezao je troškove vojnog prisustva u Južnoj Koreji s trgovinskim pregovorima, dok za 2027. najavljuje mogućnost susreta s Kim Džong Unom."
      deckBeforeImage
      imageSrc="/news/koreja-saveznistvo-na-niti.jpg"
      imageAlt="Tamna silueta Korejskog poluostrva iznad jedne zategnute crvene niti."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Donald Tramp je u petak na Floridi, pred razgovor sa južnokorejskim predsednikom Li Dže Mjungom, "}<a className="underline underline-offset-2" href="https://www.whitehouse.gov/videos/president-trump-greets-the-president-of-the-republic-of-korea-2/">{"pomenuo mogućnost povlačenja američkih snaga"}</a>{" iz Južne Koreje ako dve zemlje ne postignu dogovor o trgovini i troškovima vojnog prisustva. Na istom susretu rekao je da očekuje sastanak sa severnokorejskim vođom Kim Džong Unom tokom 2027. godine. Odluka o povlačenju nije objavljena, a ni Pjongjang nije javno potvrdio susret."}</> },
        { type: "paragraph", content: <>{"Američko vojno prisustvo počiva na savezu sklopljenom 1953, po završetku borbi u Korejskom ratu. U Južnoj Koreji danas je raspoređeno oko 28.500 američkih vojnika, a Seul već učestvuje u troškovima njihovog boravka prema sporazumu sklopljenom 2024. godine. Tramp je pitanje tih troškova sada izričito povezao s američkim trgovinskim deficitom. Prema "}<a className="underline underline-offset-2" href="https://www.president.go.kr/briefings/GZUcQ1U9">{"saopštenju južnokorejskog predsedništva"}</a>{", dvojica lidera dogovorila su se da nastave razgovore o trgovinskoj neravnoteži. Novi dogovor o finansiranju američkog vojnog prisustva nije saopšten."}</> },
        { type: "paragraph", content: <>{"Li je od Trampa zatražio da ubrza sprovođenje dogovora postignutih prošle godine u Gjongdžuu, uključujući saradnju u oblasti nuklearne energije i razvoj podmornica na nuklearni pogon. Podržao je i obnovu razgovora Vašingtona s Pjongjangom. Trampova najava, međutim, nema ni datum ni potvrdu druge strane. "}<a className="underline underline-offset-2" href="https://www.reuters.com/world/asia-pacific/trump-says-meeting-with-north-korean-leader-will-be-scheduled-next-year-2026-12-18/">{"Reuters je izvestio"}</a>{" da severnokorejska misija pri Ujedinjenim nacijama nije odmah odgovorila na upit o mogućem sastanku."}</> },
        { type: "paragraph", content: <>{"Američke snage u Južnoj Koreji služe odvraćanju napada sa severa, a o podeli troškova dve vlade već imaju okvir za pregovore. Novost je to što je Tramp ostanak tih snaga javno vezao i za trgovinski bilans. Čak i ako se broj vojnika ne promeni, Seul sada mora da proceni koliko može da se osloni na američko vojno prisustvo dok s Vašingtonom pregovara o trgovini, a Vašington istovremeno traži način da ponovo razgovara s Pjongjangom."}</> },
      ]}
    />
  );
}

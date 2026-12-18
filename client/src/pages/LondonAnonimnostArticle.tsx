import ArticleTemplate from "@/components/ArticleTemplate";

export default function LondonAnonimnostArticle() {
  return (
    <ArticleTemplate
      path="/obavestajni-izvori/london-kraj-anonimnosti-na-ulicama"
      sectionLabel="OBAVEŠTAJNI IZVORI"
      dateLabel="19. DECEMBAR 2026."
      title="London: Kraj anonimnosti na ulicama?"
      deck="Britanska prestonica uvodi fiksne kamere za prepoznavanje lica, otvarajući pitanje granice između javne bezbednosti i prava na privatnost."
      deckBeforeImage
      imageSrc="/news/grad-koji-prepoznaje-svako-lice.jpg"
      imageAlt="Na crno-beloj ilustraciji londonske ulice tanki tamnocrveni kvadrat izdvaja jedno lice u gomili."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/obavestajni-izvori"
      backLabel="← Obaveštajni izvori"
      paragraphs={[
        { type: "paragraph", content: <>{"Londonska policija "}<a className="underline underline-offset-2" href="https://news.met.police.uk/news/met-installs-static-live-facial-recognition-cameras-in-the-west-end-for-the-first-time-516216">{"saopštila je 17. decembra"}</a>{" da su u Vest Endu, jednom od najposećenijih delova britanske prestonice, prvi put postavljene fiksne kamere za prepoznavanje lica u realnom vremenu. Kamere na Lester skveru i u ulici Vilijers trebalo bi da budu uvedene u operativnu upotrebu početkom 2027. godine. Sistem analizira biometrijske karakteristike lica prolaznika i upoređuje ih sa fotografijama osoba koje se nalaze na posebno formiranim policijskim listama, upozoravajući službenike na moguća podudaranja."}</> },
        { type: "paragraph", content: <>{"Prema detaljnom izveštaju londonske policije, primena ove tehnologije doprinela je da od 11. septembra 2025. do 10. septembra 2026. bude zabeleženo 1.680 hapšenja. Tokom istog perioda sistem je korišćen u 317 policijskih operacija. Za razliku od dosadašnje prakse, koja je uglavnom podrazumevala upotrebu specijalizovanih vozila, fiksne kamere omogućavaju da biometrijski nadzor postane redovniji deo policijskog rada. Policija navodi da kamere neće biti neprekidno aktivne, da će građani tokom operacija biti obavešteni o njihovoj upotrebi i da će posebno formirane liste biti brisane po završetku svake operacije."}</> },
        { type: "paragraph", content: <>{"Organizacije za zaštitu građanskih sloboda upozoravaju, međutim, da širenje ove tehnologije nosi rizike od masovnog nadzora, pogrešne identifikacije i diskriminacije. "}<a className="underline underline-offset-2" href="https://www.libertyhumanrights.org.uk/issue/liberty-responds-to-plans-for-facial-recognition-expansion-in-londons-west-end/">{"Britanska organizacija Liberty"}</a>{" zalaže se za obustavljanje njene primene dok ne budu uspostavljene snažnije zakonske garancije. "}<a className="underline underline-offset-2" href="https://questions-statements.parliament.uk/written-statements/detail/2026-11-04/hlws455">{"Britanska vlada priprema novi regulatorni okvir"}</a>{", dok se rasprava vodi o tome ko može biti predmet biometrijskog nadzora, pod kojim uslovima i uz kakvu institucionalnu kontrolu."}</> },
        { type: "paragraph", content: <>{"Tradicionalni video-nadzor beleži prisustvo čoveka u prostoru. Biometrijski nadzor omogućava da se njegovo lice poveže sa identitetom. Ta razlika menja prirodu odnosa između pojedinca i države. Dok policija u novoj tehnologiji vidi efikasnije sredstvo za borbu protiv kriminala, pred savremenim društvima nalazi se pitanje kako sačuvati pravo na anonimnost u javnom prostoru, a istovremeno odgovoriti na legitimne potrebe bezbednosti."}</> },
      ]}
    />
  );
}

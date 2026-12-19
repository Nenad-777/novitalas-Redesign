import ArticleTemplate from "@/components/ArticleTemplate";

export default function NemackaObavestajneSluzbeArticle() {
  return (
    <ArticleTemplate
      path="/obavestajni-izvori/nemacka-nova-ovlascenja-tajnih-sluzbi"
      sectionLabel="OBAVEŠTAJNI IZVORI"
      dateLabel="19. DECEMBAR 2026."
      title="Nemačke tajne službe dobijaju pravo da intervenišu"
      deck="Reforma obaveštajnog zakonodavstva dopušta službama da u izuzetnim okolnostima same spreče napad i otvara pitanje granica njihovih ovlašćenja."
      deckBeforeImage
      imageSrc="/news/nemacka-obavestajne-sluzbe.jpg"
      imageAlt="Monumentalna ljudska senka pruža se preko kamenog platoa prema Brandenburškoj kapiji u Berlinu."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/obavestajni-izvori"
      backLabel="← Obaveštajni izvori"
      paragraphs={[
        { type: "paragraph", content: <>{"Bundesrat je 18. decembra propustio reformu nemačkog obaveštajnog zakonodavstva bez upućivanja teksta posredničkom odboru. "}<a className="underline underline-offset-2" href="https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=1043">{"Bundestag ju je 13. novembra usvojio"}</a>{" sa 308 glasova za, 190 protiv i 71 uzdržanim. Zakon proširuje ovlašćenja spoljne obaveštajne službe (BND) i Savezne službe za zaštitu ustavnog poretka (BfV). Većina odredaba trebalo bi da stupi na snagu 31. decembra."}</> },
        { type: "paragraph", content: <>{"BND će pod zakonskim uslovima moći da interveniše protiv neposredne opasnosti po Nemačku ili dugotrajne i planske pretnje strane sile. BfV dobija uže ovlašćenje da spreči štetu od posebno teških pretnji, uz prethodnu potvrdu zakonitosti nezavisnog nadzornog tela. "}<a className="underline underline-offset-2" href="https://dserver.bundestag.de/brd/2026/0694-26.pdf">{"Zakon"}</a>{" uređuje i pristup elektronskim uređajima, biometrijsko poređenje i upotrebu veštačke inteligencije u analizi podataka. U okviru strateškog nadzora BND će moći da čuva sadržaj komunikacija do šest meseci, a podatke o vezama do 13 meseci. Parlamentarni nadzor ostaje, dok se nezavisna provera zakonitosti objedinjuje u Kontrolnom savetu."}</> },
        { type: "paragraph", content: <>{"Istorijski značaj ove odluke prevazilazi pitanje savremene tehnologije. Iskustvo nacističke diktature oblikovalo je posleratnu nemačku bezbednosnu arhitekturu, zasnovanu na razdvajanju policijskih i obaveštajnih funkcija. Nasleđe istočnonemačkog Štazija dodatno je učvrstilo nepoverenje prema koncentraciji nadzornih ovlašćenja u rukama države. Dok vlada reformu obrazlaže pretnjama od špijunaže, terorizma i hibridnih operacija, kritičari su na "}<a className="underline underline-offset-2" href="https://www.bundestag.de/presse/hib/kurzmeldungen-1224222">{"saslušanju u Bundestagu"}</a>{" upozorili da zaštitna ovlašćenja BfV-a mogu zamagliti granicu između rada obaveštajnih službi i policije."}</> },
        { type: "paragraph", content: <>{"Nemačka ovom reformom nastoji da ojača sopstvenu sposobnost odgovora na međunarodne bezbednosne izazove. Njene službe će u određenim okolnostima moći da intervenišu tamo gde su dosad pre svega prikupljale podatke i upozoravale na opasnost. Za državu čija je demokratija građena na ograničavanju moći bezbednosnog aparata, pravi izazov biće da nova ovlašćenja ne potisnu načela zbog kojih su ta ograničenja svojevremeno i uspostavljena."}</> },
      ]}
    />
  );
}

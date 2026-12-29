import ArticleTemplate from "@/components/ArticleTemplate";

export default function SvetReagujeNaNapadNaKubuArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/svet-reaguje-na-napad-na-kubu"
      sectionLabel="GEOPOLITIKA"
      dateLabel="29. DECEMBAR 2026."
      title="Svet reaguje na napad na Kubu: Vašington sve usamljeniji"
      deck="Američka vojna intervencija izazvala je protivljenje brojnih država, uključujući tradicionalne saveznike Vašingtona, dok je vanredna sednica Saveta bezbednosti UN završena bez konkretne odluke."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/kuba-medjunarodno-pravo-reakcije-sveta.webp"
      imageAlt="Sala Saveta bezbednosti Ujedinjenih nacija u Njujorku, 6. septembra 2024. godine, arhivska fotografija."
      imageCredit={<>Foto: James D. Forrester / <a href="https://commons.wikimedia.org/wiki/File:United_Nations_Headquarters_-_Security_Council_chamber,_angled_view_(cropped).jpg" className="underline underline-offset-2">Wikimedia Commons</a> / <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-2">CC BY 4.0</a> (arhivska fotografija, 6. septembar 2024, kadrirano).</>}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Dan nakon američkog vojnog napada na Kubu, međunarodna zajednica suočila se sa novim izazovom za globalni mir i bezbednost. Na vanrednoj sednici "}<a className="underline underline-offset-2" href="https://transcripts.un.org/en/sc/10314">{"Saveta bezbednosti Ujedinjenih nacija"}</a>{", održanoj 29. decembra, Francuska i Velika Britanija uskratile su podršku vojnoj akciji svog dugogodišnjeg saveznika. Francuska je napad ocenila kao kršenje međunarodnog prava, dok je britanska predstavnica istakla da nisu predočeni dokazi koji bi opravdali upotrebu vojne sile."}</> },
        { type: "paragraph", content: <>{"Rusija i Kina osudile su američku intervenciju, zahtevajući poštovanje kubanskog suvereniteta. Brazil, Kanada i Meksiko zajednički su pozvali na obustavu daljih vojnih akcija i poštovanje međunarodnog prava, dok je saopštenje "}<a className="underline underline-offset-2" href="https://www.eeas.europa.eu/eeas/us-cuba-statement-high-representative-latest-developments-0_en">{"Evropske unije"}</a>{", kojim se poziva na uzdržanost i povratak diplomatiji, podržalo 26 od 27 država članica. Generalni sekretar UN Antonio Gutereš upozorio je na kršenje međunarodnog prava i opasnost od širenja sukoba koji bi dodatno ugrozio stanovništvo Kube."}</> },
        { type: "paragraph", content: <>{"Američki ambasador pri UN Majk Volc branio je odluku predsednika Donalda Trampa tvrdnjom da je Kuba predstavljala rastuću vojnu pretnju Sjedinjenim Državama. Havana je odbacila te optužbe, dok "}<a className="underline underline-offset-2" href="https://www.reuters.com/legal/government/trump-faces-mounting-questions-over-cuba-strikes-us-weighs-next-steps-2026-12-29/">{"Reuters"}</a>{", pozivajući se na dvojicu američkih zvaničnika, izveštava da obaveštajni nalazi ne ukazuju na sposobnost Kube da bespilotnim letelicama napadne američku teritoriju. U samim Sjedinjenim Državama demokratski zakonodavci najavljuju inicijativu za ograničavanje daljih vojnih operacija."}</> },
        { type: "paragraph", content: "Povelja Ujedinjenih nacija zabranjuje upotrebu sile protiv teritorijalnog integriteta i političke nezavisnosti država, uz izuzetke koji se odnose na pravo na samoodbranu i mere koje odobri Savet bezbednosti. Uprkos brojnim kritikama američke intervencije, vanredna sednica završena je bez usvajanja konkretnih mera. Kubanska kriza tako ponovo otvara jedno od temeljnih pitanja savremenog sveta: može li međunarodni pravni poredak zaštititi suverenitet država ukoliko njegova primena zavisi od volje najmoćnijih?" },
      ]}
    />
  );
}

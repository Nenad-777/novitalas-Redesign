import ArticleTemplate from "@/components/ArticleTemplate";

export default function SrbijaNoviEkonomskiModelArticle() {
  return (
    <ArticleTemplate
      path="/srbija/srbija-novi-ekonomski-model"
      sectionLabel="SRBIJA"
      dateLabel="25. DECEMBAR 2026."
      title="Srbija pred novim ekonomskim modelom"
      deck="Bečki institut za međunarodne ekonomske studije predlaže promenu razvojne politike Srbije, sa snažnijim osloncem na domaću privredu, tehnološke inovacije i produktivnost."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/srbija-novi-ekonomski-model.jpg"
      imageAlt="Otvorena knjiga iz čijih stranica izrastaju krovovi fabričkih hala."
      imageCredit="Ilustracija: Novi Talas / AI."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/srbija"
      backLabel="← Srbija"
      paragraphs={[
        { type: "paragraph", content: <>{"Srbija je između 2016. i 2025. godine ostvarivala prosečan godišnji privredni rast od 3,4 odsto, prvenstveno zahvaljujući potrošnji stanovništva, javnim investicijama i prilivu stranog kapitala. Istovremeno, investicije domaćih privatnih preduzeća godinama stagniraju na nivou od oko tri odsto bruto domaćeg proizvoda. U analizi "}<a className="underline underline-offset-2" href="https://wiiw.ac.at/n-756.html">{"Bečkog instituta za međunarodne ekonomske studije"}</a>{", čije su ključne preporuke predstavljene 22. decembra, ekonomisti Ričard Grivson, Mario Holcner, Branimir Jovanović i Ana Milinković ukazuju na potrebu za drugačijim pristupom ekonomskom razvoju Srbije. Posebno je ilustrativan podatak da je tokom 2024. godine za privlačenje investitora bilo opredeljeno oko 200 miliona evra, dok je za programe podrške inovacijama u domaćim preduzećima bilo predviđeno svega šest miliona."}</> },
        { type: "paragraph", content: <><a className="underline underline-offset-2" href="https://wiiw.ac.at/what-economic-policies-should-the-new-serbian-government-pursue-dlp-7825.pdf">{"Autori studije"}</a>{" predlažu osnivanje državne razvojne banke koja bi domaćim preduzećima omogućila pristup dugoročnom finansiranju, modernizaciji proizvodnje i izlasku na međunarodna tržišta. Najveći razvojni potencijal prepoznaju u poljoprivredno-prehrambenom sektoru i energetici, ali i u informacionim tehnologijama, automobilskoj industriji i turizmu. Strane investicije zadržale bi značajnu ulogu, ali bi kriterijumi za njihovo subvencionisanje bili drugačiji: prednost bi imali projekti koji uključuju domaće dobavljače, omogućavaju transfer tehnologije i stvaraju veću dodatu vrednost unutar Srbije. Preduslov za uspeh razvojne banke, upozoravaju ekonomisti, jeste profesionalno i nezavisno upravljanje, uz transparentne kriterijume finansiranja."}</> },
        { type: "paragraph", content: "Predložena promena ekonomskog modela obuhvata i drugačiju raspodelu javnih investicija. Umesto daljeg širenja mreže autoputeva i finansiranja skupih projekata poput EXPO 2027, Bečki institut preporučuje veća ulaganja u železnicu, elektroenergetsku mrežu, obnovljive izvore energije i sisteme za upravljanje otpadom. Posebna pažnja posvećena je stambenoj politici, zdravstvu i socijalnoj zaštiti. Kao jedan od mogućih izvora finansiranja ovih reformi, autori predlažu progresivnije oporezivanje visokih primanja i ukidanje gornje granice osnovice za obračun socijalnih doprinosa, što bi, prema simulaciji zasnovanoj na podacima za 2025. godinu, moglo da donese dodatnih 870 miliona evra godišnje." },
        { type: "paragraph", content: "Dosadašnji razvojni model omogućio je Srbiji da privuče međunarodne kompanije, poveća izvoz i postane deo evropskih proizvodnih lanaca. Izazov naredne decenije biće da domaća preduzeća u tim lancima zauzmu značajnije mesto, ne samo kao dobavljači radne snage i komponenti već i kao nosioci tehnološkog razvoja. Pitanje budućnosti srpske ekonomije zato nije samo koliko će kapitala ući u zemlju, već koliko će znanja, tehnologije i novostvorene vrednosti u njoj ostati." },
      ]}
    />
  );
}

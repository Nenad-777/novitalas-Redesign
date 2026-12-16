import ArticleTemplate from "@/components/ArticleTemplate";

export default function G20MajamiArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/g20-svet-izmedju-saradnje-i-suparnistva"
      sectionLabel="GEOPOLITIKA"
      dateLabel="15. DECEMBAR 2026."
      title="Tramp je objavio deklaraciju G20. Brazil je rekao ne."
      deck="Bela kuća objavila je završni tekst koji Brazil nije podržao. U njemu se poziva na sigurnije snabdevanje energijom, ali svaka članica zadržava pravo da bira sopstvene izvore."
      deckBeforeImage
      imageSrc="/news/g20-samit-2026.jpg"
      imageAlt="Kružni konferencijski sto sa obrisima kontinenata, posmatran odozgo."
      imageCredit="Ilustracija: Novi Talas / AI"
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Bela kuća je na kraju samita G20 objavila "}<a className="underline underline-offset-2" href="https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/">{"Deklaraciju iz Dorala"}</a>{", ali bez saglasnosti svih učesnika. Brazil "}<a className="underline underline-offset-2" href="https://www1.folha.uol.com.br/mundo/2026/12/sem-assinatura-do-brasil-casa-branca-divulga-texto-final-sobre-g20.shtml">{"nije potpisao završni tekst"}</a>{". Uoči samita, Brazil se, "}{"prema Reutersu"}{", protivio američkim predlozima o trgovini i energetici. Najopipljiviji trgovinski pomaci na "}{"samitu G20 u Majamiju, 14. i 15. decembra"}{" stigli su iz zasebnih pregovora. Vašington i Nju Delhi "}{"saopštili su"}{" da su u najvećoj meri završili pregovore o privremenom trgovinskom sporazumu, koji tek treba potpisati. Donald Tramp i vijetnamski lider To Lam "}{"potpisali su zajedničku izjavu"}{" o sličnom napretku, ali ne i sam trgovinski sporazum."}</> },
        { type: "paragraph", content: <>{"Američko-kineski spor pokazuje zašto je teže utvrditi pravila za sve. Dok je Tramp na plenarnoj sednici branio carine kao podsticaj ulaganjima, "}{"Si Đinping"}{" zagovarao je rešavanje trgovinskih neravnoteža bez novih prepreka. Njihov odvojeni razgovor zakazan je za utorak uveče po lokalnom vremenu. "}<a className="underline underline-offset-2" href="https://www.reuters.com/world/china/trump-xi-take-centre-stage-g20-trade-truce-nears-expiry-2026-12-15/">{"Prema Reutersu"}</a>{", dosadašnje trgovinsko primirje, kojim su obuzdane carine i delimično obnovljen izvoz retkih zemnih elemenata iz Kine, ističe 10. januara. Njegovo produženje još nije potvrđeno. Američki zvaničnik rekao je Reutersu da kontrole izvoza naprednih čipova nisu na dnevnom redu tog razgovora."}</> },
        { type: "paragraph", content: <>{""}{"Evropska unija"}{" zagovarala je otvorenu trgovinu zasnovanu na pravilima, dok su evropski lideri tražili da Moskva okonča rat u Ukrajini. Vladimir Putin "}{"obratio se video-vezom"}{"; ukrajinski predsednik nije pozvan. Domaćin nije pozvao ni Južnu Afriku, članicu G20, ni čelnike MMF-a i Svetske banke. Istovremeno, "}{"Brazil, Kanada i Meksiko"}{" dogovorili su okvir za saradnju, uključujući kritične sirovine, a "}{"Turska, Kazahstan i Uzbekistan"}{" podržali su deklaraciju o planiranom saobraćajnom koridoru preko Jermenije. Nijedan od tih dogovora nije odluka G20."}</> },
        { type: "paragraph", content: <>{"Carine su samo deo onoga o čemu se u Majamiju pregovara. Jedno je otvoriti tržište za uvoz, a drugo utvrditi ko može da kupuje napredne čipove, iz kojih izvora će industrija nabavljati sirovine i kuda će roba prolaziti. Dve ili tri zemlje mogu zasebno da reše poneko od tih pitanja, ali njihovi dogovori ne daju predvidiva pravila ostalima, iako zavise od istih tržišta i dobavljača. To je posao za zajednički sto G20, za kojim je u Majamiju zasad bilo lakše govoriti o otvorenoj trgovini nego odlučiti šta ona znači kada se interesi članica raziđu."}</> },
      ]}
    />
  );
}

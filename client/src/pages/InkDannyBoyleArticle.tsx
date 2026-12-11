import ArticleTemplate from "@/components/ArticleTemplate";

export default function InkDannyBoyleArticle() {
  return (
    <ArticleTemplate
      path="/kultura/mastilo-i-moc-ink-deni-bojl"
      sectionLabel="KULTURA"
      dateLabel="11. DECEMBAR 2026."
      title="Mastilo i moć: Novi film Denija Bojla o rađanju medijskog populizma"
      deck="Novi film oskarovca Denija Bojla vraća nas u London 1969. godine, kada su Rupert Mardok i urednik Lari Lamb započeli transformaciju britanske štampe, čije posledice prepoznajemo i u savremenom medijskom svetu."
      deckBeforeImage
      imageSrc="/news/ink-premijera-toronto.jpg"
      imageAlt="Gaj Pirs, Džek O’Konel i Deni Bojl na premijeri filma „Ink“ u Torontu. Foto: Gabriel Hutchinson / Wikimedia Commons, CC BY-SA 4.0."
      imageCredit={<>Fotografija za naslovnu: Gabriel Hutchinson / <a className="underline" href="https://commons.wikimedia.org/wiki/File:2026_Toronto_International_Film_Festival_-_Ink_02.jpg">Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Format prilagođen bez kropovanja.</>}
      videoHero={{ youtubeId: "IdIaiqvtUCw", title: "Ink: zvanični trejler", credit: "Zvanični trejler filma „Ink“ | YouTube / Netflix", placement: "afterDeck" }}
      backHref="/kultura"
      backLabel="← Kultura"
      paragraphs={[
        "Više od pola veka pre nego što će društvene mreže i algoritmi početi da određuju šta privlači pažnju javnosti, dvojica ljudi u jednoj londonskoj redakciji odlučila su da promene pravila novinarstva. Upravo o tome govori „Ink“ (Mastilo), novi film britanskog reditelja Denija Bojla, autora kultnog „Trejnspotinga“ i oskarovskog ostvarenja „Milioner iz blata“. Film, koji je u septembru otvorio 83. Međunarodni filmski festival u Veneciji, danas počinje da se prikazuje u odabranim američkim bioskopima.",
        "Zasnovan na istoimenom pozorišnom komadu britanskog dramskog pisca Džejmsa Grejama iz 2017. godine, film prati Ruperta Mardoka, australijskog medijskog preduzetnika koji 1969. godine preuzima britanski list „The Sun“ i poverava njegovo uređivanje Lariju Lambu. U borbi protiv etablirane britanske štampe, njih dvojica stvaraju novine u kojima senzacionalizam, seksualnost, sport, skandali i privatni životi javnih ličnosti dobijaju sve značajnije mesto. Mardoka tumači Gaj Pirs, Lamba Džek O’Konel, dok Kler Foj igra novinarku Džuls Dejvis, fiktivni lik inspirisan stvarnim ličnostima tog vremena.",
        "Bojl je u razgovorima povodom filma isticao da mu namera nije bila da Mardoka od početka prikaže kao negativca. Naprotiv, reditelja zanima kako je pobuna protiv zatvorenog i elitističkog medijskog establišmenta, u početku doživljavana kao demokratizacija štampe, prerasla u poslovni model zasnovan na bespoštednoj borbi za pažnju čitalaca. Dinamičnom kamerom, energičnom montažom i pank estetikom, Bojl prenosi atmosferu redakcije u kojoj se granica između novinarske ambicije i komercijalnog interesa postepeno gubi.",
        "Posebna aktuelnost ovog filma leži u činjenici da se pitanja koja su nekada bila vezana za tiraž dnevnih novina danas postavljaju u kontekstu digitalnih platformi, algoritama i ekonomije pažnje. Koliko mediji oblikuju ukus i mišljenje publike, a koliko im se prilagođavaju? I gde prestaje demokratizacija informisanja, a počinje eksploatacija ljudske radoznalosti? Bojl se ovim pitanjima vraća kroz istoriju jedne novinske redakcije, u vreme kada se moć medija još merila brojem prodatih primeraka.",
      ]}
    />
  );
}

import ArticleTemplate from "@/components/ArticleTemplate";

export default function MoskvaSporniTranskriptArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/moskva-london-pariz-sporni-transkript"
      sectionLabel="GEOPOLITIKA"
      dateLabel="4. DECEMBAR 2026."
      title="Kako je sporni transkript izazvao diplomatski sukob s Moskvom"
      deck="London i Pariz kažu da razgovora o Ukrajini nije bilo. Kremlj se poziva na dokument čija autentičnost nije potvrđena da bi doveo u pitanje učešće Evrope u mirovnim pregovorima."
      deckBeforeImage
      imageSrc="/news/sporni-transkript-moskva.png"
      imageAlt="Prazan papir na diplomatskom stolu između obrisa Londona, Pariza i Moskve."
      imageCredit="Sporni dokument između Moskve, Londona i Pariza. Urednička ilustracija: Novi Talas (AI)."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        "Britanski ambasador Najdžel Kejsi i francuski ambasador Nikola de Rivijer odvojeno su u petak razgovarali u ruskom Ministarstvu spoljnih poslova. Moskva ih je pozvala zbog dokumenta predstavljenog kao transkript telefonskog razgovora britanskog premijera Endija Bernama i francuskog predsednika Emanuela Makrona. London i Pariz zajednički su saopštili da takvog razgovora nije bilo. Francusko ministarstvo istog je dana pozvalo ruskog otpravnika poslova da mu prenese protest.",
        "Jedan od prvih javnih tragova dokumenta vodi do anonimnog naloga na platformi Medium. Tekst na japanskom, uz engleski prevod, navodni razgovor smešta u 16. oktobar. Bernamu i Makronu pripisuje razgovor o produžavanju rata do 2029. i blokadi Kalinjingrada i Krima, koji je Rusija anektirala 2014. Dokument su početkom decembra preneli ruski proratni blogeri i državne novinske agencije. Nije objavljen audio-snimak na osnovu kojeg bi se navodi mogli proveriti.",
        "Portparol Kremlja Dmitrij Peskov rekao je da Moskva ne sumnja u autentičnost dokumenta i da njegov navodni sadržaj dovodi u pitanje učešće evropskih zemalja u pregovorima. Rusko ministarstvo je zadržalo pravo na odgovor, ne navodeći konkretne mere. Nezavisni ruski medij Meduza, pozivajući se na dva neimenovana izvora, povezao je objavu s konsultantima bliskim Kremlju. Njihova uloga u ovom slučaju nije nezavisno potvrđena.",
        "London i Pariz traže da u narednoj rundi razgovora, uz Ukrajinu i SAD, učestvuje i evropski pregovarački tim. U petak su u Parizu zajedno vodili konferenciju o sprečavanju zaobilaženja sankcija preko ruske flote iz senke. Saradnja dveju zemalja se nastavlja, a najkonkretnija posledica spora za sada je diplomatska: London i Pariz morali su javno da brane svoju ulogu u pregovorima i da odgovaraju na tvrdnje iz dokumenta čije poreklo nije utvrđeno.",
      ]}
    />
  );
}

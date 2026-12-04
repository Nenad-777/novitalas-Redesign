import ArticleTemplate from "@/components/ArticleTemplate";

export default function NisPancevoVasingtonArticle() {
  return (
    <ArticleTemplate
      path="/srbija/nis-rafinerija-pancevo-ofac-licenca"
      sectionLabel="SRBIJA"
      dateLabel="4. DECEMBAR 2026."
      title="Zašto sudbina rafinerije u Pančevu zavisi od Vašingtona?"
      deck="Dozvola za rad ističe 11. decembra. Mađarski MOL ima odvojena odobrenja za pregovore i pripremne poslove, ali kupoprodaja ruskog udela nije završena."
      deckBeforeImage
      imageSrc="/news/pancevo-marek-slusarczyk.jpg"
      imageAlt="Arhivski snimak Rafinerije nafte u Pančevu iz vazduha."
      imageCredit={<>{"Rafinerija NIS-a u Pančevu, arhivski snimak iz 2013. Foto: Marek Ślusarczyk / "}<a href="https://commons.wikimedia.org/wiki/File:042_Pancevo_refinery,_Serbia.jpg">Wikimedia Commons</a>{", "}<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>{"."}</>}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/srbija"
      backLabel="← Srbija"
      paragraphs={[
        "Naftna industrija Srbije zatražila je 3. decembra od američkog Ministarstva finansija novu posebnu licencu za nastavak poslovanja. Postojeća važi do 11. decembra, a odluka o zahtevu do petka nije javno objavljena. „Nedeljnik“ je u međuvremenu izvestio da se za ruski udeo interesuju investitori iz Teksasa i jedna evropska kompanija. Imena nisu objavljena i nema nezavisne potvrde da su podneli ponudu ili dobili dozvolu za pregovore.",
        "Američka Kancelarija za kontrolu strane imovine (OFAC) stavila je NIS na listu sankcija u januaru 2025, u okviru mera protiv ruskog naftnog sektora. Prema poslednjem javno objavljenom vlasničkom preseku NIS-a, Gasprom njeft ima 44,85 odsto akcija, a ruski JSC Intelligence 11,30 odsto. Zajedno drže 56,15 odsto, dok je u vlasništvu Srbije 29,87 odsto akcija.",
        "Mađarski MOL je u januaru sa Gasprom njeftom potpisao obavezujući okvirni sporazum o kupovini većinskog paketa, a s Vladom Srbije postigao je uslovni dogovor o upravljanju NIS-om. Prema saopštenjima MOL-a na Budimpeštanskoj berzi, dozvola za pregovore ističe 11. decembra, dok dozvola za pojedine pripremne poslove važi do 28. februara 2027. Za završetak kupovine potrebno je zasebno odobrenje OFAC-a. Ni ruski vlasnici ni MOL nisu javno potvrdili da je posao zaključen ili da je MOL odustao.",
        "Pančevo je jedina rafinerija nafte u Srbiji. Beograd je u dogovoru s MOL-om predvideo da, ako do preuzimanja dođe, rafinerija nastavi da radi. Kratkoročno je presudno hoće li NIS moći da nastavi da nabavlja i prerađuje sirovu naftu pod novom licencom. Dugoročno, promena vlasnika mogla bi da smanji izloženost kompanije sankcijama zbog ruskog vlasništva. O ukidanju sankcija ipak odlučuje Vašington, pa ni potpisan ugovor sam po sebi ne bi rešio pitanje snabdevanja.",
      ]}
    />
  );
}

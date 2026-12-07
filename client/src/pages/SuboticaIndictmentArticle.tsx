import ArticleTemplate from "@/components/ArticleTemplate";

export default function SuboticaIndictmentArticle() {
  return (
    <ArticleTemplate
      path="/obavestajni-izvori/eksploziv-rusija-srbija-optuznica-subotica"
      sectionLabel="OBAVEŠTAJNI IZVORI"
      dateLabel="7. DECEMBAR 2026."
      title="Eksploziv iz Rusije preko Srbije? Šta tvrdi optužnica iz Subotice"
      deck="Postupak je pokrenut protiv sedam osoba. Tužilaštvo nije objavilo ko je trebalo da primi pošiljke ni čemu su bile namenjene."
      deckBeforeImage
      imageSrc="/news/geografija-skrivene-pretnje.jpg"
      imageAlt="Karta Evrope sa Srbijom u bordo boji i simboličnom tamnom senkom"
      imageCredit="Ilustracija: Novi Talas (AI)."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/obavestajni-izvori"
      backLabel="← Obaveštajni izvori"
      paragraphs={[
        "Više javno tužilaštvo u Subotici saopštilo je da je podiglo optužnicu protiv sedam osoba zbog sumnje da su organizovale i obavljale prevoz eksploziva i dronova iz Rusije, preko Srbije, na teritoriju članica Evropske unije. O tome je 7. decembra izvestio i Asošijeted pres. U saopštenju koje su preneli mediji nisu navedene konkretne države odredišta, primaoci ni namena tereta.",
        "Tužilaštvo svih sedmoro tereti za krivična dela u vezi s nedozvoljenim prometom oružja i eksplozivnih materija, kao i za udruživanje radi vršenja krivičnih dela. Za šest osoba zatražilo je produženje pritvora, a za jednu koja je na slobodi određivanje pritvora. Nije javno potvrđeno da je sud potvrdio optužnicu. Okrivljeni se smatraju nevinim dok se njihova krivica ne utvrdi pravnosnažnom presudom.",
        "Subotičko tužilaštvo vodilo je istragu uz pomoć Vojne policije i Vojnobezbednosne agencije. Njihova uloga u istrazi ne govori ništa o tome ko je, prema optužnici, stajao iza pošiljki. Ni to što tužioci kao polazište navode Rusiju ne dokazuje učešće ruskih institucija. Među javno navedenim krivičnim delima nema kršenja međunarodnih sankcija.",
        "Evropol navodi da je suzbijanje ilegalne trgovine oružjem i eksplozivom među prioritetima EU u borbi protiv organizovanog kriminala. Srbija ima tužioca za vezu pri Eurodžastu, ali nije javno potvrđeno da se ta agencija uključila u ovaj predmet. Za procenu bezbednosnog značaja slučaja presudno je ono što dosad nije saopšteno: ko je teret naručio, ko je trebalo da ga primi i za šta je bio namenjen.",
      ]}
    />
  );
}

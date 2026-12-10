import ArticleTemplate from "@/components/ArticleTemplate";

export default function MilitarySchengenArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/vojni-sengen-evropa-otvara-granice"
      sectionLabel="GEOPOLITIKA"
      dateLabel="10. DECEMBAR 2026."
      title="Vojni Šengen: Evropa otvara granice za svoje armije"
      deck="Brisel je postigao dogovor o novim pravilima za ubrzano kretanje vojske i vojne opreme širom Evropske unije, čime evropska odbrambena integracija ulazi u novu fazu."
      deckBeforeImage
      imageSrc="/news/military-schengen.jpg"
      imageAlt="Zlatna linija prolazi kroz poravnate otvore četiri svetle pregrade na tamnoplavoj pozadini."
      imageCredit="Ilustracija: Novi Talas (AI)."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        "Savet Evropske unije i Evropski parlament postigli su jutros privremeni politički dogovor o uspostavljanju jedinstvenih pravila za prekogranično kretanje vojske i vojne opreme. Inicijativa, poznata kao „vojni Šengen“, trebalo bi da ukloni administrativne i logističke prepreke koje godinama usporavaju raspoređivanje evropskih oružanih snaga. Prema novim pravilima, određene dozvole za vojni transport izdavaće se u roku od najviše pet kalendarskih dana. Dogovor još čeka formalno usvajanje.",
        "U vanrednim okolnostima biće omogućeno prioritetno korišćenje železnica, puteva i druge saobraćajne infrastrukture za vojne potrebe. Predviđeno je i uspostavljanje zajedničke digitalne platforme do kraja 2029. godine, kao i sistema za razmenu transportnih i logističkih kapaciteta među državama članicama. Pojednostavljene procedure moći će da se primenjuju i na članice NATO-a izvan Evropske unije, a pod određenim uslovima i na Ukrajinu i Moldaviju.",
        "Rat u Ukrajini i neizvesnost u pogledu budućeg američkog vojnog angažovanja u Evropi dali su ovom projektu dodatni politički značaj. Evropska unija nastoji da razvije sposobnost bržeg i koordinisanijeg odgovora na bezbednosne krize, uz očuvanje saradnje sa NATO-om. Države članice, međutim, zadržavaju pravo konačne odluke o prolasku stranih vojnih snaga preko svoje teritorije.",
        "Dok se rasprava o evropskoj odbrani godinama vodila oko visine vojnih budžeta i mogućnosti stvaranja zajedničke armije, Brisel se sada okreće praktičnim pitanjima vojne saradnje. Putevi, železnice, mostovi i luke, građeni prvenstveno za potrebe civilnog saobraćaja i trgovine, sve više postaju deo evropskog odbrambenog planiranja.",
      ]}
    />
  );
}

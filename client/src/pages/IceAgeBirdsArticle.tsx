import ArticleTemplate from "@/components/ArticleTemplate";

export default function IceAgeBirdsArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/umetnost-iz-ledenog-doba-ptice-hohle-fels"
      sectionLabel="NAŠA PLANETA"
      dateLabel="7. DECEMBAR 2026."
      title="Umetnost iz ledenog doba: Čudesno otkriće staro 40.000 godina"
      deck="Dve minijaturne skulpture ptica od mamutove kljove, pronađene u nemačkoj pećini, otkrivaju fascinantne detalje o umetničkom stvaralaštvu praistorijskog čoveka."
      deckBeforeImage
      imageSrc="/news/ice-age-birds.jpg"
      imageAlt="Dve ptičje figurine od mamutove kljove iz pećine Hohle Fels na crnoj pozadini"
      imageCredit="Foto: © Universität Tübingen – Ralf Ehmann / Grafik: urmu"
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        "Na ptici dugoj dva centimetra još se vide paralelni urezi koji dočaravaju perje. Druga je čučnula, privukla glavu uz telo i gleda velikim, okruglim očima. Obe figurine arheolozi Univerziteta u Tibingenu pronašli su 2025. u pećini Hohle Fels kod Šelklingena, na jugozapadu Nemačke. Prvi put su predstavljene u julu 2026. i mogu se videti u Muzeju praistorije u Blaubojrenu do 4. aprila 2027.",
        "Ležale su na metar i po jedna od druge, u istom arheološkom sloju starom oko 40.000 godina. Sačuvani deo ptice raširenih krila širok je oko centimetar, visok svega pet milimetara i težak 0,7 grama. Ptica koja miruje teška je oko 1,3 grama. Možda leži na jajima, a ona s odlomljenim levim krilom možda sleće, preti ili se udvara. Iz oblika ni jedne ni druge istraživači ne mogu pouzdano da utvrde vrstu, kao što ni blizina nalaza ne znači da ih je izrezbarila ista osoba.",
        "U Hohle Felsu je ranije pronađena i treća ptica, kao i frula od kosti beloglavog supa. Na ostalim nalazištima ledenodopske umetnosti u istom području ima prikaza mamuta, lavova i divljih konja, ali zasad nema figurina ptica. Moguće je da su različite zajednice birale motive koji su im bili bliski. Da li je minijatura bila predmet obreda, znak pripadnosti ili nešto što je neko voleo da drži u ruci, rezovi na kljovi ne mogu nam reći.",
        "Ptice iz Nemačke ne određuju trenutak kada je nastala umetnost. Naslikana scena sa indonežanskog ostrva Sulavesi stara je najmanje 51.200 godina, a obris šake sa obližnjeg ostrva Muna najmanje 67.800. Ono što se u malim figurama sačuvalo jeste nešto konkretnije od datuma: razlika između ptice koja miruje i ptice raširenih krila bila je nekome toliko važna da ju je urezao u komad kljove manji od palca.",
      ]}
    />
  );
}

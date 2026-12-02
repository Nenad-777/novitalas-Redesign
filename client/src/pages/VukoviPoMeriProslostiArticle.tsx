import ArticleTemplate from "@/components/ArticleTemplate";

export default function VukoviPoMeriProslostiArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/vukovi-po-meri-proslosti"
      sectionLabel="NAŠA PLANETA"
      dateLabel="2. DECEMBAR 2026."
      title={"Može li čovek da poništi izumiranje?"}
      deck={"Američka kompanija Colossal predstavila je dva nova mladunca sa osobinama koje pripisuje praistorijskom vuku. Izgleda da je lakše ponoviti neke od tih osobina nego obnoviti vrstu kojoj su pripadale."}
      deckBeforeImage
      imageSrc="/news/vukovi-po-meri-proslosti.webp"
      imageAlt={"Savremeni vuk uz otisak fosilne lobanje."}
      imageCredit={"Savremeni vuk uz otisak fosilne lobanje. Urednička ilustracija: Novi Talas (AI)."}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        { type: "paragraph", content: <>{"Colossal Biosciences objavio je 1. decembra da su u njegovom programu rođena još dva vuka, Baer i Ghost. Prvi je rođen u septembru, drugi u oktobru. Mladunci su genetske kopije jedan drugog, ali potiču od drugog sivog vuka nego prve tri životinje u programu. Kompanija svih pet predstavlja kao povratak vrste "}<em>{"Aenocyon dirus"}</em>{", velikog predatora koji je nestao pred kraj ledenog doba."}</> },
        "Praistorijski vuk živeo je u Amerikama, a iz fosilnog zapisa nestaje pre oko 13.000 godina. Istraživanje ostataka iz kalifornijskog nalazišta Rančo La Brea vezuje njegov lokalni nestanak, kao i nestanak drugih krupnih sisara, za doba zagrevanja, isušivanja i velikih požara. Taj nalaz sam po sebi ne objašnjava zašto je vrsta nestala na čitavom području na kojem je živela. Genetska analiza fosila pokazala je i da je, uprkos sličnosti sa sivim vukom, pripadala zasebnoj evolutivnoj lozi.",
        "Drevna DNK poslužila je kompaniji kao izvor podataka, ali polazište je bio genom današnjeg sivog vuka. Izmenjen je mali broj mesta u tom genomu da bi mladunci dobili osobine poput krupnije građe i svetlog krzna. Paleoekolog Nik Rolens sa Univerziteta Otago ocenio je za NPR da su dobijene životinje genetski izmenjeni sivi vukovi. Sličnost u izgledu ne znači da one potiču od izumrle populacije niti da nose njenu genetsku raznolikost.",
        "Stručna grupa IUCN-a za divlje predstavnike porodice pasa upozorila je da prva tri vuka nisu obnovila ulogu koju je nestala vrsta imala u ekosistemu. Britansko društvo za sisare postavlja i pitanje dobrobiti, kako životinja koje se rode tako i onih koje ih nose. Genetske tehnologije mogu biti korisne u zaštiti ugroženih vrsta. Njihova vrednost za prirodu, međutim, neće se meriti time koliko novo mladunče liči na životinju iz prošlosti, nego time šta menja za životinje koje još možemo da sačuvamo.",
      ]}
    />
  );
}

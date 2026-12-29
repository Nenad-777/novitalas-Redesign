import ArticleTemplate from "@/components/ArticleTemplate";

export default function SadVojniNapadNaKubuArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/sad-vojni-napad-na-kubu"
      sectionLabel="GEOPOLITIKA"
      dateLabel="29. DECEMBAR 2026."
      title="SAD izvršile direktan vojni napad na Kubu"
      deck="Američko bombardovanje Havane otvorilo je novu međunarodnu krizu. Ujedinjene nacije pozvale su na obustavu neprijateljstava, poštovanje međunarodnog prava i sprečavanje dalje vojne eskalacije."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/sad-vojni-napad-na-kubu.webp"
      imageAlt="Konceptualna urednička ilustracija Havane noću, sa udaljenim siluetama aviona i prigušenim svetlom nad lukom."
      imageCredit="AI generisana urednička ilustracija — Novi talas. Ne predstavlja autentičan snimak napada."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Sjedinjene Američke Države izvršile su 28. decembra vazdušne udare na vojne objekte u Havani, uključujući brodogradilište u kubanskoj prestonici. Američki predsednik Donald Tramp obrazložio je napad potrebom da se unište kubanski vojni kapaciteti koji bi, prema njegovim tvrdnjama, mogli da ugroze bezbednost SAD. Međutim, kako prenosi "}<a className="underline underline-offset-2" href="https://www.reuters.com/world/americas/trump-says-us-military-launched-precision-strike-against-cuba-2026-12-28/">{"Reuters"}</a>{", Tramp je priznao da nije bilo pokazatelja da Kuba priprema neposredan napad na Sjedinjene Države. Havana je odbacila američke optužbe, prekinula diplomatske odnose sa Vašingtonom i zatražila hitno sazivanje Saveta bezbednosti i Generalne skupštine UN."}</> },
        { type: "paragraph", content: <>{"Generalni sekretar "}<a className="underline underline-offset-2" href="https://cuba.un.org/es/328147-lo-%C3%BAltimo-que-necesita-nuestro-mundo-es-otra-confrontaci%C3%B3n-militar">{"Ujedinjenih nacija"}</a>{" Antonio Gutereš osudio je napad kao kršenje međunarodnog prava i pozvao obe strane da se uzdrže od daljih vojnih akcija i sporove rešavaju mirnim putem. Član 2, stav 4 Povelje Ujedinjenih nacija zabranjuje pretnju silom i upotrebu sile protiv teritorijalnog integriteta ili političke nezavisnosti bilo koje države. Izuzeci od ove zabrane predviđeni su u slučaju odobrenja Saveta bezbednosti ili ostvarivanja prava na samoodbranu, utvrđenog članom 51 Povelje. Vašington do sada nije javno predstavio dokaze koji bi potvrdili postojanje neposredne kubanske vojne pretnje, niti je objavljeno da je operacija imala odobrenje Saveta bezbednosti."}</> },
        { type: "paragraph", content: <>{"Prema zajedničkom članu 2 četiri Ženevske konvencije iz 1949. godine i njegovom tumačenju koje daje "}<a className="underline underline-offset-2" href="https://casebook.icrc.org/a_to_z/glossary/international-armed-conflict">{"Međunarodni komitet Crvenog krsta"}</a>{", neposredna upotreba oružane sile jedne države protiv druge predstavlja međunarodni oružani sukob, nezavisno od formalne objave rata ili vojnog odgovora napadnute države. Obe strane stoga podležu obavezama međunarodnog humanitarnog prava, uključujući zaštitu civilnog stanovništva, razlikovanje vojnih i civilnih ciljeva i poštovanje načela proporcionalnosti."}</> },
        { type: "paragraph", content: "Dok je deo kubanske emigracije u Majamiju pozdravio američku intervenciju, napad je izazvao zabrinutost stanovništva Havane i osude brojnih država, među kojima su Francuska, Meksiko, Kina i Rusija. Gotovo sedam decenija nakon kubanske revolucije, nova vojna konfrontacija u Karipskom basenu predstavlja ozbiljan izazov za međunarodni poredak uspostavljen posle Drugog svetskog rata. Njegov temelj počiva na suverenoj jednakosti država, mirnom rešavanju sporova i zabrani neovlašćene upotrebe vojne sile. Ti principi ne zavise od političkog uređenja, vojne moći ili međunarodnog uticaja države čiji je suverenitet ugrožen." },
      ]}
    />
  );
}

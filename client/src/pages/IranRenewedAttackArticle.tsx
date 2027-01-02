import ArticleTemplate from "@/components/ArticleTemplate";

export default function IranRenewedAttackArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/sad-konvencionalna-bomba-protiv-irana"
      sectionLabel="GEOPOLITIKA"
      dateLabel="2. JANUAR 2027."
      title="SAD upotrebile jednu od najrazornijih konvencionalnih bombi protiv Irana"
      deck="Vašington i Izrael obnovili su zajedničke vojne napade na Iran, dok je Teheran uzvratio. Bliski istok ponovo je pred opasnošću od šireg rata."
      authorLabel="Novi Talas"
      imageSrc="/news/sad-izrael-iran-2027.jpg"
      imageAlt="AI ilustracija silueta dva vojna aviona iznad planinskog pejzaža i grada."
      imageCredit="AI-generisana urednička ilustracija — Novi Talas. Ne predstavlja autentičan snimak napada."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      deckBeforeImage
      paragraphs={[
        { type: "paragraph", content: <>{"Sjedinjene Američke Države i Izrael obnovili su vojne napade na Iran, čime je rat započet u februaru prošle godine ušao u novu fazu. Američki predsednik Donald Tramp potvrdio je operaciju, dok iranski državni mediji izveštavaju o eksplozijama u Teheranu i drugim gradovima. Prema informacijama "}<a className="underline underline-offset-2" href="https://www.reuters.com/world/europe/iran-renews-threats-hit-global-economy-if-us-strikes-again-2027-01-01/">Rojtersa</a>{", među metama napada bio je i vrhovni vođa Irana, ajatolah Modžtaba Hamnei. Njegova sudbina za sada nije poznata."}</> },
        { type: "paragraph", content: <>{"Izraelska vojska saopštila je da je cilj zajedničke operacije slabljenje iranskog nuklearnog programa i sprečavanje njegove obnove. Teheran odbacuje tvrdnje da razvija nuklearno oružje. Američka Centralna komanda potvrdila je, kako prenosi "}<a className="underline underline-offset-2" href="https://www.theguardian.com/world/live/2027/jan/01/explosions-iran-tehran-cities-us-israel-military-operations">Gardijan</a>{", upotrebu izuzetno razorne konvencionalne bombe protiv iranske Revolucionarne garde. Iranske vlasti saopštile su da su odgovorile na napade, dok su u Izraelu aktivirana upozorenja na vazdušnu opasnost."}</> },
        { type: "paragraph", content: <>{"Obnavljanje sukoba usledilo je nakon neuspeha pregovora o iranskom nuklearnom programu i slobodi plovidbe kroz Ormuski moreuz. Kako prenosi "}<a className="underline underline-offset-2" href="https://abcnews.com/US/wireStory/things-stand-us-israel-attack-iran-tehran-responds-139301162">Associated Press</a>{", regionalne sile prethodno su pozivale na diplomatsko rešenje, strahujući od posledica novog rata po bezbednost i snabdevanje energentima."}</> },
        { type: "paragraph", content: <>{"Novi napadi na Iran dolaze svega nekoliko dana nakon američke vojne intervencije na Kubi i neposredno pred preuzimanje kontrole nad američkim Kongresom od strane demokrata. Dok Vašington otvara novu fazu vojne konfrontacije, raste rizik da posledice sukoba prevaziđu granice Bliskog istoka. Njegovo trajanje moglo bi da odredi ne samo stabilnost regiona već i kretanje cena energenata u svetu."}</> },
      ]}
    />
  );
}

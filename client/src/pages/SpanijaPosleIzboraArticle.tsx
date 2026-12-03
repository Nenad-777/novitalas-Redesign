import ArticleTemplate from "@/components/ArticleTemplate";

export default function SpanijaPosleIzboraArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/spanija-posle-izbora-hoce-li-krajnja-desnica-uci-u-vladu"
      sectionLabel="GEOPOLITIKA"
      dateLabel="3. DECEMBAR 2026."
      title="Španija posle izbora: Hoće li krajnja desnica ući u vladu?"
      deck="Konzervativci su osvojili najviše mandata, ali im nedostaje većina. Posle sastanka lidera dveju stranaka, Narodna stranka zagovara ulazak Voksa u kabinet. Dogovor još nije postignut."
      deckBeforeImage
      imageSrc="/news/spanija-posle-izbora.png"
      imageAlt="Grafička ilustracija madridskog trga Puerta del Sol prekrivenog španskim zastavama."
      imageCredit="Madridski trg Puerta del Sol pod španskim zastavama. Simboličan prikaz, ne dokumentarni prizor. Urednička ilustracija: Novi Talas (AI)."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        "Lider španske Narodne stranke Alberto Nunjes Feiho i predsednik krajnje desnog Voksa Santjago Abaskal sastali su se u sredu u Madridu i dogovorili formiranje tima koji će pregovarati o programu buduće vlade. Stranke su sastanak potvrdile u četvrtak, četiri dana posle vanrednih izbora. Prema preliminarnim rezultatima, Narodna stranka Alberta Nunjesa Feihoa osvojila je 132 od 350 mandata u donjem domu, a Voks Santjaga Abaskala 52. Zajedno imaju osam mandata više od praga za apsolutnu većinu. Pedro Sančez, koji je na čelu vlade od 2018, ostaje na dužnosti do stupanja naslednika na položaj.",
        "Feiho je pobedio sa pet mandata manje nego 2023, dok je Voks dobio 19 više. Socijalisti su pali na 116 mandata. Izlaznost među biračima koji žive u Španiji dostigla je 79,5 odsto, a glasovi iz inostranstva još nisu uračunati. Narodna stranka je i prošli put bila prva, ali nije mogla da sastavi vladu. Ovoga puta put do većine otvorio joj je upravo rast stranke koja sada može da postavlja uslove za svoju podršku.",
        "Narodna stranka sada javno zagovara koaliciju s Voksom. Druga mogućnost je da Voks podrži Feiha pri izboru premijera, a da ne dobije ministarska mesta. Takav dogovor ostavio bi otvorenim pitanje podrške za budžet i zakone. Ulazak Voksa u kabinet mogao bi da obezbedi trajniji sporazum, ali bi značio i podelu odgovornosti za politiku vlade. Voks je među svoje prioritete uvrstio prednost za španske državljane pri dodeli socijalnih stanova i pomoći. Narodna stranka takođe najavljuje reforme stanovanja i migracione politike, ali zajednički program još nije dogovoren.",
        "Narodna stranka i Voks već su delili vlast u pojedinim španskim pokrajinama. Ulazak u vladu u Madridu dao bi Voksu prvi put neposredan uticaj na odluke koje važe za celu zemlju. Ako se sporazum svede na podršku iz parlamenta, Feiho bi mogao da zadrži sva ministarstva. Koliko je takva većina čvrsta, pokazaće tek glasanja o odlukama oko kojih se dve stranke ne slažu, a ne samo izbor premijera.",
      ]}
    />
  );
}

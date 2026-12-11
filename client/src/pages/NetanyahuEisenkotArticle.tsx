import ArticleTemplate from "@/components/ArticleTemplate";

export default function NetanyahuEisenkotArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/netanjahu-izgubio-vlast-ajzenkot"
      sectionLabel="GEOPOLITIKA"
      dateLabel="11. DECEMBAR 2026."
      title="Netanjahu je izgubio vlast. Od koga zavisi nova vlada?"
      deck="Gadi Ajzenkot preuzeo je dužnost zahvaljujući i poslanicima koji ne ulaze u njegov kabinet. Njegov prvi politički test biće istraga bezbednosnih propusta koje je prethodna vlada odbijala da prepusti nezavisnoj komisiji."
      deckBeforeImage
      imageSrc="/news/izrael-posle-netanjahua.jpg"
      imageAlt="Prazna tamnoplava stolica i senka profila Benjamina Netanjahua na zidu."
      imageCredit="Ilustracija: Novi Talas (AI)."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        "Benjamin Netanjahu od četvrtka više nije premijer Izraela. Kneset je sa 58 glasova za i 50 protiv izglasao poverenje vladi Gadija Ajzenkota, bivšeg načelnika Generalštaba. Novi premijer i njegovi ministri potom su položili zakletvu. Netanjahuov Likud prelazi u opoziciju, a njegov lider najavio je da će raditi na obaranju nove vlade.",
        "Posle oktobarskih izbora nijedan blok nije imao većinu u parlamentu od 120 mesta. Ajzenkot je do poverenja došao uz glasove arapske stranke Raam, koja nije ušla u vladu, i uz uzdržanost poslanika druge arapske grupacije, Zajedničke liste. Da su oni glasali protiv, kabinet ne bi bio izabran. Glasanje je zato pokazalo i odakle dolazi Ajzenkotova snaga i gde su joj granice: poslanici koji su mu omogućili da preuzme dužnost nisu se time obavezali da podrže njegove zakone.",
        "Ajzenkot je najavio nezavisnu državnu komisiju koja bi ispitala propuste uoči napada Hamasa i postupanje vlasti tokom rata u Gazi. Netanjahu se takvoj komisiji protivio dok je bio na vlasti. Njeno osnivanje, međutim, ne bi otvorilo samo pitanje odluka bivšeg premijera. Ukoliko istraga obuhvati godine pred napad, pred komisijom bi mogao da se nađe i sam Ajzenkot, koji je od 2015. do 2019. vodio izraelski Generalštab.",
        "Promena vlasti otvara prostor za drugačiji odnos s Vašingtonom oko humanitarne pomoći i obnove Gaze. Ajzenkot je najavio i odlučnije suzbijanje nasilja izraelskih doseljenika na okupiranoj Zapadnoj obali, ali se, kao i Netanjahu, protivi palestinskoj državnosti. Za Palestince će se domet smene zato meriti konkretnim odlukama: koliko pomoći ulazi u Gazu i da li izraelske vlasti zaista sprečavaju nasilje na Zapadnoj obali.",
      ]}
    />
  );
}

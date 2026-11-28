import ArticleTemplate from "@/components/ArticleTemplate";

const unCampaign = "https://www.ungeneva.org/en/meetings-events/events/observances-special-events/2026/11/orange-world-2026";
const who = "https://www.who.int/publications/i/item/9789240116962";
const afghanistan = "https://www.ohchr.org/en/statements-and-speeches/2026/08/afghanistan-after-five-years-taliban-rule-un-experts-warn-against";
const afghanistanHealth = "https://digitallibrary.un.org/record/4115984/files/A_HRC_61_63-EN.pdf";
const iranUpdate = "https://www.ohchr.org/en/statements-and-speeches/2026/09/statement-sara-hossain-chair-independent-international-fact-finding";
const iranInvestigation = "https://digitallibrary.un.org/record/4084543/files/A_HRC_58_63-EN.pdf";
const femicides = "https://www.unwomen.org/sites/default/files/2026-11/femicides-in-2025-global-estimates-of-intimate-partner-family-member-femicides-en.pdf";
const eurostat = "https://ec.europa.eu/eurostat/en/web/products-statistical-reports/w/ks-01-24-013";
const fgm = "https://data.unicef.org/resources/female-genital-mutilation-a-global-concern-2024/";
const childMarriage = "https://data.unicef.org/topic/child-protection/child.marriage/";
const digitalViolence = "https://datahub.prod.unwomen.org/sites/default/files/2026-04/tipping-point-online-violence-impacts-manifestations-and-redress-en.pdf";

export default function SlomCivilizacijeArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/slom-civilizacije"
      sectionLabel="NAŠA PLANETA"
      title="Slom civilizacije"
      dateLabel="28. NOVEMBAR 2026."
      authorLabel="Urednički komentar – Novi Talas"
      deck="Međunarodni dan borbe protiv nasilja nad ženama ponovo je razotkrio poražavajuću sliku čovečanstva u 21. veku."
      imageSrc="/news/slom-civilizacije.jpg"
      imageAlt="Napukla kamena skulptura žene kojoj crna tkanina prekriva usta."
      imageCredit="Umetnička ilustracija / Novi Talas (AI)"
      imageFirst
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        {
          type: "paragraph",
          content: <>Međunarodni dan borbe protiv nasilja nad ženama, <a className="underline underline-offset-4" href={unCampaign}>obeležen 25. novembra</a>, ponovo je skrenuo pažnju na razmere nasilja u domovima, na poslu, u javnosti i na internetu. Prema <a className="underline underline-offset-4" href={who}>procenama Svetske zdravstvene organizacije</a>, gotovo svaka treća žena stara 15 ili više godina pretrpela je tokom života fizičko ili seksualno nasilje intimnog partnera ili seksualno nasilje druge osobe. Taj udeo se jedva promenio od 2000. godine.</>,
        },
        {
          type: "paragraph",
          content: <>U Avganistanu je diskriminacija žena postala deo institucionalnog poretka. Od povratka talibana na vlast 2021. godine devojčicama je uskraćeno obrazovanje posle šestog razreda, a ženama studiranje na univerzitetima. Njihova prava na rad, slobodu kretanja i učešće u javnom životu <a className="underline underline-offset-4" href={afghanistan}>drastično su ograničena</a>. Specijalni izvestilac UN <a className="underline underline-offset-4" href={afghanistanHealth}>upozorava</a> da je zabrana pohađanja medicinskih škola i instituta prekinula obuku budućih lekarki, medicinskih sestara i babica i ugrozila dostupnost zdravstvene zaštite.</>,
        },
        {
          type: "paragraph",
          content: <>U Iranu, četiri godine nakon smrti Džine Mahse Amini i početka protesta pod sloganom „Žena, život, sloboda“, žene se <a className="underline underline-offset-4" href={iranUpdate}>i dalje suočavaju sa institucionalnom represijom</a>. Nezavisna istražna misija UN <a className="underline underline-offset-4" href={iranInvestigation}>dokumentovala je</a> proizvoljna hapšenja, mučenje i seksualno nasilje. Utvrdila je da pojedina dela počinjena tokom gušenja protesta predstavljaju zločine protiv čovečnosti. Za nadzor nad nošenjem obaveznog hidžaba korišćene su kamere, a misija navodi i da je, prema dostupnim informacijama, softver za prepoznavanje lica postavljen na ulazu jednog univerziteta u Teheranu.</>,
        },
        {
          type: "paragraph",
          content: <>Nasilje nad ženama ne poznaje geografske, verske ni političke granice. Prema <a className="underline underline-offset-4" href={femicides}>najnovijoj proceni UNODC-a i UN Women</a>, u 2025. godini oko 47.000 žena i devojčica širom sveta namerno su ubili njihovi intimni partneri ili članovi porodice. Prema <a className="underline underline-offset-4" href={eurostat}>istraživanju Eurostata i partnerskih agencija</a>, gotovo svaka treća žena u Evropskoj uniji uzrasta od 18 do 74 godine doživela je u odraslom dobu fizičko nasilje, pretnje fizičkim nasiljem ili seksualno nasilje.</>,
        },
        {
          type: "paragraph",
          content: <>Prema podacima UNICEF-a, <a className="underline underline-offset-4" href={fgm}>više od 230 miliona</a> danas živih žena i devojčica pretrpelo je genitalno sakaćenje. Među ženama od 20 do 24 godine, gotovo svaka peta <a className="underline underline-offset-4" href={childMarriage}>stupila je u brak ili zajednicu</a> pre punoletstva. Digitalno doba donelo je i nove oblike nasilja, od proganjanja i ucena do <a className="underline underline-offset-4" href={digitalViolence}>zloupotrebe veštačke inteligencije za stvaranje lažnog intimnog sadržaja</a>.</>,
        },
        "Čovečanstvo istražuje svemir, menja ljudski genom i razvija veštačku inteligenciju, dok milioni žena još uvek moraju da se bore za pravo da uče, rade, govore i slobodno napuste sopstveni dom. Civilizacija se ne meri samo dometima nauke i tehnologije, već pre svega odnosom prema ljudskom dostojanstvu. U tom smislu, 21. vek još uvek nije opravdao svoje ime.",
      ]}
    />
  );
}

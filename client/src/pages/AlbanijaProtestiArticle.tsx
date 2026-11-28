import ArticleTemplate from "@/components/ArticleTemplate";

const reuters = "https://www.reuters.com/world/student-led-protest-albania-turns-violent-2026-11-28/";
const ap = "https://apnews.com/article/albania-antigovernment-protest-rama-6f9308aae6e5919cdd8b921c1e1287e3";
const euDelegation = "https://www.eeas.europa.eu/delegations/albania/press-statement-european-union-ambassador-sofia-moreira-de-sousa-following-presentation-2026_en?s=214";

export default function AlbanijaProtestiArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/albanija-studenti-traze-ostavku-edija-rame"
      sectionLabel="GEOPOLITIKA"
      title="Albanija na nogama: studenti traže ostavku Edija Rame"
      dateLabel="28. NOVEMBAR 2026."
      authorLabel="Novi Talas"
      deck="Dan nezavisnosti Albanije obeležili su masovni antivladini protesti i sukobi demonstranata sa policijom."
      imageSrc="/news/albanija-protesti.jpg"
      imageAlt="Ilustracija demonstranata naspram policijskog kordona sa štitovima."
      imageCredit="Ilustracija / Novi Talas (AI)"
      imageFirst
      imageHeightClass="h-auto aspect-video"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Nazad na Geopolitiku"
      paragraphs={[
        {
          type: "paragraph",
          content: <>Hiljade građana okupile su se 28. novembra u Tirani, na 114. godišnjicu proglašenja nezavisnosti Albanije, zahtevajući ostavku premijera Edija Rame. Protest su, prema <a className="underline underline-offset-4" href={reuters}>Reutersu</a>, predvodili studenti. Skup je počeo mirno, a kasnije je došlo do sukoba demonstranata sa policijom, izvestio je <a className="underline underline-offset-4" href={ap}>Associated Press</a>.</>,
        },
        {
          type: "paragraph",
          content: <>Talas protesta počeo je krajem maja zbog planirane izgradnje luksuznog turističkog kompleksa na jugu Albanije, povezanog sa investicionom kompanijom Džareda Kušnera, zeta američkog predsednika Donalda Trampa. Zahtevi su se proširili na borbu protiv korupcije, bolje obrazovanje i viši životni standard, navode <a className="underline underline-offset-4" href={ap}>Associated Press</a> i <a className="underline underline-offset-4" href={euDelegation}>Delegacija EU u Albaniji</a>.</>,
        },
        {
          type: "paragraph",
          content: <>Vlada odbacuje optužbe za korupciju i poziva na razgovor o zahtevima demonstranata, prenosi <a className="underline underline-offset-4" href={reuters}>Reuters</a>. Edi Rama je na vlasti od 2013. godine, a 2025. osvojio je četvrti uzastopni premijerski mandat.</>,
        },
        {
          type: "paragraph",
          content: <>Protesti predstavljaju politički izazov za vlast u Tirani dok Albanija nastoji da postane članica Evropske unije do 2030. godine, navodi <a className="underline underline-offset-4" href={reuters}>Reuters</a>. <a className="underline underline-offset-4" href={euDelegation}>Delegacija EU u Albaniji</a> saopštila je da korupcija ostaje izazov i ukazala na ograničen parlamentarni nadzor nad radom vlade i nedovoljnu javnu raspravu.</>,
        },
      ]}
    />
  );
}

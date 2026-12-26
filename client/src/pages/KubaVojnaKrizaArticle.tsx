import ArticleTemplate from "@/components/ArticleTemplate";

export default function KubaVojnaKrizaArticle() {
  return (
    <ArticleTemplate
      path="/geopolitika/kuba-pred-novom-vojnom-krizom"
      sectionLabel="GEOPOLITIKA"
      dateLabel="26. DECEMBAR 2026."
      title="Kuba pred novom vojnom krizom"
      deck="Američki ratni brod snimljen je nadomak kubanske obale, dok Pentagon, prema izveštajima američkih medija, razmatra mogućnost vojne operacije."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/kuba-americki-brod.jpg"
      imageAlt="Američki vojni brod USS Hershel „Woody“ Williams na Atlantiku 17. oktobra 2020. godine, arhivska fotografija."
      imageCredit={<>Foto: Megan Roses / U.S. Marine Corps / <a className="underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:201017-M-JH926-301_(50508539023).jpg">Wikimedia Commons</a> (arhivska fotografija, 17. oktobar 2020; <a className="underline underline-offset-2" href="https://creativecommons.org/publicdomain/mark/1.0/">javni domen</a>).</>}
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/geopolitika"
      backLabel="← Geopolitika"
      paragraphs={[
        { type: "paragraph", content: <>{"Američki vojni brod USS Hershel „Woody“ Williams snimljen je 24. decembra na svega 12 kilometara od kubanske obale. Snimak su načinili putnici kruzera MS Volendam, a "}<a className="underline underline-offset-2" href="https://www.reuters.com/world/americas/us-warship-spotted-off-cuba-fears-military-strike-mount-2026-12-26/">{"Rojters"}</a>{" je potvrdio identitet broda poređenjem snimka sa arhivskim fotografijama i proverio njegovo kretanje. Konkretna misija američkog plovila nije zvanično saopštena."}</> },
        { type: "paragraph", content: <>{"Prisustvo američkog broda podudara se sa intenziviranjem vojnih aktivnosti u Karibima. Kako je 18. decembra objavio "}<a className="underline underline-offset-2" href="https://abcnews.com/International/pentagon-ramps-military-planning-potential-operation-targeting-cuba/story?id=139050930">{"ABC News"}</a>{", visoki zvaničnici Pentagona razmatrali su i ažurirali planove za potencijalnu vojnu operaciju protiv Kube. "}<a className="underline underline-offset-2" href="https://abcnews.com/amp/International/us-warship-spotted-headed-cuba/story?id=139182986">{"Američka Južna komanda"}</a>{" potvrdila je održavanje pomorskih i amfibijskih vežbi u okolini baze Gvantanamo, ali nije saopštila da je doneta odluka o vojnoj intervenciji."}</> },
        { type: "paragraph", content: "Vojne aktivnosti odvijaju se u trenutku kada se Kuba suočava sa ozbiljnom ekonomskom i energetskom krizom. Ekonomski pritisak administracije Donalda Trampa na Havanu dodatno opterećuje kubansku privredu, koja se već suočava sa nestašicama goriva i problemima u snabdevanju električnom energijom. Mogućnost vojne eskalacije predstavlja dodatni izvor neizvesnosti za čitav karipski region." },
        { type: "paragraph", content: "Više od šest decenija nakon Kubanske raketne krize, odnosi Vašingtona i Havane ponovo su obeleženi rastućim vojnim i političkim tenzijama. Ipak, prisustvo američkih vojnih plovila i razmatranje operativnih planova ne znače da je odluka o vojnoj intervenciji doneta." },
      ]}
    />
  );
}

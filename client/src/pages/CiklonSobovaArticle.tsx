import ArticleTemplate from "@/components/ArticleTemplate";

export default function CiklonSobovaArticle() {
  return (
    <ArticleTemplate
      path="/nasa-planeta/ciklon-sobova"
      sectionLabel="NAŠA PLANETA"
      dateLabel="24. DECEMBAR 2026."
      title="Zašto se stotine sobova vrte u krug?"
      deck="Stotine životinja kreću se u gotovo savršeno usklađenoj spirali, stvarajući jedan od najfascinantnijih prizora kolektivnog ponašanja u životinjskom svetu."
      deckBeforeImage
      authorLabel="Novi Talas"
      imageSrc="/news/ciklon-sobova.jpg"
      imageAlt="Umetnička rekonstrukcija stada sobova koje se kreće u kružnoj formaciji u snežnom arktičkom pejzažu."
      imageCredit="Ilustracija: Novi Talas / AI — umetnička rekonstrukcija prirodnog fenomena."
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/nasa-planeta"
      backLabel="← Naša planeta"
      paragraphs={[
        { type: "paragraph", content: "Iz ptičje perspektive, prizor podseća na ogromnu galaksiju koja se okreće na snežnoj površini. Stotine sobova kreću se u koncentričnim krugovima, stvarajući neobičnu formaciju poznatu kao „ciklon sobova“. Snimci ovog fenomena ponovo privlače pažnju javnosti uoči božićnih praznika. Međutim, iza prizora koji deluje gotovo nestvarno krije se ponašanje koje biolozi tumače kao mehanizam odbrane od predatora." },
        { type: "paragraph", content: <>{"Kako objašnjava ekolog Rej Vin Grant za časopis "}<a className="underline underline-offset-2" href="https://www.popsci.com/science/reindeer-cyclone/">{"Popular Science"}</a>{", neprekidno kretanje velikog broja životinja otežava predatorima da izdvoje pojedinačni plen. Mladunci i ranjiviji članovi stada često se nalaze bliže središtu formacije, dok se snažnije životinje kreću njenim spoljnim obodom. Zanimljivo je da sobovi u ovakvim okolnostima "}<a className="underline underline-offset-2" href="https://agris.fao.org/search/en/providers/122436/records/675997dec7a957febdfd8cd3">{"najčešće"}</a>{" kruže u smeru suprotnom od kretanja kazaljki na satu. Ovakvo ponašanje zabeleženo je i kod životinja u ograđenom prostoru, gde stres izazvan okupljanjem ili veterinarskim pregledom može pokrenuti isti mehanizam."}</> },
        { type: "paragraph", content: <>{"Fenomen nije nov. "}<a className="underline underline-offset-2" href="https://reindeerherding.org/news/228-reindeer-cyclone-drone-footage-of-reindeers-circling-gets-2-million-views">{"Međunarodni centar za uzgoj sobova"}</a>{" još je 2021. godine predstavio spektakularan snimak slične formacije sa poluostrva Kola, na krajnjem severu Rusije. Sobovi vekovima zauzimaju posebno mesto u životu naroda Sami, autohtonog stanovništva severnih oblasti Norveške, Švedske, Finske i Rusije. Njihov uzgoj nije samo privredna delatnost već i važan deo kulturnog identiteta, tradicije i poznavanja arktičkog ekosistema."}</> },
        { type: "paragraph", content: "Slične obrasce kolektivnog kretanja moguće je posmatrati kod jata čvoraka i velikih jata riba. Bez centralnog vođstva, pojedinačne životinje usklađuju brzinu i pravac kretanja sa svojim neposrednim susedima, stvarajući složene formacije. Ono što ljudskom oku izgleda kao savršeno koreografisan ples, u prirodi je jedan od načina preživljavanja." },
      ]}
    />
  );
}

import trailers from "../../../shared/youtubePreviews.json";
import ArticleTemplate from "@/components/ArticleTemplate";

export default function OceNasArticle() {
  return (
    <ArticleTemplate
      path="/kultura/oce-nas-izmedju-vere-i-straha"
      sectionLabel="KULTURA"
      dateLabel="2. DECEMBAR 2026."
      title={"„Oče naš“: Između vere i straha"}
      deck={"Međunarodno nagrađivani debitantski dugometražni igrani film Gorana Stankovića, koji preispituje granice vere, poslušnosti i zloupotrebe autoriteta, od 3. decembra je pred domaćom bioskopskom publikom."}
      imageFirst
      videoHero={{ youtubeId: trailers["/kultura/oce-nas-izmedju-vere-i-straha"].youtubeId, title: "Oče naš: zvanični trejler", credit: "Trejler: Five Stars Film Distribution." }}
      backHref="/kultura"
      backLabel="← Kultura"
      paragraphs={[
        "Gde prestaje duhovno utočište, a počinje prostor potčinjavanja? To pitanje nalazi se u središtu filma „Oče naš“ Gorana Stankovića, koji nakon međunarodnog festivalskog puta i domaće premijere na zatvaranju Festivala autorskog filma od 3. decembra ulazi na redovan bioskopski repertoar širom Srbije.",
        "Stanković, jedan od autora televizijskih serija „Jutro će promeniti sve“ i „Sablja“, svojim prvim dugometražnim igranim filmom okreće se složenom odnosu pojedinca i autoriteta. Svetsku premijeru film je imao prošle godine u Torontu, a njegov festivalski put obeležili su Velika zlatna mimoza za najbolji film u Herceg Novom i Zlatna arena u Puli, dodeljena Vučiću Peroviću za glavnu mušku ulogu u manjinskoj koprodukciji.",
        "U središtu priče je Dejan, čovek koji nakon višegodišnje borbe sa zavisnošću pronalazi utočište u izdvojenoj manastirskoj komuni. Odnos između njega i duhovnog autoriteta, kojeg tumači Boris Isaković, otvara prostor za ispitivanje krhke granice između poverenja i potčinjenosti. U zajednici u kojoj rad, molitva i disciplina predstavljaju put ka oporavku, potreba za pripadanjem postepeno dolazi u sukob sa ličnom slobodom.",
        { type: "paragraph", content: <>{"Društveni značaj Stankovićevog filma prevazilazi pitanje zloupotrebe verskog autoriteta. U njegovom središtu nalazi se univerzalna ljudska ranjivost — potreba da u trenucima nemoći pronađemo oslonac u drugome. Moralna složenost nastaje onda kada upravo taj oslonac postane izvor ugrožavanja. Kako se čovek suprotstavlja nekome od koga još zavisi?"}</> },
      ]}
    />
  );
}

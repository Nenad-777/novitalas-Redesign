import ArticleTemplate from "@/components/ArticleTemplate";

export default function LeonidSejkaArticle() {
  return (
    <ArticleTemplate
      path="/kultura/leonid-sejka-potraga-za-izgubljenom-celinom"
      sectionLabel="KULTURA"
      dateLabel="15. DECEMBAR 2026."
      title="Leonid Šejka, 56 godina kasnije: Šta je slikar video u odbačenim stvarima?"
      deck="Na godišnjicu smrti jednog od pokretača Mediale, vraćamo se slikaru koji je odbačene predmete unosio u umetnost da bi pokazao veze koje u svakodnevnom životu više ne primećujemo."
      deckBeforeImage
      imageSrc="/news/leonid-sejka.jpg"
      imageAlt="Odbačeni predmeti i komad luka u prvom planu, s obrisom zamka u daljini."
      imageCredit="Ilustracija: Novi Talas / AI"
      imageHeightClass="h-auto"
      imageObjectFit="contain"
      backHref="/kultura"
      backLabel="← Kultura"
      paragraphs={[
        { type: "paragraph", content: <>{"Predmet koji grad odbaci obično prestaje da nas zanima. Za Leonida Šejku, beogradskog slikara i arhitektu koji je umro "}<a className="underline underline-offset-2" href="https://www.enciklopedija.hr/clanak/sejka-leonid">{"15. decembra 1970."}</a>{", tu je tek počinjao život predmeta koji više ne mora ničemu da služi. Mogao je da se nađe uz drugu stvar s kojom ga dotad ništa nije povezivalo. Šejka je predmete sakupljao, razvrstavao, umnožavao u slikama i unosio u "}<a className="underline underline-offset-2" href="https://www.old.msub.org.rs/50-umetnika-msub-tematsko-vodjenje-dva-pogleda-ivan-tabakovic-i-leonid-sejka-kuca-legata-221114-u-12-h">{"asamblaže"}</a>{", kompozicije sastavljene od stvarnih predmeta. Može li slika ponovo da uspostavi veze među stvarima koje savremeni život razdvaja?"}</> },
        { type: "paragraph", content: <>{"Šejka je diplomirao arhitekturu u Beogradu 1960, ali je još kao student bio među pokretačima Mediale. Na beogradskoj izložbi "}<a className="underline underline-offset-2" href="https://zsmu.org/index.php/zsmu/sr_Latn/article/view/32">{"„Medialna istraživanja“ 1958. godine"}</a>{" njegova zaokupljenost predmetom već je izlazila iz okvira slike na platnu. U "}<a className="underline underline-offset-2" href="https://www.uzzpro.gov.rs/doc/biblioteka/MONOGRAFSKE%2029.03.2019.pdf#page=1467">{"„Traktatu o slikarstvu“"}</a>{" iz 1964. godine razradio je teoriju integralne slike. U renesansi, naročito kod Leonarda da Vinčija, "}<a className="underline underline-offset-2" href="https://zsmu.org/index.php/zsmu/sr_Latn/article/view/128">{"nalazio je podsticaj"}</a>{" za umetnost u kojoj posmatranje i mišljenje nisu odvojeni poslovi. Zanimalo ga je šta bi slikarstvo moglo da učini sa iskustvom sveta kakav stari majstori nisu poznavali."}</> },
        { type: "paragraph", content: <>{"U rukopisu "}<a className="underline underline-offset-2" href="https://msub.org.rs/accompanying-program/kabinet-cudesa-leonida-sejke-razgovor-sa-milenom-jokanovic/">{"„Grad–Đubrište–Zamak“"}</a>{", koji se čuva u Muzeju savremene umetnosti u Beogradu, tri mesta daju oblik toj potrazi. Grad proizvodi, koristi i odbacuje. Na Đubrištu njegov red popušta, pa stvari mogu da dođu u neočekivane odnose. Zamak je slika mogućeg središta, mesta na kojem bi rasuti delovi ponovo stekli smisao. Put do njega prolazi baš kroz ono što je Grad odbacio. Zato kod Šejke materijalno nije prepreka duhovnom iskustvu, već mesto na kojem ono može da počne."}</> },
        { type: "paragraph", content: <>{"Danas se ne gomilaju samo stvari. Gomilaju se i slike, kojih se odričemo brže nego predmeta: sledeća već traži pogled dok prethodnu nismo stigli da vidimo. Šejka nije mogao da poznaje taj oblik obilja, ali je poznavao trenutak u kojem od silnog mnoštva prestajemo da raspoznajemo pojedinosti. Celina koju je tražio ne bi sačuvala sve. Tražila bi da se zadržimo dovoljno dugo da uočimo vezu između dve stvari koje, na prvi pogled, jedna s drugom nemaju ništa."}</> },
      ]}
    />
  );
}

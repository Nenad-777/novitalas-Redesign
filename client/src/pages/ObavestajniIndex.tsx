/*
 * DESIGN: "Diplomatska Klasika" — Obaveštajni izvori index (listing)
 * Purpose: show articles from the intelligence sources section
 */

import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

const ARTICLES = [
  {"href":"/obavestajni-izvori/nemacka-nova-ovlascenja-tajnih-sluzbi","img":"/news/nemacka-obavestajne-sluzbe.jpg","alt":"Monumentalna ljudska senka pruža se preko kamenog platoa prema Brandenburškoj kapiji u Berlinu.","title":"Nemačke tajne službe dobijaju pravo da intervenišu","description":"Reforma obaveštajnog zakonodavstva dopušta službama da u izuzetnim okolnostima same spreče napad i otvara pitanje granica njihovih ovlašćenja.","date":"19. decembar 2026."},
  {"href":"/obavestajni-izvori/london-kraj-anonimnosti-na-ulicama","img":"/news/grad-koji-prepoznaje-svako-lice.jpg","alt":"Na crno-beloj ilustraciji londonske ulice tanki tamnocrveni kvadrat izdvaja jedno lice u gomili.","title":"London: Kraj anonimnosti na ulicama?","description":"Britanska prestonica uvodi fiksne kamere za prepoznavanje lica, otvarajući pitanje granice između javne bezbednosti i prava na privatnost.","date":"19. decembar 2026."},
  {"href":"/obavestajni-izvori/anatomija-digitalnog-kriminala-akira","img":"/news/akira-digitalni-kriminal.jpg","alt":"Mreža tankih crnih linija i čvorišta sa dva tamnocrvena kraja u središtu.","title":"Udar na Akiru: Kako je digitalna ucena postala industrija","description":"Operacija „Distopija“ onesposobila je deo infrastrukture mreže sa više od 12.000 žrtava. Istraga pokazuje da put do odgovornih vodi i preko službi koje su mreži omogućavale da radi.","date":"15. decembar 2026."},
  {"href":"/obavestajni-izvori/baric-u-svetskim-medijima","img":"/news/baric-arhivska-2015.jpg","alt":"Pogled iz vazduha na Barič, Savu i fabrički kompleks „Prve iskre“, 2015.","title":"Barič u svetskim medijima: Šta su novinari zaista otkrili?","description":"Razgovori BBC-ja i Financial Timesa sa sindikalnim poverenikom „Prve iskre“ ponovo otvaraju pitanje skladišnih kapaciteta fabrike. Iako je katastrofa u kojoj je poginulo 14 ljudi privukla pažnju vodećih svetskih medija, uzrok eksplozija još nije javno utvrđen.","date":"14. decembar 2026."},
  {"href":"/obavestajni-izvori/eksploziv-rusija-srbija-optuznica-subotica","img":"/news/geografija-skrivene-pretnje.jpg","alt":"Karta Evrope sa Srbijom u bordo boji i simboličnom tamnom senkom","title":"Eksploziv iz Rusije preko Srbije? Šta tvrdi optužnica iz Subotice","description":"Postupak je pokrenut protiv sedam osoba. Tužilaštvo nije objavilo ko je trebalo da primi pošiljke ni čemu su bile namenjene.","date":"7. decembar 2026."},
{"href": "/obavestajni-izvori/bec-proteruje-ruske-diplomate-moskva-najavljuje-odgovor", "img": "/news/bec-moskva-diplomate-2026-10-23.webp", "alt": "Urednička ilustracija: dve prazne stolice, ravnopravno postavljene zastavice Austrije i Rusije i zatvorena fascikla na diplomatskom stolu.", "title": "Beč proteruje ruske diplomate, Moskva najavljuje odgovor", "description": "Austrija je četvorici ruskih diplomata naložila da napuste zemlju. Među njima je i predstavnik pri OEBS-u koji se bavio vojnom bezbednošću i kontrolom naoružanja.", "date": "23. oktobar 2026."},
  {
    href: "/obavestajni-izvori/reuters-starshield-bela-kuca-ogranicenje-ukrajina",
    img: "/news/starshield-approved.jpg",
    alt: "AI ilustracija ukrajinskog vojnika sa satelitskim terminalom na položaju u sumrak.",
    title: "Bela kuća ograničila satelitsku vezu Ukrajini: ko je izdao nalog i zašto?",
    description: "Reuters navodi da je nalog za ograničenje vojnog sistema Starshield stigao iz Bele kuće. Identitet nalogodavca nije poznat, a pristup je kasnije obnovljen.",
    date: "16. oktobar 2026.",
  },
  {
    href: "/obavestajni-izvori/spijunska-afera-nemacka-evropske-sluzbe-strahuju-za-tajne",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Zentrale_des_Bundesnachrichtendienst%2C_Berlin.jpg",
    alt: "Sedište nemačke spoljne obaveštajne službe BND u Berlinu, arhivska fotografija.",
    title: "Špijunska afera u Nemačkoj: evropske službe strahuju za svoje tajne",
    description: "Posle hapšenja bivšeg direktora BND-a Augusta Haninga evropske partnerske službe proveravaju da li su kompromitovane i informacije koje su razmenjivale sa Nemačkom.",
    date: "11. oktobar 2026.",
  },
  {
    href: "/obavestajni-izvori/retklifova-misija-u-moskvi-dobija-nove-obrise",
    img: "/news/ratcliffe-moscow-red-line.jpg",
    alt: "Grafička ilustracija tajne američke misije u Moskvi: zvaničnik prelazi crvenu liniju na aerodromskoj pisti dok se u pozadini nalazi vojni transportni avion.",
    title: "Retklifova misija u Moskvi dobija nove obrise",
    description:
      "Dan nakon što je potvrđena nenajavljena poseta direktora CIA Džona Retklifa Moskvi, pojavili su se prvi konkretniji podaci o njegovim razgovorima. Šef ruske Spoljne obaveštajne službe Sergej Nariškin potvrdio je da se lično sastao sa Retklifom, dok američki mediji navode da je jedna od tema bilo upozorenje Moskvi da ne pokušava eskalaciju prema članicama NATO-a. Donald Tramp takvu interpretaciju, međutim, javno odbacuje.",
    date: "27. avgust 2026.",
  },
  {
    href: "/obavestajni-izvori/direktor-cia-u-moskvi",
    img: "/news/john-ratcliffe-cia.jpg",
    alt: "Direktor CIA Džon Retklif tokom sastanka u Situacionoj sobi Bele kuće.",
    title: "Direktor CIA u Moskvi",
    description:
      "Džon Retklif boravio je u nenajavljenoj poseti Moskvi i razgovarao sa predstavnicima ruskih obaveštajnih službi. Vladimir Putin nije učestvovao u sastancima, ali je, prema Kremlju, obavešten o njihovim rezultatima. Sadržaj razgovora nije objavljen, ali sama činjenica da je šef CIA stigao u rusku prestonicu predstavlja redak direktan kontakt dve sile u trenutku duboke konfrontacije zbog rata u Ukrajini.",
    date: "26. avgust 2026.",
  },
  {
    href: "/obavestajni-izvori/sta-se-to-dogadja-u-evropi-priprema-za-rat-bez-fronta",
    img: "/news/europe-war-without-front.jpg",
    alt: "Naftna platforma na otvorenom moru kao simbol ranjivosti evropske energetske i kritične infrastrukture.",
    title: "Šta se to događa u Evropi: priprema za rat bez fronta?",
    description:
      "Poljska i baltičke države pojačavaju zaštitu elektrana, brana, gasnih skladišta i druge ključne infrastrukture. Među scenarijima koje razmatraju obaveštajne službe nalazi se i mogućnost napada čije bi poreklo bilo namerno prikriveno.",
    date: "12. avgust 2026.",
  },
  {
    href: "/obavestajni-izvori/nemacka-menja-bnd-najveca-reforma-obavestajne-sluzbe",
    img: "/news/germany-bnd-modernization.jpg",
    alt: "Editorial illustration about the modernization of Germany's Federal Intelligence Service (BND)",
    title:
      "Nemačka menja BND: najveća reforma obaveštajne službe u poslednjim decenijama",
    description:
      "Berlin priprema najopsežniju reformu Savezne obaveštajne službe u poslednjim decenijama, sa fokusom na sajber operacije, elektronsko izviđanje i veštačku inteligenciju.",
    date: "28. jun 2026.",
  },
  {
    href: "/obavestajni-izvori/evropa-preispituje-oslanjanje-na-americke-obavestajne-sluzbe",
    img: "/news/europe-independent-intelligence.jpg",
    alt: "Ilustracija — Evropa i nezavisne obaveštajne službe",
    title: "Evropa preispituje oslanjanje na američke obaveštajne službe",
    description:
      "Evropske bezbednosne i obaveštajne službe sve otvorenije izražavaju zabrinutost zbog dugogodišnje zavisnosti od američkih obaveštajnih kapaciteta. Rat u Ukrajini i neizvesnost oko spoljnopolitičkog kursa Vašingtona pokrenuli su raspravu o jačanju evropskih obaveštajnih sposobnosti.",
    date: "9. jun 2026.",
  },
  {
    href: "/obavestajni-izvori/spijunske-aktivnosti-ne-jenjavaju-u-evropi",
    img: "/news/germany-police.jpg",
    alt: "Nemačka policija na ulicama — pojačane bezbednosne mere zbog obaveštajnih pretnji",
    title: "Špijunske aktivnosti ne jenjavaju u Evropi",
    description:
      "Evropske kontraobaveštajne službe beleže kontinuiran rast stranih operacija na tlu kontinenta. Nemačka je posebno izložena kineskim i ruskim naporima usmerenim ka industrijskim tajnama, vojnoj logistici i akademskim institucijama.",
    date: "21. maj 2026.",
  },
  {
    href: "/obavestajni-izvori/britanija-zakon-strane-proxy-mreze",
    img: "/news/london-spy-law.jpg",
    alt: "Ilustracija britanskog zakona protiv mreža stranih država",
    title: "Britanija sprema zakon protiv mreža stranih država",
    description:
      "London najavljuje zakon protiv stranih proxy mreža povezanih sa špijunažom, sabotažom, nasiljem i političkim uticajem neprijateljskih država.",
    date: "15. maj 2026.",
  },
  {
    href: "/obavestajni-izvori/kazakstan-spijun",
    img: "/news/kazakstan-spy.jpg",
    alt: "Uhapšeni osumnjičeni špijun u Berlinu — kazahstanski državljanin Sergej K",
    title:
      "Berlin u senci špijunaže: uhapšen osumnjičeni ruski agent, meta bile informacije o Ukrajini i NATO konvojima",
    description:
      "Nemački tužioci tvrde da je državljanin Kazahstana mesecima bio u kontaktu sa ruskom obaveštajnom službom i dostavljao podatke o vojnoj pomoći Ukrajini, odbrambenoj industriji i kretanju NATO konvoja.",
    date: "29. april 2026.",
  },
  {
    href: "/obavestajni-izvori/prvi-brifing",
    img: "/news/security-world.jpg",
    alt: "Obaveštajni brifing — globalna bezbednosna mapa",
    title: "OBAVEŠTAJNI BRIFING | 15. april 2026.",
    description:
      "Sažeti obaveštajni pregled: pomorski pritisci, digitalni nadzor i diplomatski balans u regionu Persijskog zaliva.",
    date: "15. april 2026.",
  },
  {
    href: "/obavestajni-izvori/nemacka-curenje-informacija",
    img: "/news/germany-intelligence.jpg",
    alt: "Poverljiva fascikla na stolu u nemačkom parlamentu",
    title:
      "Nemačka ograničava pristup poverljivim podacima zbog straha od curenja",
    description:
      "Nemačke vlasti počele su da ograničavaju pristup poverljivim informacijama čak i pojedinim poslanicima, usled zabrinutosti da bi osetljivi podaci mogli da procure ka stranim akterima.",
    date: "25. mart 2026.",
  },
  {
    href: "/obavestajni-izvori/cia-pokrenula-kampanju-za-regrutovanje-kineskih-vojnih-oficira",
    img: "/news/cia-china.jpg",
    alt: "CIA kampanja za regrutovanje kineskih vojnih oficira",
    title: "CIA pokrenula kampanju za regrutovanje kineskih vojnih oficira",
    description:
      "Američka CIA pokrenula javnu kampanju usmerenu ka potencijalnim izvorima unutar kineske vojske, objavivši video na kineskom jeziku koji cilja nezadovoljne oficire.",
    date: "14. mart 2026.",
  },
  {
    href: "/obavestajni-izvori/kina-spy-brodovi",
    img: "/images/obavestajni-izvori/kina-spy-ship.jpg",
    alt: "Kineski špijunski brod — nadzor u Persijskom zalivu",
    title:
      "Kina prati američke snage na Bliskom istoku uz pomoć AI i špijunskih brodova",
    description:
      "Nova analiza zapadnih bezbednosnih službi ukazuje da Kina sve intenzivnije prati kretanje američkih vojnih snaga u regionu Bliskog istoka.",
    date: "9. mart 2026.",
  },
  {
    href: "/obavestajni-izvori/rat-senki",
    img: "/news/obavestajni-image.jpg",
    alt: "Obaveštajni izveštaj — digitalni ekrani",
    title: "Rat senki: povratak obaveštajnih službi u središte geopolitike",
    description:
      "U savremenim međunarodnim odnosima rat se retko objavljuje, ali se gotovo stalno vodi. Ključne borbe odvijaju se izvan frontova.",
    date: "Februar 2026.",
  },
];

export default function ObavestajniIndex() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [hero, ...gridArticles] = ARTICLES;

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-300"
      style={{ backgroundColor: isDark ? "#111318" : "#ffffff" }}
    >
      <Header />

      <main
        className="py-12 md:py-16 flex-1"
        style={{ backgroundColor: isDark ? "#111318" : "#ffffff" }}
      >
        <section className="max-w-[1000px] mx-auto px-5">
          {/* Section header */}
          <div className="mb-10">
            <span className="kicker">Obaveštajni izvori</span>

            <p
              className="mt-3 text-[12px] md:text-[13px] uppercase"
              style={{
                fontFamily: "'EB Garamond', 'Garamond', Georgia, serif",
                letterSpacing: "0.28em",
                color: isDark ? "#9a978f" : "#555",
              }}
            >
              BEZBEDNOST OBAVEŠTAJNE OPERACIJE ANALITIKA
            </p>
          </div>

          {/* HERO ARTICLE — featured story */}
          <article className="mb-14">
            <Link href={hero.href} className="no-underline block group">
              <div className="overflow-hidden mb-3">
                <img
                  src={hero.img}
                  alt={hero.alt}
                  className="w-full h-[300px] md:h-[480px] object-cover object-center block transition-transform duration-500 group-hover:scale-[1.02]"
                  decoding="async"
                />
              </div>

              <div className="max-w-[760px]">
                <div
                  className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    color: isDark ? "#d9bf7a" : "#8B0000",
                  }}
                >
                  Istaknuta priča
                </div>

                <h2
                  className="text-[26px] md:text-[40px] font-bold leading-[1.15]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  {hero.title}
                </h2>

                <p
                  className="mt-3 nt-section-teaser nt-section-teaser--lead"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  {hero.description}
                </p>

                <div
                  className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em]"
                  style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    color: isDark ? "#d9bf7a" : "#8B0000",
                  }}
                >
                  Otvori tekst →
                </div>
              </div>
            </Link>
          </article>

          {/* Divider */}
          <hr
            className="mb-12"
            style={{ borderColor: isDark ? "#2a2a2e" : "#e5e5e5" }}
          />

          {/* Grid of remaining articles */}
          {gridArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {gridArticles.map(article => (
                <article key={article.href}>
                  <Link
                    href={article.href}
                    className="no-underline block group"
                  >
                    <div
                      className="border mb-4 overflow-hidden"
                      style={{
                        borderColor: isDark ? "#2a2a2e" : "#eee",
                        backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                      }}
                    >
                      <img
                        src={article.img}
                        alt={article.alt}
                        className="w-full h-[220px] object-cover object-center block transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <h3
                      className="text-[20px] md:text-[24px] font-bold leading-[1.2]"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        color: isDark ? "#e0ddd5" : "#111",
                      }}
                    >
                      {article.title}
                    </h3>

                    <p
                      className="mt-2 nt-section-teaser"
                      style={{
                        fontFamily: "'Lora', Georgia, serif",
                        color: isDark ? "#9a978f" : "#555",
                      }}
                    >
                      {article.description}
                    </p>

                    <div
                      className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em]"
                      style={{
                        fontFamily: "'Source Sans 3', sans-serif",
                        color: isDark ? "#d9bf7a" : "#8B0000",
                      }}
                    >
                      Otvori tekst →
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

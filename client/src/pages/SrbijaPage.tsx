/*
 * DESIGN: "Diplomatska Klasika" — Srbija index (listing)
 * CONCEPT: identično GeopolitikaIndex (čist grid sa karticama)
 * Title: Analiza nedelje
 * Subtitle: Najnovije i arhiva
 */

import { Link } from "wouter";
import { ODIHR_IMAGE } from "@/assets/odihrImage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

const IMAGES = {
  vucicZapad: "/news/vucic-zapad-centri-moci.webp",
  dijasporaGlasanje: "/news/glasanje-dijaspora-3-oktobar-hd.jpg",
  mediaIndependence: "/news/media-independence-election.jpg",
  lostRepublic: "/news/lost-republic.jpg",
  slomMedjunarodni: "/news/slom-medjunarodni.jpg",
  slavijaProtest: "/news/slavija-protest.jpg",
  iscezavanjeN1: "/news/iscezavanje-N1.jpg",
  izboriOdgovornost: "/news/izbori-odgovornost.jpg",
  izboriRezultati: "/news/izbori-rezultati.jpg",
  lokalniIzbori: "/news/lokalni-izbori.jpg",
  akademijaNovisad: "/news/akademija-novisad.jpg",
  zvucniTop: "/news/zvucni-top.jpg",
  kosovAmfiteatar: "/news/kosovo-amfiteatar.jpg",
  traktori: "/traktori-beograd.jpg",
  analizaNedeljeMars: "/analiza-nedelje-mars.jpg",
  heroOld: "/images/srbija-polarizacija.jpg",
};

export default function SrbijaPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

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
          {/* Title */}
          <div className="mb-10">
            <span className="kicker">Srbija</span>
            <p
              className="mt-3 text-[12px] md:text-[13px] uppercase"
              style={{
                fontFamily: "'EB Garamond', 'Garamond', Georgia, serif",
                letterSpacing: "0.28em",
                color: isDark ? "#9a978f" : "#555",
              }}
            >
              ANALIZA NEDELJE
            </p>
          </div>

          <article className="mb-10"><Link href="/srbija/evropa-se-odrice-ruskog-gasa-gde-je-srbija" className="no-underline"><img src="/news/srbija-ruski-gas-2027.jpg" alt="Gasovod koji se račva u dva pravca kao simbol energetskih i spoljnopolitičkih izbora Srbije." width={1920} height={1080} className="w-full h-auto"/><span className="kicker">SRBIJA</span><h2 className="mt-4 text-3xl font-bold">Evropa se odriče ruskog gasa. Gde je Srbija?</h2><p className="mt-3">Zabrana uvoza ruskog tečnog prirodnog gasa u Evropsku uniju menja okolnosti u kojima će buduća vlada Srbije oblikovati odnose sa Briselom i Moskvom.</p></Link></article>
          <article className="mb-10"><Link href="/srbija/konacni-rezultati-izbora-sta-sada-sledi" className="no-underline"><img src="/news/serbian-flag.jpg" alt="Akvarelna ilustracija zastave Srbije i Narodne skupštine." className="w-full h-auto"/><span className="kicker">SRBIJA · INFORMATOR</span><h2 className="mt-4 text-3xl font-bold">Konačni rezultati izbora su proglašeni: Šta sada sledi i kada Srbija dobija novu vlast?</h2><p className="mt-3">RIK je potvrdio 140 mandata Studentske liste. Objašnjavamo kada se konstituiše Skupština, kako se bira Vlada i ko do tada upravlja državom.</p></Link></article>
          <article className="mb-10"><Link href="/srbija/moze-li-sud-da-ponisti-pomilovanja-aleksandra-vucica" className="no-underline"><img src="/news/anketna-pomilovanja.jpg" alt="Minimalistička ilustracija vage pravde i zapečaćenih dokumenata." className="w-full h-auto"/><span className="kicker">SRBIJA · PRAVOSUĐE</span><h2 className="mt-4 text-3xl font-bold">Može li sud da poništi pomilovanja Aleksandra Vučića?</h2><p className="mt-3">Anketna komisija najavila je inicijativu za osporavanje pomilovanja 49 osoba. Može li Upravni sud preispitati odluke bivšeg predsednika?</p></Link></article>
          <article className="mb-10"><Link href="/srbija/associated-press-o-srbiji-posle-izbora" className="no-underline"><img src="/news/ap-about-serbia.jpg" alt="Minimalistička urednička ilustracija Narodne skupštine Srbije." className="w-full h-auto"/><span className="kicker">SRBIJA · MEĐUNARODNA ŠTAMPA</span><h2 className="mt-4 text-3xl font-bold">Associated Press o Srbiji posle izbora: Hapšenja, ostavke i promene u institucijama</h2><p className="mt-3">Američka agencija Associated Press opisuje istrage, ostavke i promene u medijima i institucijama Srbije nakon parlamentarnih izbora 25. oktobra.</p></Link></article>
          <article className="mb-10"><Link href="/srbija/izbori-se-ponavljaju-na-53-biracka-mesta-evo-sta-to-znaci" className="no-underline"><img src="/news/izbori-ostatak.jpg" alt="Minimalistička konceptualna ilustracija izbornog procesa: tamni krug sa izdvojenim crvenim segmentom." className="w-full h-auto"/><span className="kicker">SRBIJA · IZBORI</span><h2 className="mt-4 text-3xl font-bold">Izbori se ponavljaju na 53 biračka mesta: Evo šta to znači</h2><p className="mt-3">Republička izborna komisija odlučila je da se u nedelju, 1. novembra, ponovi glasanje na 53 biračka mesta u 24 grada i opštine širom Srbije. Pravo glasa ima ukupno 24.438 birača. Iako dosadašnji rezultati pokazuju jasnu prednost Studentske liste, izborni postupak još nije završen. Zašto se glasanje ponavlja, gde će građani ponovo izaći na birališta i može li to uticati na konačan izborni rezultat?</p></Link></article>
          <article className="mb-10"><Link href="/srbija/izbori-su-zavrseni-problemi-nisu-sta-je-odihr-utvrdio-o-srbiji" className="no-underline"><img src="/news/odihr-izbori-problemi-2026-10-27.jpg" alt="Urednička ilustracija glasačke kutije ispred Narodne skupštine Srbije." className="w-full h-auto"/><span className="kicker">SRBIJA · ANALIZA</span><h2 className="mt-4 text-3xl font-bold">Izbori su završeni, problemi nisu: Šta je ODIHR utvrdio o Srbiji</h2><p className="mt-3">Međunarodni posmatrači ocenili su da su vanredni parlamentarni izbori u Srbiji 25. oktobra protekli uz visoku izlaznost i uglavnom pozitivno ocenjen postupak glasanja, ali i ozbiljno narušenu ravnopravnost tokom kampanje. Preliminarni nalazi ODIHR-a ukazuju na zloupotrebu javnih resursa, pritiske na birače, pristrasno medijsko izveštavanje i nedostatke u zaštiti izbornog prava. Posle političkog preokreta, ovi nalazi otvaraju pitanje reformi koje predstoje državnim institucijama.</p></Link></article>
          <article className="mb-10"><Link href="/srbija/srbija-primer-celoj-evropi-nenasilni-protesti-doveli-do-politickog-preokreta" className="no-underline"><img src="/news/srbija-primer-evropi-2026-10-26-poster.jpg" alt="Okupljeni građani sa zastavama" className="w-full h-auto"/><h2 className="mt-4 text-3xl font-bold">Srbija primer celoj Evropi: nenasilni protesti doveli do političkog preokreta</h2><p className="mt-3">Posle gotovo dve godine studentskih i građanskih protesta, Srbija je na vanrednim parlamentarnim izborima doživela istorijsku političku promenu. Pobeda Studentske liste i priznanje izbornog poraza Aleksandra Vučića otvorili su novo poglavlje u zemlji, dok evropski mediji i zvaničnici pažljivo prate događaje koji bi mogli postati važan primer građanske mobilizacije.</p></Link></article>
          {/* LIST */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <article className="md:col-span-2"><Link href="/srbija/da-li-vucic-gubi-vlast-gardijan-o-snazi-studentskog-pokreta" className="no-underline"><img src="/news/gardijan-studentski-pokret-2026-10-21.png" alt="Minimalistička ilustracija olovke i glasačkog listića sa senkom zgrade vlasti." width={1672} height={941} className="w-full h-auto mb-4" /><span className="kicker">SRBIJA · IZBORI</span><h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]">Da li Vučić gubi vlast? Gardijan o snazi studentskog pokreta</h2><p className="mt-3 nt-section-teaser nt-section-teaser--lead">Četiri dana pred parlamentarne izbore, studentski pokret suočava vlast sa ozbiljnim političkim izazovom. Međutim, snaga protesta i izborna pobeda nisu isto: presudno je koliko će se podrške pretvoriti u glasove.</p><div className="mt-3 text-[12px] font-semibold uppercase">Otvori tekst →</div></Link></article>
            <article className="md:col-span-2"><Link href="/srbija/ko-ce-pobediti-na-izborima" className="no-underline"><img src="/news/ko-ce-pobediti-na-izborima-2026-10-19.png" alt="AI urednička ilustracija: providna glasačka kutija sa listićima ispred Narodne skupštine Srbije." width={1672} height={941} className="w-full h-auto mb-4" /><span className="kicker">SRBIJA · ANALIZA</span><h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]">{"Ko će pobediti na izborima?"}</h2><p className="mt-3 nt-section-teaser nt-section-teaser--lead">{"Izbori u Srbiji mogli bi da proizvedu paradoks: vlast koja osvoji većinu mandata, ali ne uspe da okonča krizu poverenja u izborni proces."}</p><div className="mt-3 text-[12px] font-semibold uppercase">Otvori tekst →</div></Link></article>
            <article className="md:col-span-2"><Link href="/srbija/vilson-upozorio-na-beloruski-scenario-svet-ce-pratiti-izbore-u-srbiji" className="no-underline"><img src="/news/wilson-crta-approved.webp" alt="Urednički kolaž: Džo Vilson levo i Narodna skupština Srbije desno." width={1536} height={864} className="w-full h-auto mb-4" /><span className="kicker">SRBIJA · IZBORI</span><h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]">Vilson upozorio na beloruski scenario: Svet će pratiti izbore u Srbiji</h2><p className="mt-3 nt-section-teaser nt-section-teaser--lead">Američki kongresmen razgovarao je sa predstavnicima CRTE o izbornim uslovima u Srbiji.</p><div className="mt-3 text-[12px] font-semibold uppercase">Otvori tekst →</div></Link></article>
            <article className="md:col-span-2">
              <Link href="/srbija/posle-svedocenja-o-cacilendu-i-15-martu-sve-glasniji-zahtevi-za-istragom" className="no-underline">
                <img src="/news/cacilend-15-mart-2025-nenad-maricic.avif" alt="Fotografija protesta u Beogradu 15. marta 2025. godine." className="w-full h-[260px] md:h-[420px] object-cover mb-4" />
                <span className="kicker">SRBIJA · ISTRAŽIVANJE</span>
                <h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]" style={{fontFamily:"'Playfair Display', Georgia, serif"}}>
                  Posle svedočenja o Ćacilendu i događajima 15. marta 2025. godine, sve glasniji zahtevi za istragom
                </h2>
                <p className="mt-3 nt-section-teaser nt-section-teaser--lead">Sve više glasova zahteva od tužilaštva da ispita navode o organizovanju plaćenih grupa, mogućoj zloupotrebi državnih resursa i ulozi policije tokom protesta u Beogradu.</p>
                <div className="mt-3 text-[12px] font-semibold uppercase">Otvori tekst →</div>
              </Link>
            </article>

            <article className="md:col-span-2">
              <Link href="/srbija/izbori-25-oktobra-odihr-biracki-spisak-kontrola-kampanje" className="no-underline">
                <img src={ODIHR_IMAGE} alt="Izbori u Srbiji: glasačka kutija, birački spisak i zastava — AI ilustracija." className="w-full h-[260px] md:h-[420px] object-cover mb-4" />
                <span className="kicker">SRBIJA · IZBORI</span>
                <h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]" style={{fontFamily:"'Playfair Display', Georgia, serif"}}>
                  Izbori 25. oktobra: ODIHR upozorava na probleme sa biračkim spiskom i kontrolom kampanje
                </h2>
                <p className="mt-3 nt-section-teaser nt-section-teaser--lead">Međunarodni posmatrači ukazuju na pitanja tačnosti biračkog spiska, korišćenja javnih sredstava i nadzora medija. Prvi izveštaj komisije za reviziju spiska očekuje se tek posle izbora.</p>
                <div className="mt-3 text-[12px] font-semibold uppercase">Otvori tekst →</div>
              </Link>
            </article>
            <article className="md:col-span-2"><Link href="/srbija/francuska-protesti-arte-srpski-studenti" className="no-underline"><img src="/news/france-serbian-protests.jpg" alt="Grafika Novi Talas: Francuska na nogama" className="w-full h-[260px] md:h-[420px] object-cover mb-4" /><span className="kicker">SVET · FRANCUSKA</span><h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]" style={{fontFamily:"Playfair Display, Georgia, serif"}}>Francuska na nogama, a na ARTE-u se govori o srpskim studentima</h2><p className="mt-3 nt-section-teaser nt-section-teaser--lead">Dok Francusku potresaju protesti mladih, Noé Girardot-Champsaur u javnoj objavi povodom gostovanja na ARTE-u ukazuje na iskustvo srpskih studenata i njihov politički odgovor vlastima.</p><div className="mt-3 text-[12px] font-semibold uppercase">Otvori tekst →</div></Link></article>
            <article className="md:col-span-2">
              <Link href="/srbija/vucic-i-zapad-optuzbe-za-autokratiju-stigle-su-u-centre-moci" className="no-underline">
                <div className="border mb-4 overflow-hidden" style={{ borderColor: isDark ? "#2a2a2e" : "#eee", backgroundColor: isDark ? "#1a1c22" : "#f7f7f7" }}>
                  <img src={IMAGES.vucicZapad} alt="Prazna konferencijska stolica u evropskoj institucionalnoj sali sa zastavama Evropske unije." className="w-full h-[260px] md:h-[420px] object-cover object-center block" decoding="async" />
                </div>
                <span className="kicker">SRBIJA · ANALIZA</span>
                <h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]" style={{ fontFamily: "'Playfair Display', serif", color: isDark ? "#e0ddd5" : "#111" }}>Vučić i Zapad: optužbe za autokratiju stigle su u centre moći</h2>
                <p className="mt-3 nt-section-teaser nt-section-teaser--lead" style={{ fontFamily: "'Lora', Georgia, serif", color: isDark ? "#9a978f" : "#555" }}>Godinama su Kosovo, regionalna stabilnost i geopolitika držali pitanja demokratije, slobode medija i vladavine prava u Srbiji u drugom planu odnosa sa Zapadom. Danas su optužbe za autoritarizam stigle mnogo dalje.</p>
                <div className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em]" style={{ fontFamily: "'Source Sans 3', sans-serif", color: isDark ? "#d9bf7a" : "#8B0000" }}>Otvori tekst →</div>
              </Link>
            </article>

            <article className="md:col-span-2">
              <Link href="/srbija/vazno-za-gradjane-srbije-u-inostranstvu-rok-za-prijavu-za-glasanje-istice-3-oktobra-u-ponoc" className="no-underline">
                <div className="border mb-4 overflow-hidden" style={{ borderColor: isDark ? "#2a2a2e" : "#eee", backgroundColor: isDark ? "#1a1c22" : "#f7f7f7" }}>
                  <img src={IMAGES.dijasporaGlasanje} alt="Editorial ilustracija glasanja građana Srbije u inostranstvu." className="w-full h-[260px] md:h-[420px] object-cover object-center block" decoding="async" />
                </div>
                <span className="kicker">SRBIJA · IZBORI</span>
                <h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]" style={{ fontFamily: "'Playfair Display', serif", color: isDark ? "#e0ddd5" : "#111" }}>
                  Važno za građane Srbije u inostranstvu: Rok za prijavu za glasanje ističe 3. oktobra u ponoć
                </h2>
                <p className="mt-3 nt-section-teaser nt-section-teaser--lead" style={{ fontFamily: "'Lora', Georgia, serif", color: isDark ? "#9a978f" : "#555" }}>
                  Studenti u blokadi traže hitnu reakciju MSP-a i RIK-a zbog prijavljenih problema sa zahtevima birača iz više država. Rok za prijavu ističe 3. oktobra u ponoć.
                </p>
                <div className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em]" style={{ fontFamily: "'Source Sans 3', sans-serif", color: isDark ? "#d9bf7a" : "#8B0000" }}>Otvori tekst →</div>
              </Link>
            </article>

            <article className="md:col-span-2">
              <Link
                href="/srbija/pravi-test-bice-izbori-sta-promene-na-vrhu-znace-za-n1-novu-danas-i-radar"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.mediaIndependence}
                    alt="Prazna urednička stolica pred ekranima sa izbornim grafikama, dok se preko redakcije nadvija anonimna senka."
                    className="w-full h-[260px] md:h-[420px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <span className="kicker">SRBIJA</span>
                <h2
                  className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Pravi test biće izbori: šta promene na vrhu znače za N1, Novu,
                  Danas i Radar?
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Promene u kompanijama koje stoje iza N1, Nove, Danasa i Radara
                  otvaraju novo poglavlje posle prodaje ovih medija portugalskom
                  Alpac Capitalu. U zemlji u kojoj su ove redakcije godinama
                  među najvažnijim kritičkim glasovima, pitanje više nije samo
                  ko je njihov vlasnik, već koliko će biti slobodne onda kada
                  njihovo izveštavanje bude najvažnije.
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

            <article className="md:col-span-2">
              <Link
                href="/srbija/srbija-bez-republike-moze-li-se-obnoviti-drzava-posle-cetrnaest-godina-vlasti-sns-a"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.lostRepublic}
                    alt="Minimalistička ilustracija kupole Narodne skupštine Srbije sa dugom senkom koja simbolizuje odnos između institucija i stvarne političke moći."
                    className="w-full h-[260px] md:h-[420px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <span className="kicker">ANALIZA</span>
                <h2
                  className="mt-2 text-[26px] md:text-[34px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Srbija bez republike: može li se obnoviti država posle
                  četrnaest godina vlasti SNS-a?
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Rasprava o nepoverenju Vladi Srbije otvara veće pitanje: šta
                  se dogodilo sa zemljom u kojoj institucije potvrđuju političku
                  volju oblikovanu izvan njih?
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

            <article>
              <Link
                href="/srbija/potpuni-slom-vuciceve-medjunarodne-reputacije"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.slomMedjunarodni}
                    alt="Ilustracija"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Potpuni slom Vučićeve međunarodne reputacije
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Zabrana ulaska grupi državljana Srbije u Crnu Goru otvorila je
                  pitanje međunarodnog ugleda Aleksandra Vučića i političkog
                  sistema koji je gradio više od decenije.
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

            {/* NOVA VEST — Slavija protest */}
            <article>
              <Link
                href="/srbija/posle-slavije-vlast-ulazi-u-fazu-politicke-nervoze"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.slavijaProtest}
                    alt="Ilustracija"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Posle Slavije: vlast ulazi u fazu političke nervoze
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Studentski pokret pokazuje sve jasnije obrise političke
                  artikulacije, dok vlast istovremeno pokušava da kupi vreme i
                  spreči formiranje studentske izborne liste čiji identitet još
                  nije poznat javnosti.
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

            {/* NOVA ANALIZA — N1 pritisci */}
            <article>
              <Link
                href="/srbija/senke-nad-ekranom-tiho-preuzimanje-ili-kontrolisano-gasenje-istine"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.iscezavanjeN1}
                    alt="Ilustracija procesa nestajanja javnog prostora kroz pritisak na medije."
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  SENKE NAD EKRANOM: Tiho preuzimanje ili kontrolisano gašenje
                  istine
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Proces pritiska na nezavisne medije retko je otvoren i nagao.
                  Mnogo češće odvija se postepeno, kroz smene, promene
                  uređivačke politike i sužavanje prostora javne reči. Slučaj N1
                  otvara pitanje granica takvog procesa u savremenom društvu.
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

            {/* NOVA VEST — Nepravilnosti na izborima */}
            <article>
              <Link
                href="/srbija/izbori-nepravilnosti-krivicna-odgovornost"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.izboriOdgovornost}
                    alt="Ilustracija biračkog mesta u Srbiji tokom izbornog dana"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Nepravilnosti na izborima: zakon predviđa krivičnu odgovornost
                  za manipulacije
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Prijavljene nepravilnosti tokom izbora u Srbiji otvaraju
                  pitanje krivične odgovornosti za manipulacije i zloupotrebe
                  izbornog procesa.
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

            {/* NOVA VEST — Rezultati izbora */}
            <article>
              <Link href="/srbija/izbori-rezultati" className="no-underline">
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.izboriRezultati}
                    alt="Ilustracija izbornih rezultata u Srbiji"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Tesne razlike i smanjenje prednosti vlasti: preliminarni
                  rezultati u deset opština
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Preliminarni rezultati lokalnih izbora u deset opština u
                  Srbiji: vladajuća koalicija zadržala vlast uz vidljivo
                  smanjene razlike i tesne odnose snaga.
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

            {/* NOVA ANALIZA — Lokalni izbori */}
            <article>
              <Link
                href="/srbija/lokalni-izbori-analiza"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.lokalniIzbori}
                    alt="Minimalistička ilustracija glasačke kutije sa bojama srpske zastave u pozadini, simbol lokalnih izbora i političkog sistema"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Analiza predstojećih izbora: da li je moguć početak promena?
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Analiza predstojećih lokalnih izbora u Srbiji: uslovi,
                  kontrola procesa i nova energija na terenu.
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

            {/* NOVA ANALIZA — Akademija umetnosti Novi Sad */}
            <article>
              <Link href="/srbija/akademija-novisad" className="no-underline">
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.akademijaNovisad}
                    alt="Akademija umetnosti u Novom Sadu — studenti na ulici"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Grad odlučuje, studenti na ulici: Akademiji umetnosti preti
                  gubitak prostora
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Odbornici odlučuju o oduzimanju prostora Akademiji umetnosti u
                  Novom Sadu, dok studenti i profesori protestuju i upozoravaju
                  na posledice.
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

            {/* NOVA ANALIZA — Ko je pucao u Srbiju? */}
            <article>
              <Link
                href="/srbija/ko-je-pucao-u-srbiju"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.zvucniTop}
                    alt="Zvučni top — akustično oružje upotrebljeno na protestu u Beogradu"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Ko je pucao u Srbiju?
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Događaji od 15. marta i dalje predstavljaju jedno od najtežih
                  otvorenih pitanja savremene srpske politike — ko je i čime
                  udario na demonstrante u centru Beograda?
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

            {/* NOVA ANALIZA — Tiho gašenje srpskih univerziteta na Kosovu */}
            <article>
              <Link
                href="/srbija/tiho-gasenje-srpskih-univerziteta-na-kosovu"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.kosovAmfiteatar}
                    alt="Amfiteatar Univerziteta u Kosovskoj Mitrovici"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Tiho gašenje srpskih univerziteta na Kosovu
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Hiljade studenata i profesora mogle bi ostati bez univerziteta
                  dok administrativne mere postepeno onemogućavaju rad srpskih
                  fakulteta u Kosovskoj Mitrovici.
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

            {/* NOVA ANALIZA — Selo ne prašta poraz */}
            <article>
              <Link
                href="/srbija/selo-ne-prasta-poraz-vest"
                className="no-underline"
              >
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.traktori}
                    alt="Kolona traktora ka Beogradu"
                    className="w-full h-[220px] object-cover object-center block"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Selo ne prašta poraz
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Blokade su završene, ali poljoprivrednici odlaze sa protesta
                  bez dogovora sa državom, što otvara pitanje političkih
                  posledica u zemlji čiju stabilnost vekovima nosi selo.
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

            {/* Marš za pravosuđe */}
            <article>
              <Link href="/srbija/mars-za-pravosudje" className="no-underline">
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.analizaNedeljeMars}
                    alt="Marš za pravosuđe — ilustracija"
                    className="w-full h-[220px] object-cover object-center block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Marš za pravosuđe: kada institucije postanu centralno
                  političko pitanje
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Kada sudovi postanu tema politike, društvo raspravlja o
                  sopstvenom ustavnom identitetu i o granicama izvršne vlasti.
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

            {/* Podeljeno društvo */}
            <article>
              <Link href="/srbija/podeljeno-drustvo" className="no-underline">
                <div
                  className="border mb-4 overflow-hidden"
                  style={{
                    borderColor: isDark ? "#2a2a2e" : "#eee",
                    backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                  }}
                >
                  <img
                    src={IMAGES.heroOld}
                    alt="Podeljeno društvo — ilustracija"
                    className="w-full h-[220px] object-cover object-center block"
                    style={{ opacity: isDark ? 0.9 : 1 }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h2
                  className="text-[22px] md:text-[26px] font-bold leading-[1.2]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: isDark ? "#e0ddd5" : "#111",
                  }}
                >
                  Podeljeno društvo: Srbija u ogledalu globalne polarizacije
                </h2>

                <p
                  className="mt-2 nt-section-teaser"
                  style={{
                    fontFamily: "'Lora', Georgia, serif",
                    color: isDark ? "#9a978f" : "#555",
                  }}
                >
                  Polarizacija više nije izuzetak, već pravilo: od Vašingtona do
                  Evrope, a zatim i u Srbiji, gde se politička borba pretvara u
                  borbu za legitimitet.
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
          </div>

          {/* Back */}
          <hr className="editorial-divider my-12" />

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 no-underline"
            style={{
              fontFamily: "'Source Sans 3', sans-serif",
              color: isDark ? "#d9bf7a" : "#8B0000",
            }}
          >
            &larr; Nazad na naslovnu
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

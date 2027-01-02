// Homepage rotation contract:
// keep exactly eight secondary stories. On every new publication, prepend the
// previous HERO here and let the oldest secondary story fall off automatically.
export const HOME_ARTICLE_CANDIDATES = [
{"href":"/geopolitika/2027-svet-sa-sve-manje-rezervi","title":"2027: Svet sa sve manje rezervi","imageSrc":"/news/global-outlook-2027.jpg","imageAlt":"Stilizovani globus u krhkoj ravnoteži na zategnutoj čeličnoj žici.","category":"SPECIJALNO IZDANJE","description":"Globalna privreda mogla bi da ubrza rast, ali će ratovi, klimatski poremećaji i tehnološka transformacija istovremeno iskušavati sposobnost država da odgovore na nove krize."},
{"href":"/srbija/evropa-se-odrice-ruskog-gasa-gde-je-srbija","title":"Evropa se odriče ruskog gasa. Gde je Srbija?","imageSrc":"/news/srbija-ruski-gas-2027.jpg","imageAlt":"Gasovod koji se račva u dva pravca kao simbol energetskih i spoljnopolitičkih izbora Srbije.","category":"SRBIJA","description":"Zabrana uvoza ruskog tečnog prirodnog gasa u Evropsku uniju menja okolnosti u kojima će buduća vlada Srbije oblikovati odnose sa Briselom i Moskvom."},
{"href":"/nasa-planeta/2027-godina-gubitka-kontrole-nad-ai","title":"2027: Godina u kojoj bi čovek mogao izgubiti kontrolu nad veštačkom inteligencijom","imageSrc":"/news/ai-2027-gubitak-kontrole.jpg","imageAlt":"Futuristička sfera veštačke inteligencije širi svetlosnu mrežu izvan prozirnog okvira, dok je posmatra usamljena ljudska figura.","category":"NAŠA PLANETA","description":"Direktor Microsoft AI upozorava na mogućnost ozbiljnog incidenta sa autonomnim sistemima, dok istovremeno predviđa izuzetne naučne i medicinske proboje."},
{"href":"/obavestajni-izvori/izraelski-obavestajni-podaci-kuba","title":"Izraelski obaveštajni podaci u pozadini američkog napada na Kubu","imageSrc":"/news/izraelski-obavestajni-podaci-kuba.webp","imageAlt":"Konceptualna ilustracija obaveštajnog dosijea sa senkama američke i izraelske zastave i geografskom kartom Kube.","category":"OBAVEŠTAJNI IZVORI","description":"Ekskluzivno istraživanje Reutersa otkriva da je Donald Tramp još tokom leta 2025. godine bio upoznat sa izraelskim obaveštajnim procenama o navodnoj vojnoj pretnji sa Kube, koje američke službe nisu potvrdile."},
{"href":"/geopolitika/svet-reaguje-na-napad-na-kubu","title":"Svet reaguje na napad na Kubu: Vašington sve usamljeniji","imageSrc":"/news/kuba-medjunarodno-pravo-reakcije-sveta.webp","imageAlt":"Sala Saveta bezbednosti Ujedinjenih nacija u Njujorku, 6. septembra 2024. godine, arhivska fotografija.","category":"GEOPOLITIKA","description":"Američka vojna intervencija izazvala je protivljenje brojnih država, uključujući tradicionalne saveznike Vašingtona, dok je vanredna sednica Saveta bezbednosti UN završena bez konkretne odluke."},
{"href":"/geopolitika/sad-vojni-napad-na-kubu","title":"SAD izvršile direktan vojni napad na Kubu","imageSrc":"/news/sad-vojni-napad-na-kubu.webp","imageAlt":"Crveno-crna grafička ilustracija aviona iznad obale Havane.","category":"GEOPOLITIKA","description":"Američko bombardovanje Havane otvorilo je novu međunarodnu krizu. Ujedinjene nacije pozvale su na obustavu neprijateljstava, poštovanje međunarodnog prava i sprečavanje dalje vojne eskalacije."},
{"href":"/geopolitika/kuba-pred-novom-vojnom-krizom","title":"Kuba pred novom vojnom krizom","imageSrc":"/news/kuba-americki-brod.jpg","imageAlt":"Američki vojni brod USS Hershel „Woody“ Williams na Atlantiku 17. oktobra 2020. godine, arhivska fotografija.","category":"GEOPOLITIKA","description":"Američki ratni brod snimljen je nadomak kubanske obale, dok Pentagon, prema izveštajima američkih medija, razmatra mogućnost vojne operacije."},
{"href":"/srbija/srbija-novi-ekonomski-model","title":"Srbija pred novim ekonomskim modelom","imageSrc":"/news/srbija-novi-ekonomski-model.jpg","imageAlt":"Otvorena knjiga iz čijih stranica izrastaju krovovi fabričkih hala.","category":"SRBIJA","description":"Bečki institut za međunarodne ekonomske studije predlaže promenu razvojne politike Srbije, sa snažnijim osloncem na domaću privredu, tehnološke inovacije i produktivnost."},
{"href":"/nasa-planeta/ciklon-sobova","title":"Zašto se stotine sobova vrte u krug?","imageSrc":"/news/ciklon-sobova.jpg","imageAlt":"Umetnička rekonstrukcija stada sobova koje se kreće u kružnoj formaciji u snežnom arktičkom pejzažu.","category":"NAŠA PLANETA","description":"Stotine životinja kreću se u gotovo savršeno usklađenoj spirali, stvarajući jedan od najfascinantnijih prizora kolektivnog ponašanja u životinjskom svetu."},
{"href":"/geopolitika/prva-zena-na-celu-ujedinjenih-nacija","title":"Prvi put u istoriji, žena na čelu Ujedinjenih nacija","imageSrc":"/news/catherine-pollard.jpg","imageAlt":"Ketrin Polard, diplomatkinja iz Gvajane i dugogodišnja zvaničnica Ujedinjenih nacija.","category":"GEOPOLITIKA","description":"Diplomatkinja iz Gvajane Ketrin Polard preuzeće 1. januara privremeno rukovođenje svetskom organizacijom, nakon što Savet bezbednosti nije uspeo da postigne dogovor o nasledniku Antonija Gutereša."},
{"href":"/kultura/u-svetu-u-kojem-je-aristotel-poducavao-aleksandra","title":"U svetu u kojem je Aristotel podučavao Aleksandra","imageSrc":"/news/aristotel-aleksandar-mieza.webp","imageAlt":"Rimska staklena kameja plave boje sa portretom Aleksandra Makedonskog u lavljoj koži.","category":"KULTURA","description":"Monumentalni mozaik otkriven u antičkoj Miezi, na severu Grčke, otvara novo poglavlje u razumevanju umetnosti i obrazovanja u doba Filipa II Makedonskog."},
{"href":"/geopolitika/vasington-novi-bezbednosni-poredak-evrope","title":"Vašington traži novi bezbednosni poredak Evrope","imageSrc":"/news/evropa-novi-bezbednosni-poredak.jpg","imageAlt":"Stilizovana mapa Evrope u obliku pregovaračkog stola preko kojeg se pružaju tri ljudske senke.","category":"GEOPOLITIKA","description":"Vašington razmatranje bezbednosnih garancija Ukrajini povezuje sa širim dogovorom evropskih država i Rusije o sprečavanju budućih sukoba na kontinentu."},
{"href":"/geopolitika/tramp-preti-seulu-povlacenjem-vojske","title":"Tramp preti Seulu povlačenjem američke vojske","imageSrc":"/news/koreja-saveznistvo-na-niti.jpg","imageAlt":"Tamna silueta Korejskog poluostrva iznad jedne zategnute crvene niti.","category":"GEOPOLITIKA","description":"Predsednik SAD povezao je troškove vojnog prisustva u Južnoj Koreji s trgovinskim pregovorima, dok za 2027. najavljuje mogućnost susreta s Kim Džong Unom."},
{"href":"/obavestajni-izvori/nemacka-nova-ovlascenja-tajnih-sluzbi","title":"Nemačke tajne službe dobijaju pravo da intervenišu","imageSrc":"/news/nemacka-obavestajne-sluzbe.jpg","imageAlt":"Monumentalna ljudska senka pruža se preko kamenog platoa prema Brandenburškoj kapiji u Berlinu.","category":"OBAVEŠTAJNI IZVORI","description":"Reforma obaveštajnog zakonodavstva dopušta službama da u izuzetnim okolnostima same spreče napad i otvara pitanje granica njihovih ovlašćenja."},
{"href":"/obavestajni-izvori/london-kraj-anonimnosti-na-ulicama","title":"London: Kraj anonimnosti na ulicama?","imageSrc":"/news/grad-koji-prepoznaje-svako-lice.jpg","imageAlt":"Na crno-beloj ilustraciji londonske ulice tanki tamnocrveni kvadrat izdvaja jedno lice u gomili.","category":"OBAVEŠTAJNI IZVORI","description":"Britanska prestonica uvodi fiksne kamere za prepoznavanje lica, otvarajući pitanje granice između javne bezbednosti i prava na privatnost."},
{"href":"/kultura/od-kana-do-oskara-ben-imana","title":"Od Kana do Oskara: Ruandski film o nasleđu ćutanja","imageSrc":"/news/ben-imana.jpg","imageAlt":"Dve prazne drvene stolice kraj otvorenih vrata kroz koja se vide brda. Ilustracija: Novi Talas / AI.","category":"KULTURA","description":"Posle Zlatne kamere u Kanu, debitantsko ostvarenje Marie-Clémentine Dusabejambo „Ben’Imana“ ušlo je u uži izbor za Oskara. Priča o životu posle genocida nad Tutsijima prerasta u intimnu studiju o granicama ljudskog praštanja."},
{"href":"/geopolitika/g20-svet-izmedju-saradnje-i-suparnistva","title":"Tramp je objavio deklaraciju G20. Brazil je rekao ne.","imageSrc":"/news/g20-samit-2026.jpg","imageAlt":"Kružni konferencijski sto sa obrisima kontinenata, posmatran odozgo.","category":"GEOPOLITIKA","description":"Bela kuća objavila je završni tekst koji Brazil nije podržao. U njemu se poziva na sigurnije snabdevanje energijom, ali svaka članica zadržava pravo da bira sopstvene izvore."},
{"href":"/obavestajni-izvori/anatomija-digitalnog-kriminala-akira","title":"Udar na Akiru: Kako je digitalna ucena postala industrija","imageSrc":"/news/akira-digitalni-kriminal.jpg","imageAlt":"Mreža tankih crnih linija i čvorišta sa dva tamnocrvena kraja u središtu.","category":"OBAVEŠTAJNI IZVORI","description":"Operacija „Distopija“ onesposobila je deo infrastrukture mreže sa više od 12.000 žrtava. Istraga pokazuje da put do odgovornih vodi i preko službi koje su mreži omogućavale da radi."},
{"href":"/kultura/leonid-sejka-potraga-za-izgubljenom-celinom","title":"Leonid Šejka, 56 godina kasnije: Šta je slikar video u odbačenim stvarima?","imageSrc":"/news/leonid-sejka.jpg","imageAlt":"Odbačeni predmeti i komad luka u prvom planu, s obrisom zamka u daljini.","category":"KULTURA","description":"Na godišnjicu smrti jednog od pokretača Mediale, vraćamo se slikaru koji je odbačene predmete unosio u umetnost da bi pokazao veze koje u svakodnevnom životu više ne primećujemo."},
{"href":"/obavestajni-izvori/baric-u-svetskim-medijima","title":"Barič u svetskim medijima: Šta su novinari zaista otkrili?","imageSrc":"/news/baric-arhivska-2015.jpg","imageAlt":"Pogled iz vazduha na Barič, Savu i fabrički kompleks „Prve iskre“, 2015.","category":"OBAVEŠTAJNI IZVORI","description":"Razgovori BBC-ja i Financial Timesa sa sindikalnim poverenikom „Prve iskre“ ponovo otvaraju pitanje skladišnih kapaciteta fabrike. Iako je katastrofa u kojoj je poginulo 14 ljudi privukla pažnju vodećih svetskih medija, uzrok eksplozija još nije javno utvrđen."},
{"href":"/obavestajni-izvori/baric-evropski-talas-sabotaza","title":"Barič i evropski talas sabotaža: Ima li osnova za poređenje?","imageSrc":"/news/baric-eksplozija.jpg","imageAlt":"Grafička ilustracija velikog crnog oblaka eksplozije na crvenoj podlozi.","category":"OBAVEŠTAJNI IZVORI","description":"Višedecenijska istorija eksplozija u „Prvoj iskri“, strateški značaj fabrike i dokumentovani slučajevi sabotaže širom Evrope zahtevaju sagledavanje tragedije u Bariču iz više različitih perspektiva."},
{"href":"/kultura/mastilo-i-moc-ink-deni-bojl","title":"Mastilo i moć: Novi film Denija Bojla o rađanju medijskog populizma","imageSrc":"/news/ink-premijera-toronto.jpg","imageAlt":"Gaj Pirs, Džek O’Konel i Deni Bojl na premijeri filma „Ink“ u Torontu. Foto: Gabriel Hutchinson / Wikimedia Commons, CC BY-SA 4.0.","category":"KULTURA","description":"Novi film oskarovca Denija Bojla vraća nas u London 1969. godine, kada su Rupert Mardok i urednik Lari Lamb započeli transformaciju britanske štampe, čije posledice prepoznajemo i u savremenom medijskom svetu."},
{"href":"/geopolitika/netanjahu-izgubio-vlast-ajzenkot","title":"Netanjahu je izgubio vlast. Od koga zavisi nova vlada?","description":"Gadi Ajzenkot preuzeo je dužnost zahvaljujući i poslanicima koji ne ulaze u njegov kabinet. Njegov prvi politički test biće istraga bezbednosnih propusta koje je prethodna vlada odbijala da prepusti nezavisnoj komisiji.","imageSrc":"/news/izrael-posle-netanjahua.jpg","imageAlt":"Prazna tamnoplava stolica i senka profila Benjamina Netanjahua na zidu.","category":"GEOPOLITIKA"},
{"href":"/geopolitika/vojni-sengen-evropa-otvara-granice","category":"GEOPOLITIKA","title":"Vojni Šengen: Evropa otvara granice za svoje armije","description":"Brisel je postigao dogovor o novim pravilima za ubrzano kretanje vojske i vojne opreme širom Evropske unije, čime evropska odbrambena integracija ulazi u novu fazu.","imageSrc":"/news/military-schengen.jpg","imageAlt":"Zlatna linija prolazi kroz poravnate otvore četiri svetle pregrade na tamnoplavoj pozadini."},
{"href":"/geopolitika/afd-vodi-saksoniju-anhalt","category":"GEOPOLITIKA","title":"AfD prvi put vodi nemačku pokrajinu. Šta to menja?","description":"Ulrih Zigmund dobio je više glasova nego što njegova stranka ima poslanika. Ko ga je podržao i da li će mu ti glasovi biti na raspolaganju pri usvajanju zakona i budžeta, ostaje otvoreno.","imageSrc":"/news/landtag-saksonija-anhalt.webp","imageAlt":"Prazna plenarna sala pokrajinskog parlamenta Saksonije-Anhalt u Magdeburgu. Foto: © ltlsa/stb."},
{"href":"/obavestajni-izvori/eksploziv-rusija-srbija-optuznica-subotica","category":"OBAVEŠTAJNI IZVORI","title":"Eksploziv iz Rusije preko Srbije? Šta tvrdi optužnica iz Subotice","description":"Postupak je pokrenut protiv sedam osoba. Tužilaštvo nije objavilo ko je trebalo da primi pošiljke ni čemu su bile namenjene.","imageSrc":"/news/geografija-skrivene-pretnje.jpg","imageAlt":"Karta Evrope sa Srbijom u bordo boji i simboličnom tamnom senkom"},
{"href":"/nasa-planeta/umetnost-iz-ledenog-doba-ptice-hohle-fels","category":"NAŠA PLANETA","title":"Umetnost iz ledenog doba: Čudesno otkriće staro 40.000 godina","description":"Dve minijaturne skulpture ptica od mamutove kljove, pronađene u nemačkoj pećini, otkrivaju fascinantne detalje o umetničkom stvaralaštvu praistorijskog čoveka.","imageSrc":"/news/ice-age-birds.jpg","imageAlt":"Dve ptičje figurine od mamutove kljove iz pećine Hohle Fels na crnoj pozadini"},
{"href":"/srbija/studentski-pokret-pred-izazovom-demokratije","category":"SRBIJA","title":"Studentski pokret pred izazovom demokratije ili kako sačuvati duh studentskog pokreta?","description":"Studentski pokret otvorio je novo poglavlje političke istorije Srbije. Pred njim je sada možda i zahtevniji istorijski izazov – kako da svoj demokratski potencijal prenese na čitavo društvo, a da sam ne postane novi centar koncentracije političke moći.","imageSrc":"/news/vise-oslonaca-studentski-pokret.png","imageAlt":"Crvena pletena mreža na odvojenim kamenim osloncima iznad stilizovanog ušća Save u Dunav."},
{"href":"/srbija/nis-rafinerija-pancevo-ofac-licenca","category":"SRBIJA","title":"Zašto sudbina rafinerije u Pančevu zavisi od Vašingtona?","description":"Dozvola za rad ističe 11. decembra. Mađarski MOL ima odvojena odobrenja za pregovore i pripremne poslove, ali kupoprodaja ruskog udela nije završena.","imageSrc":"/news/pancevo-marek-slusarczyk.jpg","imageAlt":"Arhivski snimak Rafinerije nafte u Pančevu iz vazduha."},
{"href":"/srbija/nova-vlada-do-kraja-decembra","category":"SRBIJA","title":"Nova vlada do kraja decembra?","description":"Poslanica Studentske liste Katarina Šćepanović očekuje izbor vlade do kraja godine. Dogovori su u toku, ali predlog mandatara još nije objavljen.","imageSrc":"/news/dom-narodne-skupstine.jpg","imageAlt":"Arhivska fotografija Doma Narodne skupštine u Beogradu."},
{"href":"/nasa-planeta/kako-je-nastao-zivot-asteroid-benu","category":"NAŠA PLANETA","title":"Kako je nastao život? Trag iz prašine asteroida","description":"U materijalu koji je NASA donela sa asteroida otkrivena su jednostavna jedinjenja sa vezama kakve koriste žive ćelije. Nalaz pokazuje da takve veze mogu nastati i u neživoj materiji.","imageSrc":"/news/benu-nasa.jpg","imageAlt":"Kamenčići i prašina asteroida Benu u otvorenom sakupljaču sonde OSIRIS-REx."},
{"href":"/geopolitika/spanija-posle-izbora-hoce-li-krajnja-desnica-uci-u-vladu","category":"GEOPOLITIKA","title":"Španija posle izbora: Hoće li krajnja desnica ući u vladu?","description":"Konzervativci su osvojili najviše mandata, ali im nedostaje većina. Posle sastanka lidera dveju stranaka, Narodna stranka zagovara ulazak Voksa u kabinet. Dogovor još nije postignut.","imageSrc":"/news/spanija-posle-izbora.png","imageAlt":"Grafička ilustracija madridskog trga Puerta del Sol prekrivenog španskim zastavama."},
{"href":"/nasa-planeta/vukovi-po-meri-proslosti","category":"NAŠA PLANETA","title":"Može li čovek da poništi izumiranje?","description":"Američka kompanija Colossal predstavila je dva nova mladunca sa osobinama koje pripisuje praistorijskom vuku. Izgleda da je lakše ponoviti neke od tih osobina nego obnoviti vrstu kojoj su pripadale.","imageSrc":"/news/vukovi-po-meri-proslosti.webp","imageAlt":"Savremeni vuk uz otisak fosilne lobanje."},
{"href":"/kultura/oce-nas-izmedju-vere-i-straha","category":"KULTURA","title":"„Oče naš“: Između vere i straha","description":"Međunarodno nagrađivani debitantski dugometražni igrani film Gorana Stankovića, koji preispituje granice vere, poslušnosti i zloupotrebe autoriteta, od 3. decembra je pred domaćom bioskopskom publikom.","imageSrc":"","imageAlt":""},
{"href":"/nasa-planeta/tragovi-erupcije-u-marijanskom-rovu","category":"NAŠA PLANETA","title":"Vulkani u najdubljem rovu sveta","description":"Robotska ronilica pronašla je najdublje dosad poznate naslage eksplozivnog vulkanizma. Kako se magma raspršila pod tolikim pritiskom, još nije razjašnjeno.","imageSrc":"/news/marijanski-rov-vulkanski-tragovi.webp","imageAlt":"Snop svetla robotske ronilice otkriva kamene naslage na padini rova."},
{"href":"/nasa-planeta/zemlja-koju-je-terra-zabelezila","category":"NAŠA PLANETA","title":"Poslednji pogled na Zemlju","description":"Posle gotovo 27 godina NASA završava naučna posmatranja satelita Terra. Njegova arhiva čuva nešto što nijedan novi satelit ne može da snimi: Zemlju kakva je bila na početku ovog veka.","imageSrc":"/news/terra-poslednji-pogled.webp","imageAlt":"Mali satelit Terra iznad tamnog Zemljinog horizonta, oivičenog tankom plavom linijom atmosfere."},
{"href":"/geopolitika/evropa-pred-skupom-zimom","category":"GEOPOLITIKA","title":"Evropa pred skupom zimom","description":"Evropska komisija zasad ne očekuje nestašice. Manje zalihe, međutim, znače da bi duži hladni talas mogao da primora Uniju da kupuje više gasa upravo kada poraste potražnja.","imageSrc":"/news/europe-energy-crisis.jpg","imageAlt":"Zaleđena karta Evrope preko koje prolazi gasovod sa narandžastim plamenom."},
{"href":"/nasa-planeta/slom-civilizacije","category":"NAŠA PLANETA","title":"Slom civilizacije","description":"Međunarodni dan borbe protiv nasilja nad ženama ponovo je razotkrio poražavajuću sliku čovečanstva u 21. veku.","imageSrc":"/news/slom-civilizacije.jpg","imageAlt":"Napukla kamena skulptura žene kojoj crna tkanina prekriva usta."},
{"href":"/geopolitika/albanija-studenti-traze-ostavku-edija-rame","category":"GEOPOLITIKA","title":"Albanija na nogama: studenti traže ostavku Edija Rame","description":"Dan nezavisnosti Albanije obeležili su masovni antivladini protesti i sukobi demonstranata sa policijom.","imageSrc":"/news/albanija-protesti.jpg","imageAlt":"Ilustracija demonstranata naspram policijskog kordona sa štitovima."},
{"href":"/srbija/deutsche-welle-suzava-se-obruc-oko-aleksandra-vucica","category":"SRBIJA","title":"Deutsche Welle: Sužava se obruč oko Aleksandra Vučića?","description":"Deutsche Welle analizira slučajeve koji otvaraju pitanje moguće krivične odgovornosti bivšeg predsednika Srbije.","imageSrc":"/news/chair-court.jpg","imageAlt":"Prazna bordo fotelja sa dugom senkom u obliku ljudske figure."},
{"href":"/nasa-planeta/covecanstvo-zaustavilo-ledeno-doba","category":"NAŠA PLANETA","title":"Čovečanstvo je zaustavilo ledeno doba?","description":"Drevni biljni ostaci na kanadskom Arktiku otkrivaju kako je zagrevanje preokrenulo širenje leda započeto pre oko 2.000 godina.","imageSrc":"/news/ice-age-stoped.jpg","imageAlt":"Hipotetički prikaz Njujorka prekrivenog snegom i ledom."},
{"href":"/kultura/andrej-zvjagincev-minotaur-beograd-festival-autorskog-filma","category":"KULTURA","title":"Veliki povratak Andreja Zvjaginceva: „Minotaur“ stiže u Beograd","description":"Novi film Andreja Zvjaginceva, dobitnik Gran prija u Kanu, stiže na Festival autorskog filma u Beogradu. Pogledajte zvanični trejler i saznajte kada su projekcije.","imageSrc":"https://img.youtube.com/vi/hTHeFP0mcuk/hqdefault.jpg","imageAlt":"Naslovna slika zvaničnog trejlera filma Minotaur, MUBI / YouTube."},
{"href":"/srbija/sta-sada-ceka-srbiju-nova-vlada-predsednicki-izbori","category":"SRBIJA","title":"Šta sada čeka Srbiju? Nova vlada, predsednički izbori i prvih 100 dana promena","description":"Koji su naredni koraci posle izborne pobede Studentske liste? Predsednički izbori, izbor nove vlade i prve odluke koje će pokazati pravac promena u Srbiji.","imageSrc":"/news/vlada-rs.jpg","imageAlt":"Zgrada Vlade Republike Srbije u Nemanjinoj ulici u Beogradu."},
{"href":"/obavestajni-izvori/sajbernapad-evropska-komisija-vestacka-inteligencija","category":"OBAVEŠTAJNI IZVORI","title":"Sajbernapad na srce Evropske unije: Brisel potvrdio da su napadači koristili veštačku inteligenciju","description":"Evropska komisija potvrdila je 19. novembra sajbernapad otkriven 22. oktobra. Pojedine aplikacije bile su isključene, dok identitet napadača još nije saopšten.","imageSrc":"/news/brussels.jpg","imageAlt":"Zgrada Berlaymont, sedište Evropske komisije u Briselu, sa zastavama EU."},
{"href":"/geopolitika/tramp-si-putin-susret-tri-sile","category":"GEOPOLITIKA","title":"Tramp, Si i Putin: susret tri sile koji bi mogao da promeni međunarodne odnose","description":"Predsednici SAD, Kine i Rusije sastaju se 19. novembra u Šenženu. Nuklearno naoružanje, Ukrajina i rivalstvo velikih sila u središtu su međunarodne pažnje.","imageSrc":"/news/three-leaders.jpg","imageAlt":"Urednička AI ilustracija Donalda Trampa, Si Đinpinga i Vladimira Putina iznad mape sveta, sa dugim senkama preko kontinenata."},
{"href":"/kultura/kada-drzava-odlucuje-ko-je-dobar-roditelj-fjord","category":"KULTURA","title":"Zlatna palma stiže u Beograd: „Fjord“ otvara Festival autorskog filma","description":"Film „Fjord“ Kristijana Munđijua, dobitnik Zlatne palme u Kanu u maju 2026, otvoriće 32. Festival autorskog filma 20. novembra u 19 časova u MTS dvorani. Beogradska publika upoznaće priču o granicama roditeljstva i državne zaštite dece.","imageSrc":"https://img.youtube.com/vi/vu9Tq0WkuYc/hqdefault.jpg","imageAlt":"Naslovna slika zvaničnog trejlera filma Fjord, Madman Films / YouTube."},
{"href":"/geopolitika/donbas-za-nato-uslov-za-kraj-rata","category":"GEOPOLITIKA","title":"Donbas za NATO – uslov za kraj rata?","description":"Zelenski je izjavio da su američki pregovarači otvorili pitanje povlačenja ukrajinskih snaga iz Donbasa u zamenu za članstvo u NATO-u. Formalni predlog i dogovor nisu potvrđeni.","imageSrc":"/news/donbas-nato.jpg","imageAlt":"Grafička AI ilustracija Zelenskog i Putina uz mapu Donbasa."},
{"href":"/geopolitika/da-li-je-pocela-nova-era-srpske-diplomatije","category":"GEOPOLITIKA","title":"Da li je počela nova era srpske diplomatije?","description":"Diplomatski kontakti Studentske liste sa predstavnicima SAD, Rusije, Italije i Kanade otvaraju pitanje nove spoljne politike Srbije.","imageSrc":"/news/srbija-nova-diplomatija.jpg","imageAlt":"Simbolička AI ilustracija zastave Srbije okružene zastavama međunarodnih partnera."},
{"href":"/geopolitika/kina-vojni-manevri-tajvan-pacifik","category":"GEOPOLITIKA","title":"Kina rasporedila više od 100 brodova oko Tajvana i u Pacifiku: Veliki vojni manevri bez najave","description":"Prema tajvanskim bezbednosnim zvaničnicima, Kina je početkom novembra izvela opsežne nenajavljene pomorske manevre.","imageSrc":"/news/kineska-flota.jpg","imageAlt":"AI generisana ilustracija kineske pomorske formacije na otvorenom moru."},
{"href":"/geopolitika/da-li-je-na-pomolu-kraj-rata","category":"GEOPOLITIKA","title":"Da li je na pomolu kraj rata?","description":"Posle pregovora u Abu Dabiju, američki izaslanici doputovali su u Moskvu na razgovore sa Vladimirom Putinom. Diplomatski kontakti se intenziviraju, ali teritorijalna pitanja i bezbednosne garancije za Ukrajinu ostaju najveće prepreke mogućem mirovnom sporazumu.","imageSrc":"/news/kraj-rata-ukrajina.jpg","imageAlt":"Simbolička AI ilustracija pregovaračkog stola sa dokumentom i maslinovom grančicom, uz pogled na Kremlj."},
{"href": "/geopolitika/svet-pozdravlja-promene-u-srbiji-izborna-pobeda-nije-dovoljna", "category": "GEOPOLITIKA", "title": "Svet pozdravlja promene u Srbiji, ali upozorava: izborna pobeda nije dovoljna", "description": "Politički preokret u Srbiji izazvao je reakcije Vašingtona, Brisela, Moskve i Kijeva. Međunarodni partneri prate budući pravac Beograda, dok se očekuju konkretne institucionalne reforme.", "imageSrc": "/news/world-serbia.jpg", "imageAlt": "Minimalistička ilustracija Beograda u središtu pažnje velikih sila."},
{"href":"/srbija/pocinje-rad-nove-skupstine-sta-srbiju-ceka-posle-17-novembra","category":"SRBIJA","title":"Počinje rad nove Skupštine: šta Srbiju čeka posle 17. novembra?","description":"Konstitutivna sednica zakazana je za 17. novembar. Kako se potvrđuju mandati i formira nova Vlada?","imageSrc":"/news/skupstina-pocetak.jpg","imageAlt":"Unutrašnjost Narodne skupštine Srbije."},
{"href":"/geopolitika/zaporozje-bez-spoljasnjeg-napajanja-rezervni-generatori","category":"GEOPOLITIKA","title":"Nuklearna elektrana Zaporožje ostala bez spoljašnjeg napajanja: Uključeni rezervni generatori","description":"Elektrana je ostala bez spoljašnjeg napajanja i prešla na rezervne dizel-generatore. Nema prijavljenog povećanja radijacije, dok se prate bezbednosni sistemi.","imageSrc":"/news/Zaporozje.JPG","imageAlt":"Arhivska panorama nuklearne elektrane Zaporožje i susedne termoelektrane."},
{"href":"/geopolitika/moskva-kijev-abu-dabi-pregovori","category":"GEOPOLITIKA","title":"Moskva i Kijev šalju visoke zvaničnike u Abu Dabi: Novi pokušaj da se zaustavi rat","description":"Rusija, Ukrajina i Sjedinjene Američke Države pripremaju novi krug pregovora, najavljen za 10. i 11. novembar u Ujedinjenim Arapskim Emiratima. Najavljene teme obuhvataju posleratne bezbednosne aranžmane, smanjenje napetosti, humanitarna pitanja i naredne korake ka okončanju rata.","imageSrc":"/news/abu-dabi-pregovori.jpg","imageAlt":"Panorama Abu Dabija sa savremenim neboderima uz obalu u suton."},
{"href": "/srbija/konacni-rezultati-izbora-sta-sada-sledi", "category": "SRBIJA · INFORMATOR", "title": "Konačni rezultati izbora su proglašeni: Šta sada sledi i kada Srbija dobija novu vlast?", "description": "RIK je potvrdio 140 mandata Studentske liste. Objašnjavamo kada se konstituiše Skupština, kako se bira Vlada i ko do tada upravlja državom.", "imageSrc": "/news/serbian-flag.jpg", "imageAlt": "Akvarelna ilustracija zastave Srbije i Narodne skupštine."},
{"href":"/geopolitika/tramp-izgubio-kongres-rat-sa-iranom-ostaje","category":"GEOPOLITIKA","title":"Tramp izgubio Kongres, rat sa Iranom ostaje: Šta sada čeka svet?","description":"Demokrate su osvojile većinu u oba doma Kongresa. Tramp zadržava ovlašćenja za vođenje rata sa Iranom, a nova većina stupa na dužnost u januaru.","imageSrc":"/news/trump-lost-congres.JPG","imageAlt":"Donald Tramp u Ovalnom kabinetu Bele kuće."},
{"href":"/srbija/moze-li-sud-da-ponisti-pomilovanja-aleksandra-vucica","category":"SRBIJA · PRAVOSUĐE","title":"Može li sud da poništi pomilovanja Aleksandra Vučića?","description":"Anketna komisija traži sudsko preispitivanje pomilovanja 49 osoba. Ko može da ospori predsedničke odluke i šta je u nadležnosti Upravnog suda?","imageSrc":"/news/anketna-pomilovanja.jpg","imageAlt":"Minimalistička ilustracija vage pravde, suda i zapečaćenih dokumenata."},
{"href":"/srbija/associated-press-o-srbiji-posle-izbora","category":"SRBIJA · MEĐUNARODNA ŠTAMPA","title":"Associated Press o Srbiji posle izbora: Hapšenja, ostavke i promene u institucijama","description":"Američka agencija Associated Press opisuje istrage, ostavke i promene u medijima i institucijama Srbije nakon parlamentarnih izbora 25. oktobra.","imageSrc":"/news/ap-about-serbia.jpg","imageAlt":"Minimalistička urednička ilustracija Narodne skupštine Srbije."},
{"href":"/srbija/alta-banka-iznosenje-novca-zastita-gradjana","category":"SRBIJA · ISTRAŽIVANJE I ANALIZA","title":"ALTA banka: Ko je iznosio novac iz Srbije i ko će zaštititi građane?","description":"Tužilaštvo proverava transfere ALTA banke u inostranstvo. Šta se događa sa novcem građana, ruskih emigranata, zaposlenih i javnih preduzeća?","imageSrc":"/alta-national.jpg","imageAlt":"Simbolična ilustracija praznog bankarskog sefa."},
{"href":"/geopolitika/nemacka-bunt-nove-generacije-frankfurt","category":"GEOPOLITIKA","title":"Nemačka pred buntom nove generacije: Šta se dogodilo u Frankfurtu?","description":"Desetine hiljada mladih demonstrirale su širom Nemačke zahtevajući bolje obrazovanje, pristupačniji život i promene državnih prioriteta. Protesti su uglavnom protekli mirno, ali su u Frankfurtu izbili ozbiljni neredi, praćeni pljačkom prodavnica i sukobima sa policijom. Novi talas generacijskog nezadovoljstva otvorio je pitanje koliko evropske vlasti razumeju probleme mladih.","imageSrc":"/news/frankfurt-nova-generacija.jpg","imageAlt":"Crveno-crna urednička ilustracija podignutih pesnica ispred panorame Frankfurta, kao simbol protesta nove generacije u Nemačkoj."},
{"href": "/srbija/sest-dana-koji-su-promenili-srbiju", "category": "SRBIJA · ANALIZA", "title": "Šest dana koji su promenili Srbiju: Šta se dogodilo posle izborne noći?", "description": "Od izborne pobede Studentske liste 25. oktobra do danas, Srbija je prošla kroz niz političkih i društvenih promena kakve nisu viđene godinama. Ostavke u javnim servisima, postupanje tužilaštava, zahtevi za smene i uklanjanje simbola prethodnog političkog perioda obeležili su prvu nedelju posle izbora. Ipak, formalni prenos vlasti još nije završen, a najvažnije pitanje ostaje da li će politički preokret dovesti do trajne promene načina funkcionisanja države.", "imageSrc": "/news/sest-dana-srbija-analiza.jpg", "imageAlt": "Minimalistička urednička ilustracija dvojice policajaca koji odvode anonimnu osobu sa lisicama, kao simbol pitanja institucionalne odgovornosti."},
{"href": "/geopolitika/putin-ponudio-obnovu-odnosa-sa-evropom", "category": "GEOPOLITIKA", "title": "Putin ponudio obnovu odnosa sa Evropom: „Ne želimo rat“", "description": "Ruski predsednik Vladimir Putin izjavio je da je Moskva spremna za obnovu odnosa sa evropskim državama, nakon neuobičajenog telefonskog razgovora sa liderima Finske i Norveške. Istovremeno je upozorio da bi eventualni sukob Rusije i Evrope mogao imati posledice iz kojih niko ne bi izašao kao pobednik.", "imageSrc": "/news/putin-odnosi-evropa.jpg", "imageAlt": "Vladimir Putin govori na forumu Valdaj 27. oktobra 2022. godine."},
{"href": "/kultura/pompeja-posle-2000-godina-otkriva-tajnu-jednog-doma", "category": "KULTURA", "title": "Pompeja posle 2.000 godina otkriva tajnu jednog doma", "description": "Arheolozi su u drevnoj Pompeji rekonstruisali sadržaj drvenog ormara koji je gotovo dva milenijuma ostao zatrpan pod vulkanskim pepelom. Među pronađenim predmetima nalaze se nakit, parfemi, novac i dečje amajlije, tragovi života prekinutog erupcijom Vezuva 79. godine.", "imageSrc": "/news/pompeja-otkrice.jpg", "imageAlt": "Panorama Pompeje sa Vezuvom u pozadini."},
{"href": "/nasa-planeta/iza-plutona-otkriven-novi-svet", "category": "NAŠA PLANETA", "title": "Iza Plutona otkriven novi svet: možda je reč o još jednoj patuljastoj planeti", "description": "Astronomi su otkrili udaljeno nebesko telo čiji se prečnik procenjuje na 600 do 1.500 kilometara. Dodatna posmatranja pokazaće da li Sunčev sistem dobija još jednu zvanično priznatu patuljastu planetu.", "imageSrc": "/news/ed138-2026-10-29.webp", "imageAlt": "Umetnička ilustracija udaljenog ledenog sveta."},
{"href":"/srbija/izbori-se-ponavljaju-na-53-biracka-mesta-evo-sta-to-znaci","category":"SRBIJA · IZBORI","title":"Izbori se ponavljaju na 53 biračka mesta: Evo šta to znači","description":"Republička izborna komisija odlučila je da se u nedelju, 1. novembra, ponovi glasanje na 53 biračka mesta u 24 grada i opštine širom Srbije. Pravo glasa ima ukupno 24.438 birača. Iako dosadašnji rezultati pokazuju jasnu prednost Studentske liste, izborni postupak još nije završen. Zašto se glasanje ponavlja, gde će građani ponovo izaći na birališta i može li to uticati na konačan izborni rezultat?","imageSrc":"/news/izbori-ostatak.jpg","imageAlt":"Minimalistička konceptualna ilustracija izbornog procesa: tamni krug sa izdvojenim crvenim segmentom."},
{"href":"/geopolitika/netanjahu-pred-gubitkom-vlasti-izbori-bez-pobednika","category":"GEOPOLITIKA","title":"Netanjahu pred gubitkom vlasti: Izrael glasao protiv njegove koalicije, ali pobednika još nema","description":"Izlazne ankete sa parlamentarnih izbora u Izraelu ukazuju na ozbiljan pad podrške koaliciji Benjamina Netanjahua, ali nijedan od dva glavna politička bloka nema većinu potrebnu za formiranje vlade. Opozicija govori o istorijskom porazu premijera, dok bi konačnu odluku o budućoj vlasti mogli da donesu koalicioni pregovori i stranke koje ne pripadaju nijednom bloku.","imageSrc":"/news/elections-israel.jpg","imageAlt":"Minimalistička grafička ilustracija političkog rascepa u Izraelu, bez zastava."},
{"href":"/srbija/studenti-su-pobedili-sta-sad-i-kako-dalje","category":"SRBIJA · ANALIZA","title":"Studenti su pobedili. Šta sad i kako dalje?","description":"Pobeda Studentske liste otvorila je novo poglavlje u Srbiji, ali promena vlasti sama po sebi ne znači i promenu sistema. U osetljivom periodu između odlazeće i buduće vlasti, odgovornost za obnovu institucija ne može ostati samo na studentima. Ona pripada i ljudima u pravosuđu, obrazovanju, kulturi, zdravstvu, medijima i javnoj upravi.","imageSrc":"/news/kako-dalje.jpg","imageAlt":"Minimalistički akvarel: figura pravde, građani i institucije Srbije."},
{"href":"/srbija/izbori-su-zavrseni-problemi-nisu-sta-je-odihr-utvrdio-o-srbiji","category":"SRBIJA · ANALIZA","title":"Izbori su završeni, problemi nisu: Šta je ODIHR utvrdio o Srbiji","description":"Međunarodni posmatrači ocenili su da su vanredni parlamentarni izbori u Srbiji 25. oktobra protekli uz visoku izlaznost i uglavnom pozitivno ocenjen postupak glasanja, ali i ozbiljno narušenu ravnopravnost tokom kampanje. Preliminarni nalazi ODIHR-a ukazuju na zloupotrebu javnih resursa, pritiske na birače, pristrasno medijsko izveštavanje i nedostatke u zaštiti izbornog prava. Posle političkog preokreta, ovi nalazi otvaraju pitanje reformi koje predstoje državnim institucijama.","imageSrc":"/news/odihr-izbori-problemi-2026-10-27.jpg","imageAlt":"Urednička ilustracija glasačke kutije ispred Narodne skupštine Srbije."},
  {"href": "/srbija/srbija-primer-celoj-evropi-nenasilni-protesti-doveli-do-politickog-preokreta", "category": "SRBIJA", "title": "Srbija primer celoj Evropi: nenasilni protesti doveli do političkog preokreta", "description": "Posle gotovo dve godine studentskih i građanskih protesta, Srbija je na vanrednim parlamentarnim izborima doživela istorijsku političku promenu. Pobeda Studentske liste i priznanje izbornog poraza Aleksandra Vučića otvorili su novo poglavlje u zemlji, dok evropski mediji i zvaničnici pažljivo prate događaje koji bi mogli postati važan primer građanske mobilizacije.", "imageSrc": "/news/srbija-primer-evropi-2026-10-26-poster.jpg", "imageAlt": "Okupljeni građani sa zastavama tokom noćnog slavlja.", "videoSrc": "/news/srbija-primer-evropi-2026-10-26.mp4"},
{"href":"/geopolitika/aramko-evakuise-sediste-rat-se-priblizava-srcu-svetske-naftne-industrije","category":"GEOPOLITIKA","title":"Aramko evakuiše sedište: rat se približava srcu svetske naftne industrije","description":"Saudijski naftni gigant naredio je zaposlenima da napuste centralu u Dahranu, nakon niza napada na energetsku i civilnu infrastrukturu. Cena nafte premašila je 115 dolara po barelu, dok sukobi na Bliskom istoku sve ozbiljnije ugrožavaju stabilnost globalnog energetskog tržišta.","imageSrc":"/news/aramco-dhahran-2026-10-23.png","imageAlt":"Akvarelna urednička ilustracija saudijske naftne infrastrukture i cevovoda u pustinji."},
{"href": "/obavestajni-izvori/bec-proteruje-ruske-diplomate-moskva-najavljuje-odgovor", "category": "OBAVEŠTAJNI IZVORI", "title": "Beč proteruje ruske diplomate, Moskva najavljuje odgovor", "description": "Austrija je četvorici ruskih diplomata naložila da napuste zemlju. Među njima je i predstavnik pri OEBS-u koji se bavio vojnom bezbednošću i kontrolom naoružanja.", "imageSrc": "/news/bec-moskva-diplomate-2026-10-23.webp", "imageAlt": "Urednička ilustracija: dve prazne stolice, ravnopravno postavljene zastavice Austrije i Rusije i zatvorena fascikla na diplomatskom stolu."},
{"href": "/kultura/na-kraju-jedne-velicanstvene-karijere-dzudi-denc", "category": "KULTURA · POZORIŠTE", "title": "Na kraju jedne veličanstvene karijere", "description": "Džudi Denč godinama je učila tekst slušajući prijatelje. Sada kaže da više ne može na scenu. Šekspirove stihove i dalje nosi u pamćenju.", "imageSrc": "/news/dzudi-denc-paladium-2023.jpg", "imageAlt": "Džudi Denč na sceni londonskog Paladijuma, pod svetlom reflektora, 5. marta 2023."},
{"href": "/srbija/da-li-vucic-gubi-vlast-gardijan-o-snazi-studentskog-pokreta", "category": "SRBIJA · IZBORI", "title": "Da li Vučić gubi vlast? Gardijan o snazi studentskog pokreta", "description": "Četiri dana pred parlamentarne izbore, studentski pokret suočava vlast sa ozbiljnim političkim izazovom. Međutim, snaga protesta i izborna pobeda nisu isto: presudno je koliko će se podrške pretvoriti u glasove.", "imageSrc": "/news/gardijan-studentski-pokret-2026-10-21.png", "imageAlt": "Minimalistička ilustracija olovke i glasačkog listića sa senkom zgrade vlasti."},
{
  "href": "/srbija/sta-medjunarodni-posmatraci-vec-znaju-o-izborima-u-srbiji",
  "category": "SRBIJA · IZBORI",
  "title": "Šta međunarodni posmatrači već znaju o izborima u Srbiji?",
  "description": "Pet dana pred parlamentarne izbore, međunarodne institucije već upozoravaju na ozbiljne probleme u izbornom procesu. Savet Evrope ukazuje na neravnopravne uslove, političke pritiske i rizik da deo dijaspore ostane bez mogućnosti glasanja. Prva zajednička međunarodna ocena očekuje se 26. oktobra.",
  "imageSrc": "/news/medjunarodni-posmatraci-izbori-2026-10-20.jpg",
  "imageAlt": "Minimalistička digitalna mapa Evrope sa Srbijom označenom zlatnom bojom i tankim svetlosnim linijama."
},
{
  "href": "/kultura/posle-430-godina-otkrivena-tajna-sekspirovog-autorstva",
  "category": "KULTURA · KNJIŽEVNOST",
  "title": "Posle 430 godina otkrivena tajna Šekspirovog autorstva",
  "description": "Novo istraživanje britanskih univerziteta pokazuje da su Vilijam Šekspir i Kristofer Marlo zajedno napisali istorijsku dramu „Edvard III”. Nalazi donose nove dokaze o saradnji dvojice velikih dramatičara.",
  "imageSrc": "/news/shakespeare-shadow-2026-10-20.png",
  "imageAlt": "Minimalistička ilustracija Šekspira i njegove senke."
},
{
  href: "/srbija/ko-ce-pobediti-na-izborima",
  category: "SRBIJA · ANALIZA",
  title: "Ko će pobediti na izborima?",
  description: "Izbori u Srbiji mogli bi da proizvedu paradoks: vlast koja osvoji većinu mandata, ali ne uspe da okonča krizu poverenja u izborni proces.",
  imageSrc: "/news/ko-ce-pobediti-na-izborima-2026-10-19.png",
  imageAlt: "AI urednička ilustracija: providna glasačka kutija sa listićima ispred Narodne skupštine Srbije.",
},
  {
  href: "/geopolitika/francuska-se-suocava-sa-velikom-drustvenom-i-politickom-krizom",
  category: "GEOPOLITIKA · FRANCUSKA",
  title: "Francuska se suočava sa velikom društvenom i političkom krizom",
  description: "Više od pola miliona građana izašlo je na ulice širom Francuske zbog rasta troškova života i nezadovoljstva javnim službama. Masovne demonstracije prerasle su u nasilne sukobe u više gradova, dodatno produbljujući krizu vlasti predsednika Emanuela Makrona.",
  imageSrc: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Paris_riots%2C_17_October_2026_-_Crowd_facing_Place_de_la_R%C3%A9publique_in_tear_gas_-_JJxFile_0012.jpg/1280px-Paris_riots%2C_17_October_2026_-_Crowd_facing_Place_de_la_R%C3%A9publique_in_tear_gas_-_JJxFile_0012.jpg",
  imageAlt: "Masovni protesti na Trgu Republike u Parizu 17. oktobra 2026.",
},
  {
    href: "/kultura/klara-i-sunce-premijera-film-po-romanu-nobelovca-kazua-isigura",
    category: "KULTURA · FILM",
    title: "Premijera „Klare i Sunca“ po romanu nobelovca Kazua Išigura: Može li robot razumeti čoveka?",
    description: "Džena Ortega tumači humanoidnog robota u filmu Taike Vaititija, snimljenom prema romanu dobitnika Nobelove nagrade za književnost. Priča o ljubavi, usamljenosti i složenom odnosu čoveka i veštačke inteligencije.",
    imageSrc: "https://img.youtube.com/vi/wixzainceAE/maxresdefault.jpg",
    imageAlt: "Zvanična YouTube naslovna slika trejlera filma Klara i Sunce, Sony Pictures Entertainment.",
  },
  {
    href: "/obavestajni-izvori/reuters-starshield-bela-kuca-ogranicenje-ukrajina",
    category: "OBAVEŠTAJNI IZVORI · SAD–UKRAJINA",
    title: "Bela kuća ograničila satelitsku vezu Ukrajini: ko je izdao nalog i zašto?",
    description: "Reuters navodi da je nalog za ograničenje vojnog sistema Starshield stigao iz Bele kuće. Identitet nalogodavca nije poznat, a pristup je kasnije obnovljen.",
    imageSrc: "/news/starshield-approved.jpg",
    imageAlt: "AI ilustracija ukrajinskog vojnika sa satelitskim terminalom na položaju u sumrak.",
  },
  {
    href: "/nasa-planeta/najstariji-brodolom-kekova-turska-4700-godina",
    category: "NAŠA PLANETA · ARHEOLOGIJA",
    title: "Najstariji poznati brodolom na svetu pronađen kod Turske: teret ležao na dnu skoro pet milenijuma",
    description: "Kod ostrva Kekova na jugu Turske arheolozi su pronašli ostatke brodoloma starog između 4.400 i 4.700 godina.",
    imageSrc: "/news/kekova-approved-full.webp",
    imageAlt: "Urednička ilustracija brodoloma kod Kekove.",
  },
  {
    href: "/srbija/vilson-upozorio-na-beloruski-scenario-svet-ce-pratiti-izbore-u-srbiji",
    category: "SRBIJA · IZBORI",
    title: "Vilson upozorio na beloruski scenario: Svet će pratiti izbore u Srbiji",
    description: "Američki kongresmen razgovarao je sa predstavnicima CRTE o izbornim uslovima u Srbiji. Posmatrači upozoravaju na nasilje, pritiske i neravnopravnu kampanju.",
    imageSrc: "/news/wilson-crta-approved.webp",
    imageAlt: "Urednički kolaž: Džo Vilson levo i Narodna skupština Srbije desno.",
  },

  {
    href: "/srbija/posle-svedocenja-o-cacilendu-i-15-martu-sve-glasniji-zahtevi-za-istragom",
    category: "SRBIJA · ISTRAŽIVANJE",
    title: "Posle svedočenja o Ćacilendu i događajima 15. marta 2025. godine, sve glasniji zahtevi za istragom",
    description: "Sve više glasova zahteva od tužilaštva da ispita navode o organizovanju plaćenih grupa, mogućoj zloupotrebi državnih resursa i ulozi policije tokom protesta u Beogradu.",
    imageSrc: "/news/cacilend-15-mart-2025-nenad-maricic.avif",
    imageAlt: "Arhivski snimak protesta 15. marta 2025.",
  },
  {
    href: "/obavestajni-izvori/spijunska-afera-nemacka-evropske-sluzbe-strahuju-za-tajne",
    category: "OBAVEŠTAJNI IZVORI · NEMAČKA",
    title: "Špijunska afera u Nemačkoj: evropske službe strahuju za svoje tajne",
    description: "Posle hapšenja bivšeg šefa BND-a Augusta Haninga evropske obaveštajne službe procenjuju da li su ugroženi poverljivi podaci razmenjivani sa Berlinom.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Zentrale_des_Bundesnachrichtendienst%2C_Berlin.jpg",
    imageAlt: "Sedište nemačke obaveštajne službe BND u Berlinu.",
  },
  {
 href:"/geopolitika/napad-na-aerodrom-u-rijadu-12-poginulih-vise-od-300-povredjenih",
 category:"GEOPOLITIKA · BLISKI ISTOK",
 title:"Napad na aerodrom u Rijadu: 12 poginulih, više od 300 povređenih",
 description:"Saudijska Arabija optužila je jemenske Hute, koje podržava Iran, za raketni napad na međunarodni aerodrom u Rijadu. Američki predsednik Donald Tramp izjavio je da Vašington razmatra uključivanje u vojne operacije protiv Huta.",
 imageSrc:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Saudi_Arabia_%28152%29_%288886427334%29.jpg",
 imageAlt:"Avion na aerodromu u Rijadu, arhivska fotografija iz 2013.",
},
  { href:"/srbija/izbori-25-oktobra-odihr-biracki-spisak-kontrola-kampanje", category:"SRBIJA · IZBORI", title:"Izbori 25. oktobra: ODIHR upozorava na probleme sa biračkim spiskom i kontrolom kampanje", description:"Međunarodni posmatrači ukazuju na otvorena pitanja o biračkom spisku i nadzoru kampanje.", imageSrc:"/news/odihr-approved-full.webp", imageAlt:"Ilustracija izbornog procesa u Srbiji: glasačka kutija, birački spisak i zastava Srbije." },

  {
    href: "/nasa-planeta/dzonatan-kornjaca-194-godine-tajna-dugovecnosti",
    category: "NAŠA PLANETA · NAUKA",
    title: "Živi već 194 godine, a njegove ćelije kriju moguću tajnu dugovečnosti",
    description: "Džinovska kornjača Džonatan ima 194 godine. Njegov DNK i epigenom otkrivaju moguće mehanizme izuzetne dugovečnosti.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Jonathan_Tortoise_2022.jpg",
    imageAlt: "Džonatan, najstarija poznata živa kopnena životinja na ostrvu Sveta Jelena.",
  },
  {
    href: "/srbija/francuska-protesti-arte-srpski-studenti",
    category: "SVET · FRANCUSKA",
    title: "Francuska na nogama, a na ARTE-u se govori o srpskim studentima",
    description: "Dok Francusku potresaju protesti mladih, Noé Girardot-Champsaur u javnoj objavi povodom gostovanja na ARTE-u ukazuje na iskustvo srpskih studenata i njihov politički odgovor vlastima.",
    imageSrc: "/news/france-serbian-protests.jpg",
    imageAlt: "Grafički vizual Novi Talas: Francuska na nogama."
  },
  { href: "/srbija/vucic-i-zapad-optuzbe-za-autokratiju-stigle-su-u-centre-moci", category: "SRBIJA · ANALIZA", title: "Vučić i Zapad: optužbe za autokratiju stigle su u centre moći", description: "Optužbe za autoritarizam stigle su od vodećih zapadnih medija do evropskih institucija i američkog Kongresa.", imageSrc: "/news/vucic-zapad-centri-moci.webp", imageAlt: "Evropska institucionalna sala sa zastavama EU." },
  {
    href: "/geopolitika/srbija-act-stigao-i-u-senat-wilson-podrzao-inicijativu-i-ponovo-otvorio-pitanje-izbora-u-srbiji",
    category: "GEOPOLITIKA · SAD–SRBIJA",
    title: "SRBIJA Act stigao i u Senat: Wilson podržao inicijativu i ponovo otvorio pitanje izbora u Srbiji",
    description: "U Senatu SAD uveden je S. 5611, uz dvostranačku podršku Grassleyja i Blumenthala. Joe Wilson je inicijativu javno povezao sa SRBIJA Act-om i ponovo otvorio pitanje izbora u Srbiji.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a6/US_Senate_Session_Chamber.jpg",
    imageAlt: "Sala Senata Sjedinjenih Američkih Država tokom zasedanja.",
  },
  {
    href: "/srbija/vazno-za-gradjane-srbije-u-inostranstvu-rok-za-prijavu-za-glasanje-istice-3-oktobra-u-ponoc",
    category: "SRBIJA · IZBORI",
    title: "Važno za građane Srbije u inostranstvu: Rok za prijavu za glasanje ističe 3. oktobra u ponoć",
    description: "Studenti u blokadi traže hitnu reakciju MSP-a i RIK-a zbog prijavljenih problema sa zahtevima birača iz više država. Evo šta građani u inostranstvu treba da znaju pre isteka roka.",
    imageSrc: "/news/glasanje-dijaspora-3-oktobar-hd.jpg",
    imageAlt: "Editorial ilustracija glasanja građana Srbije u inostranstvu.",
  },

  {
    href: "/nasa-planeta/tarantino-je-napisao-novi-film-fincer-ga-je-rezirao",
    category: "VIDEO · KULTURA",
    title: "Tarantino je napisao novi film. Finčer ga je režirao",
    description: "Brad Pitt se vraća kao Cliff Booth. Tarantino potpisuje scenario, David Fincher režiju, a prvi puni trejler otkriva Holivud 1977. godine.",
    imageSrc: "https://img.youtube.com/vi/RjEZaUBbUvU/maxresdefault.jpg",
    imageAlt: "Brad Pitt kao Cliff Booth u zvaničnom Netflix trejleru.",
  },

  {
    href: "/geopolitika/pred-razgovore-trampa-i-sija-amerika-ostaje-zavisna-od-kineskih-kriticnih-minerala",
    category: "GEOPOLITIKA · SAD–KINA",
    title: "Pred razgovore Trampa i Sija: Amerika ostaje zavisna od kineskih kritičnih minerala",
    description:
      "Kina kontroliše ključne delove lanca retkih zemalja potrebnih američkoj industriji, tehnologiji i odbrani. Ta zavisnost ulazi u središte razgovora u Vašingtonu.",
    imageSrc: "https://upload.wikimedia.org/wikipedia/commons/0/08/President_Donald_Trump_participates_in_a_bilateral_meeting_with_Chinese_President_Xi_Jinping_at_the_Gimhae_International_Airport_terminal_%2854889568887%29.jpg",
    imageAlt: "Donald Tramp i Si Đinping sa američkom i kineskom delegacijom tokom bilateralnog sastanka u Busanu 2025.",
  },
  {
    href: "/geopolitika/afd-menja-politicku-mapu-nemacke-ruski-gas-se-vraca-u-igru",
    category: "GEOPOLITIKA · NEMAČKA",
    title: "AfD menja političku mapu Nemačke, a ruski gas se vraća u igru",
    description:
      "AfD je sa 38,2 odsto pobedio u Meklenburgu-Zapadnoj Pomeraniji. U isto vreme, ruski gas i Nord Stream vraćaju se u nemačku političku raspravu.",
    imageSrc: "/news/afd-weidel.jpg",
    imageAlt: "Alis Vajdel uz nemačku zastavu i obeležja AfD-a.",
  },
  {
    href: "/nasa-planeta/tacka-bez-povratka-ai",
    category: "NAŠA PLANETA · AI",
    title: "Tačka bez povratka",
    description:
      "Kralj Čarls upozorava na egzistencijalne rizike, dok sumnje i upozorenja sve češće dolaze iz samih kompanija koje razvijaju najnaprednije AI modele.",
    imageSrc: "/news/king-charles-ai-point-of-no-return.webp",
    imageAlt:
      "Digitalna editorial ilustracija kralja Čarlsa uz globalnu mrežu kao simbol rizika i kontrole veštačke inteligencije.",
  },
  {
    href: "/geopolitika/amerika-nije-dobila-grenland-dobija-ono-zbog-cega-ga-je-zelela",
    category: "GEOPOLITIKA · ARKTIK",
    title: "Amerika nije dobila Grenland. Dobija ono zbog čega ga je želela",
    description:
      "SAD, Danska i Grenland pripremaju sporazum o jačanju bezbednosti na Arktiku. Suverenitet ostaje nepromenjen, dok strateška važnost ostrva ubrzano raste.",
    imageSrc: "/news/greenland-us-arctic.jpg",
    imageAlt:
      "Editorial ilustracija Grenlanda sa diskretnim radarskim lukovima koji sugerišu američko strateško prisustvo na Arktiku.",
  },
  {
    href: "/nasa-planeta/misu-ugradjen-deo-ljudskog-mozga-naucnici-otvorili-novu-eru-istrazivanja",
    category: "NAŠA PLANETA · NAUKA",
    title: "Mišu ugrađen deo ljudskog mozga: naučnici otvorili novu eru istraživanja",
    description:
      "Stanfordovi istraživači ugradili su ljudske moždane organoide u genetski izmenjene miševe, stvarajući novi model za proučavanje neuroloških bolesti i testiranje budućih terapija.",
    imageSrc: "/news/mouse-human-brain-organoid.png",
    imageAlt:
      "Ilustracija preseka glave miša sa fluorescentno označenim moždanim strukturama i zeleno istaknutim ljudskim moždanim organoidom.",
  },
  {
    href: "/geopolitika/da-li-se-menja-mapa-ujedinjenog-kraljevstva",
    category: "GEOPOLITIKA · EVROPA",
    title:
      "Da li se menja mapa Ujedinjenog Kraljevstva? Tri nacionalna pokreta zajedno otvorila pitanje samoopredeljenja",
    description:
      "Lideri SNP-a, Plaid Cymru i Sinn Féina potpisali su u Kardifu zajednički memorandum o samoopredeljenju. Dokument ne znači izlazak iz UK, ali ustavno pitanje ponovo stavlja u centar britanske politike.",
    imageSrc: "/news/uk-self-determination-flags.jpg",
    imageAlt:
      "Zastave Škotske i Velsa uz Ulster Banner, simbol koji se često koristi za predstavljanje Severne Irske, na jarbolima pod otvorenim nebom.",
  },
  {
    href: "/geopolitika/amerika-prvi-put-javno-potvrdila-imamo-oruzje-u-orbiti",
    category: "GEOPOLITIKA · SVEMIR",
    title: "Amerika prvi put javno potvrdila: imamo oružje u orbiti",
    description:
      "SAD su prvi put otvoreno potvrdile da već imaju oružane sisteme raspoređene u Zemljinoj orbiti. Pentagon ne otkriva šta tačno mogu da urade, dok Kina upozorava na novu trku u naoružanju u svemiru.",
    imageSrc:
      "https://media.defense.gov/2026/Sep/15/2003997876/2000/2000/0/260914-F-JJ904-1095.JPG",
    imageAlt:
      "Američki sekretar Ratnog vazduhoplovstva Troy Meink govori na konferenciji Air, Space & Cyber 14. septembra 2026.",
  },
  {
    href: "/geopolitika/ko-dolazi-na-vlast-u-svedskoj-levica-vodi-za-samo-tri-mandata",
    category: "GEOPOLITIKA · EVROPA",
    title: "Ko dolazi na vlast u Švedskoj? Levica vodi za samo tri mandata",
    description:
      "Opozicioni blok Magdalene Andersson ima 176 prema 173 mandata u novom parlamentu. Ali razlika je toliko mala da Švedska još nema pobednika, a formiranje nove vlade moglo bi da bude teže od samih izbora.",
    imageSrc:
      "https://upload.wikimedia.org/wikipedia/commons/6/69/Magdalena_Andersson_Gothenburg_2026-08-24_02.jpg",
    imageAlt:
      "Magdalena Andersson tokom posete učenicima u Geteborgu, 24. avgusta 2026.",
  },
  {
    href: "/nasa-planeta/ko-krade-renoara-ako-ne-moze-da-ga-proda",
    category: "KULTURA",
    title: "Ko krade Renoara ako ne može da ga proda?",
    description:
      "Dvojica lopova odnela su četiri Renoarove slike iz muzeja na Azurnoj obali. Dve su pronađene, dve su nestale. Ali prava misterija je čemu služi krađa dela koje je gotovo nemoguće prodati.",
    imageSrc:
      "https://upload.wikimedia.org/wikipedia/commons/e/ec/Renoir_-_Portrait_de_Madame_Colonna_Romano%2C_non_dat%C3%A9.jpg",
    imageAlt:
      "Pjer-Ogist Renoar, Portret gospođe Kolona Romano, jedna od dve slike koje se i dalje traže.",
  },
  {
    href: "/nasa-planeta/svet-ce-gotovo-izvesno-preci-granicu-od-1-5-stepeni",
    category: "Naša planeta",
    title: "Svet će gotovo izvesno preći granicu od 1,5 stepeni",
    description:
      "UNEP ocenjuje da se prekoračenje ključne granice globalnog zagrevanja više ne može realno izbeći. Pariski cilj ne nestaje, ali se menja pitanje koliko ćemo tu granicu prekoračiti i koliko dugo ćemo iznad nje ostati.",
    imageSrc: "/news/global-warming-1-5-degree-threshold.jpg",
    imageAlt:
      "Grafička ilustracija Zemlje koja prelazi simboličnu granicu globalnog zagrevanja",
  },
  {
    href: "/obavestajni-izvori/direktor-cia-u-moskvi",
    category: "OBAVEŠTAJNI IZVORI",
    title: "Direktor CIA u Moskvi",
    description:
      "Džon Retklif boravio je u nenajavljenoj poseti Moskvi i razgovarao sa predstavnicima ruskih obaveštajnih službi. Vladimir Putin nije učestvovao u sastancima, ali je, prema Kremlju, obavešten o njihovim rezultatima. Sadržaj razgovora nije objavljen, ali sama činjenica da je šef CIA stigao u rusku prestonicu predstavlja redak direktan kontakt dve sile u trenutku duboke konfrontacije zbog rata u Ukrajini.",
    imageSrc: "/news/john-ratcliffe-cia.jpg",
    imageAlt:
      "Direktor CIA Džon Retklif tokom sastanka u Situacionoj sobi Bele kuće.",
  },
  {
    href: "/geopolitika/srbija-act-vasington-beograd",
    category: "Svet · Analiza",
    title: "SRBIJA Act: Da li Vašington menja pravila odnosa sa Beogradom?",
    description:
      "H.R. 10183, poznat kao SRBIJA Act, povezuje američki odnos prema Srbiji sa demokratijom, vladavinom prava, korupcijom i odnosima Beograda sa Rusijom, Kinom i Iranom.",
    imageSrc: "/news/srbija-act-us-house-chamber.jpg",
    imageAlt: "Sala Predstavničkog doma Kongresa SAD.",
  },
  {
    href: "/obavestajni-izvori/retklifova-misija-u-moskvi-dobija-nove-obrise",
    category: "Obaveštajni izvori",
    title: "Retklifova misija u Moskvi dobija nove obrise",
    description:
      "Dan nakon što je potvrđena nenajavljena poseta direktora CIA Džona Retklifa Moskvi, pojavili su se prvi konkretniji podaci o njegovim razgovorima. Šef ruske Spoljne obaveštajne službe Sergej Nariškin potvrdio je da se lično sastao sa Retklifom, dok američki mediji navode da je jedna od tema bilo upozorenje Moskvi da ne pokušava eskalaciju prema članicama NATO-a. Donald Tramp takvu interpretaciju, međutim, javno odbacuje.",
    imageSrc: "/news/ratcliffe-moscow-red-line.jpg",
    imageAlt:
      "Grafička ilustracija tajne američke misije u Moskvi: zvaničnik prelazi crvenu liniju na aerodromskoj pisti dok se u pozadini nalazi vojni transportni avion.",
  },
  {
    href: "/geopolitika/da-li-rusija-sprema-jos-300000-vojnika-za-rat-u-ukrajini",
    category: "Geopolitika",
    title: "Da li Rusija sprema još 300.000 vojnika za rat u Ukrajini?",
    description:
      "Rat u Ukrajini mogao bi da uđe u još jednu godinu velikih vojnih operacija. Kijev tvrdi da Rusija posle septembarskih izbora za Državnu dumu namerava da mobiliše dodatnih 300.000 ljudi, dok Moskva takav plan nije potvrdila. Ako je procena tačna, brojka govori mnogo više od veličine nove mobilizacije — govori o vremenu za koje se rat planira.",
    imageSrc: "/news/kremlin-moscow.jpg",
    imageAlt: "Grafička ilustracija Moskovskog kremlja noću.",
  },
  {
    href: "/srbija/pravi-test-bice-izbori-sta-promene-na-vrhu-znace-za-n1-novu-danas-i-radar",
    category: "Srbija",
    title:
      "Pravi test biće izbori: šta promene na vrhu znače za N1, Novu, Danas i Radar?",
    description:
      "Promene u kompanijama koje stoje iza N1, Nove, Danasa i Radara otvaraju novo poglavlje posle prodaje ovih medija portugalskom Alpac Capitalu. U zemlji u kojoj su ove redakcije godinama među najvažnijim kritičkim glasovima, pitanje više nije samo ko je njihov vlasnik, već koliko će biti slobodne onda kada njihovo izveštavanje bude najvažnije.",
    imageSrc: "/news/media-independence-election.jpg",
    imageAlt:
      "Prazna urednička stolica pred ekranima sa izbornim grafikama, dok se preko redakcije nadvija anonimna senka.",
  },
] as const;

export const HOME_ARTICLES = HOME_ARTICLE_CANDIDATES.slice(0, 8);

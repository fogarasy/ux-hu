# Article 15: UX a power appokban

## Metadata
- id: ux-a-power-appokban
- slug: ux-a-power-appokban
- title: UX a power appokban
- subtitle: Hogyan tervezünk komplex szoftvereket haladó felhasználóknak
- category: tervezesi-elvek
- tags: ['interakció design', 'eszközök', 'kutatás']
- author: UX.HU szerkesztőség
- readingTime: 7
- seo.title: UX a power appokban – Komplex szoftverek tervezése haladó felhasználóknak | ux.hu
- seo.description: A power appok UX-e más szabályok szerint működik. Figma, Bloomberg Terminal, VS Code – hogyan kezelik a komplexitást a legjobb szoftverek?
- seo.keywords: ['power app ux', 'komplex szoftver design', 'haladó felhasználó ux', 'power user design', 'enterprise alkalmazás tervezés']

## Intro
A Bloomberg Terminal 30 000 parancsot ismer. A Blender teljes 3D pipeline-t kínál – modellezés, animáció, renderelés, videóvágás. A VS Code-hoz 30 000 kiegészítő érhető el. Ezek nem egyszerűsödnek – és jól is van ez így. A kérdés az, hogyan tervezzük őket úgy, hogy a komplexitás erő legyen, ne teher.

## Content

## Mi tesz egy szoftvert power apppá?

Az, hogy a felhasználó napi 6-10 órát tölt benne, szakmai tétje van az eredménynek, és a szoftver képességei közvetlenül határozzák meg a munka minőségét.

A Figma, az Ableton Live, az Excel, a Photoshop, a VS Code – mind power appok. A felhasználóik nem alkalmi látogatók. Profik, akik a billentyűparancsokat álmukból felébresztve is tudják, és akiknek minden kattintás, amit megspórolnak, számít.

A power app tervezés más szabályok szerint működik, mint a fogyasztói appok világa. Jakob Nielsen a Nielsen Norman Group-nál épp erre hívta fel a figyelmet: a webes usability a kezdőkre fókuszált, mert „a felhasználók idejük nagy részét más oldalakon töltik." De a power appnál pont fordítva van – a felhasználó itt él.

## A tanulhatóság és a hatékonyság feszültsége

A fogyasztói appoknál a tanulhatóság mindent visz. Ha egy új felhasználó nem érti 30 másodperc alatt, továbbáll. A power appoknál más a számítás: a felhasználó hajlandó heteket, akár hónapokat tanulni, ha cserébe gyorsabb, pontosabb és hatékonyabb lesz.

A legjobb power appok rétegzett felületet kínálnak:

**Az alap mindig elérhető.** A Figma megnyitásakor rajzolhatsz, mozgathatsz, méretezhetsz – a nulladik percben.

**A mélység ott van, aki keresi.** A command palette (Cmd+K) mindenütt megjelent: Figma, VS Code, Linear, Notion, Slack. Egy keresőmező, ami parancsokat, fájlokat és funkciókat keres egyszerre. A kezdő nem is tudja, hogy ott van. A haladó nem él meg nélküle.

**A billentyűparancs a haladók sávja.** Az UI gombot mutat, a tooltip mellé kiírja a shortcutot. Aki akarja, átvált – anélkül, hogy a felület változna. Két felhasználói szint, egy interfész.

## Figma: a böngészőből jött profi eszköz

Dylan Field, a Figma alapítója úgy tervezte a Figmát, hogy böngészőben fusson – de natív alkalmazásokéval vetekedő teljesítménnyel. A valós idejű együttműködéshez saját operational transformation algoritmust fejlesztettek, ami biztosítja, hogy több szerkesztő egyszerre, konfliktus nélkül dolgozhasson.

A Figma power user funkciói – komponens-variánsok, auto-layout, team library-k, Dev Mode – fokozatosan válnak elérhetővé, ahogy a felhasználó mélyül. Az onboarding interaktív tutorialokból és közösségi template-ekből áll, nem kötelező tanfolyamokból.

## Superhuman: játéktervezés az e-mailben

Rahul Vohra, a Superhuman alapítója játéktervezési elveket alkalmazott egy e-mail kliensre. A cél: **flow state**. Az az állapot, amikor a felhasználó teljesen elmerül a tevékenységben.

Hét játéktervezési elvet ültetett át: világos célok (Inbox Zero), azonnali visszajelzés, kihívás-kompetencia egyensúly. Az egész felület billentyűzetről működik – a Superhuman saját „pipelined keystroke processing" rendszere biztosítja, hogy egyetlen billentyűleütés se vesszen el, még gyors gépelés közben sem.

Az onboarding személyes: 1:1 videóhívás, ahol egy Superhuman munkatárs végigvezeti az új felhasználót. Egy havi 30 dolláros e-mail klienshez. Vohra szerint ez az a befektetés, ami biztosítja, hogy a felhasználó valóban kihasználja a szoftvert – és ne hagyja el két hét után.

## Bloomberg Terminal: amikor a sűrűség érték

A Bloomberg Terminal az ellenpélda mindenre, amit a fogyasztói UX tanít. Saját billentyűzet színkódolt gombokkal. Több monitor egyszerre. Vizuálisan zsúfolt, információban gazdag felületek. Évi 24 000 dolláros előfizetés.

És mégis: a pénzügyi szakemberek ragaszkodnak hozzá. Mert a kereskedőnek a sebesség számít, nem a szépség. Minden adat, ami megjelenik, potenciálisan pénzt ér. Egy feleslegesen egyszerűsített felület információt rejt el – és ez a pénzügyi világban elfogadhatatlan.

A Bloomberg egy másik fontos UX-leckét is tanít: **soha ne törd meg a haladó munkafolyamatot.** A rendszer évtizedek óta backward-kompatibilis. Aki 2005-ben megtanulta, ma is ugyanúgy használja. A megszokás itt nem lustaság – hanem befektetett idő, amit a szoftver tiszteletben tart.

## Linear: a vélemények ereje

Karri Saarinen – aki korábban az Airbnb Design Language System-ért felelt – a Linearrel más utat választott. A Linear véleményes (opinionated): nem engedi, hogy a felhasználó mindent testre szabjon. Cserébe gyors (100 ms alatti válaszidő), billentyűzet-központú, és vizuálisan konzisztens.

A Jira-val szemben – ami végtelen testreszabhatóságot kínál, de ezért cserébe komplexitást is – a Linear azt mondja: mi már eldöntöttük, hogyan működik a legjobban. Használd így.

Ez polarizáló megközelítés. De a First Round Review esettanulmánya szerint pontosan ez hozta a product-market fitet: a fejlesztőcsapatok, akik belefáradtak a Jira konfigurálásába, a Linearnál arra használhatták az idejüket, amire kellett – a munkára.

## A tools for thought mozgalom

Andy Matuschak (korábbi Apple, Khan Academy) és Michael Nielsen kutatása a „gondolkodás eszközeiről" új irányt adott a power app tervezésnek. Az ő tézisük: a szoftver gondolkodási környezet, nem végrehajtó eszköz. Az Obsidian, a Roam Research és részben a Notion ebből az elvből építkezik.

A gyakorlati UX tanulság: a power app feladata nem parancsokat végrehajtani, hanem a felhasználó gondolkodási folyamatát támogatni. Bret Victor – „Inventing on Principle" című előadásában – ezt úgy fogalmazta meg: az alkotónak közvetlen, azonnali kapcsolatot kell éreznie azzal, amit létrehoz. Minden közbeékelődő réteg (mentés, fordítás, renderelés, várakozás) ezt a kapcsolatot gyengíti.

## AI a power appokban (2025-2026)

Az AI a power appokban a rutinmunkát veszi át. A GitHub Copilot a VS Code-ban kódkiegészítést ad. A Figma AI komponenseket generál promptból. Az Ableton és a Logic Pro AI-alapú hangmintákat és mixelési javaslatokat kínál.

A jó megvalósítás jellemzője: az AI javaslat, nem döntés. A felhasználó elfogadja, módosítja vagy elveti – de a kontroll az övé marad. A rossz megvalósítás az, amikor az AI megtöri a haladó munkafolyamatot: átrendezi a felületet, megváltoztatja az alapértelmezéseket, vagy elrejti a manuális vezérlést.

## A power app tervezés alapszabályai

**Tiszteld a haladó felhasználót.** Ne egyszerűsíts a rovására. A sűrűség rendben van, a zűrzavar nem.

**Rétegezz.** Alap funkciók azonnal elérhetők. Haladó funkciók felfedezhetők, de nem tolakodók.

**Billentyűzet-first.** Minden fő művelet legyen elérhető billentyűzetről. A command palette 2025-ben standard.

**Ne törd meg a munkafolyamatot.** Redesign esetén gondolj arra, aki 5 éve használja. A megszokás érték.

**Az AI segít, nem dönt.** Javaslatot ad, nem átveszi az irányítást.

## Összefoglalás

A power app tervezés a fogyasztói UX szabályainak kiterjesztése egy másik közönségre. Akik nap mint nap, egész nap egy szoftverben élnek, mást várnak el: sebességet, mélységet, testreszabhatóságot és tiszteletet a befektetett idejük iránt. A legjobb power appok – Figma, Linear, Bloomberg, VS Code – ezt értik.

## Sidebar
- type: definition
  title: Command palette
  content: Keresőmező-szerű felület, ami egyszerre keres parancsokat, fájlokat és funkciókat. A Sublime Text popularizálta, ma a legtöbb power appban megtalálható (Cmd+K vagy Ctrl+Shift+P). A kezdőnek felfedező eszköz, a haladónak a leggyorsabb út bármihez.

- type: tip
  title: Tudtad?
  content: A Superhuman e-mail kliens minden új felhasználónak 1:1 videóhívást kínál az onboardinghoz – egy havi 30 dolláros szoftvernél. Rahul Vohra, az alapító szerint ez az a befektetés, ami biztosítja, hogy a felhasználó valóban megtanulja a billentyűparancsokat és flow state-be kerüljön.

## Related
- mi-az-a-ui
- mire-epit-a-ux
- ai-a-ux-designban

## Sources
- Bret Victor: Inventing on Principle (2012) – worrydream.com
- Jef Raskin: The Humane Interface (2000) – Addison-Wesley
- Rahul Vohra: Game Design, Not Gamification – blog.superhuman.com
- First Round Review: Linear's Path to Product-Market Fit – review.firstround.com
- Andy Matuschak & Michael Nielsen: Tools for Thought – numinous.productions
- Jakob Nielsen: Novice vs. Expert Users – nngroup.com
- Dylan Field: Figma interview – medium.com/blueprint

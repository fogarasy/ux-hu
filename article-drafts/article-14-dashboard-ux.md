# Article 14: Dashboard és riporting UX

## Metadata
- id: dashboard-es-riporting-ux
- slug: dashboard-es-riporting-ux
- title: Dashboard és riporting UX
- subtitle: Hogyan tervezzünk dashboardot, ami tényleg segít dönteni
- category: tervezesi-elvek
- tags: ['vizuális design', 'interakció design', 'eszközök']
- author: UX.HU szerkesztőség
- readingTime: 7
- seo.title: Dashboard és riporting UX – Hogyan tervezzünk adatvizualizációt | ux.hu
- seo.description: Dashboard tervezés alapelvei, gyakori hibák és jó gyakorlatok. Stephen Few, Edward Tufte és Cole Nussbaumer Knaflic tanulságai – magyarul.
- seo.keywords: ['dashboard design', 'dashboard ux', 'adatvizualizáció', 'riporting design', 'dashboard tervezés']

## Intro
A legtöbb vállalati dashboard úgy néz ki, mintha valaki az összes elérhető grafikont rádobta volna egy képernyőre. Sok adat, kevés információ. A jó dashboard tervezés arról szól, hogy a felhasználó 5 másodperc alatt megértse, mi történik.

## Content

## Az 5 másodperces szabály

Stephen Few – a dashboard design egyik legbefolyásosabb szerzője – így definiálta a dashboardot: „A legfontosabb információk vizuális megjelenítése, egyetlen képernyőn, áttekinthető formában." A kulcsszó: áttekinthető. Ha a felhasználónak görgetnie kell vagy perceket kell töltenie a dekódolással, az nem dashboard – az egy riport, ami dashboardnak öltözött.

Az iparági konszenzus az 5 másodperces szabály: a felhasználónak ennyi idő alatt meg kell értenie a fő üzenetet. Ha nem érti, a dashboard nem a feladatát végzi.

## Tufte és a felesleges tinta

Edward Tufte, a Yale emeritus professzora 1983-ban publikálta a „The Visual Display of Quantitative Information" c. könyvét, ami azóta is az adatvizualizáció bibliája. Az ő központi fogalma a **data-ink ratio**: a hasznos adatot megjelenítő „tinta" aránya az összes felhasznált „tintához" képest.

A gyakorlatban: minden pixel, ami nem adatot közöl, elvonja a figyelmet. A 3D-s oszlopdiagram, a dekoratív háttér, a felesleges rácsok – Tufte szavaival: **chartjunk**. Zavar.

A lie factor (hazugságfaktor) Tufte másik fontos fogalma: a grafikon vizuális arányainak meg kell felelniük az adatok tényleges arányainak. Egy 10%-os növekedést mutató oszlop ne nézzen ki 50%-osnak.

## A narratíva ereje

Cole Nussbaumer Knaflic a Google People Analytics csapatából érkezett, és a „Storytelling with Data" c. könyvével új megközelítést hozott. A lényeg: az adatvizualizáció egy történet elmesélése.

Az ő hat lépése:

**Értsd meg a kontextust.** Kinek szól? Mit kell megértenie? Mi a döntés, amit alátámaszt?

**Válaszd ki a megfelelő vizualizációt.** Oszlopdiagram összehasonlításhoz. Vonaldiagram trendekhez. Kördiagram szinte soha – nehéz belőle pontos arányokat leolvasni.

**Távolítsd el a zajt.** Minden felesleges elemet töröld: extra rácsok, túl sok szín, dekoratív elemek.

**Irányítsd a figyelmet.** Használd a pre-attentív attribútumokat: szín, méret, pozíció. A szem automatikusan oda néz, ami kilóg.

**Gondolkodj designerként.** A tipográfia, az elrendezés, a whitespace mind segít az olvasásban.

**Mesélj.** Az adatnak szüksége van narratívára. „Az elmúlt hónapban 23%-kal csökkent a konverzió" jobb, mint egy nyíl lefelé egy szám mellett.

## A dashboard gyakori hibái

Stephen Few 13 tipikus hibát azonosított. A leggyakoribbak:

**Túlzsúfoltság.** Egy kereskedőlánc dashboard-projektjében a Databox kutatása szerint az egyik legtöbbet idézett hiba: „Tucatnyi információt raktam egy felületre. Annyira bonyolult lett, hogy egy idő után én sem láttam át."

**Kontextus nélküli számok.** „246 eladás" – ez sok vagy kevés? Tavalyhoz képest nőtt? A célértéket elérte? Összehasonlítás nélkül a szám önmagában nem mond semmit.

**Vanity metrics.** Mutatók, amik jól néznek ki, de nem segítenek dönteni. Az összes oldallátogatás impresszívnek tűnik – de ha a konverzió nulla, nem mond semmit.

**Rossz vizualizáció-választás.** Tortadiagram 12 szelettel. 3D oszlopdiagramok. Mérőórák, amik egy számot foglalnak el a felület negyedén.

## IBCS: vállalati standard

Dr. Rolf Hichert 2004-ben hozta létre az IBCS-t (International Business Communication Standards) – egy nyílt szabványrendszert az üzleti riportok vizuális kommunikációjához. A SUCCESS képlet hét elvet foglal össze:

**SAY** – Fogalmazd meg az üzenetet. **UNIFY** – Használj egységes jelölésrendszert. **CONDENSE** – Növeld az információsűrűséget. **CHECK** – Ellenőrizd a vizuális integritást. **EXPRESS** – Válaszd a megfelelő ábrázolást. **SIMPLIFY** – Kerüld a zajt. **STRUCTURE** – Szervezd logikusan.

Az IBCS-t az SAP és a Philips is alkalmazza. Különösen pénzügyi riportingban erős – ahol az egységes vizuális nyelv azt jelenti, hogy egy német leányvállalat dashboardja ugyanúgy olvasható, mint a brazíliai.

## Interaktív dashboard vs. statikus riport

Az utóbbi években a statikus PDF-riportokat felváltották az interaktív dashboardok – Tableau, Power BI, Looker. A felhasználó szűr, fúr, saját kérdéseit vizsgálja.

Az eredmények meggyőzőek: egy regionális kereskedelmi lánc az anomáliák kivizsgálásához szükséges időt 3 napról 30 percre csökkentette interaktív dashboardokkal. Egy másik szervezet 50 manuálisan készített riportot váltott ki egyetlen interaktív felülettel.

De van egy érdekes ellentrend: egyes kutatások szerint a felső vezetés gyakran a statikus, előre megkomponált riportot preferálja. A vezérigazgatónak nem az az igénye, hogy fúrjon az adatban – hanem hogy valaki már megfúrta helyette, és elmondja, mi a lényeg.

## AI a dashboardokban (2025-2026)

Az AI két területen változtat:

**Természetes nyelvi lekérdezés.** A ThoughtSpot, a Qlik Insight Advisor és a Databricks AI/BI lehetővé teszi, hogy a felhasználó természetes nyelven kérdezzen: „Melyik termékcsoportban csökkent a margó az elmúlt negyedévben?" A rendszer generálja a vizualizációt.

**Automatikus anomália-detekció.** Az AI azonosítja a kiugró értékeket, trendtöréseket, és jelzi, mielőtt a felhasználó észrevenné. A dashboard szól, ha valami nincs rendben.

A kockázat: ha az AI generálja a dashboardot, a tervezési elvek (kontextus, narratíva, vizuális integritás) még fontosabbak lesznek – mert a felhasználónak nem a gép döntését kell elfogadnia, hanem az adatot kell megértenie.

## Akadálymentesség az adatvizualizációban

Az adatvizualizáció akadálymentessége gyakran kimarad. A legfontosabb szabályok:

**Ne csak színnel kódolj.** A férfiak 8%-a színtévesztő. Használj mintázatokat, címkéket, alakzatokat a szín mellett.

**Kontrasztarány.** A WCAG 2.1 szerint a nem szöveges elemek minimum kontrasztja 3:1.

**Alternatív szöveg.** Minden grafikonhoz tartozzon szöveges összefoglaló, amit a képernyőolvasó felolvashat.

## Összefoglalás

A jó dashboard kevés grafikont mutat – de azok a megfelelőek, a megfelelő kontextusban, a megfelelő felhasználónak. Tufte, Few és Knaflic munkája egybecseng: az adatvizualizáció célja a megértés.

## Sidebar
- type: definition
  title: Data-ink ratio
  content: Edward Tufte fogalma. Az adatot megjelenítő „tinta" aránya az összes felhasznált „tintához" képest. A cél: maximalizálni az adatot, minimalizálni a zajt. Minden pixel, ami nem információt közöl, felesleges.

- type: tip
  title: Szabály
  content: Az 5 másodperces szabály – a felhasználónak ennyi idő alatt meg kell értenie a dashboard fő üzenetét. Ha nem érti, a probléma nem a felhasználóval van.

## Related
- miert-hasznos-a-ux-design
- mi-az-a-ui
- ux-kutatasi-modszerek

## Sources
- Edward Tufte: The Visual Display of Quantitative Information (1983, 2001) – edwardtufte.com
- Stephen Few: Information Dashboard Design – perceptualedge.com
- Cole Nussbaumer Knaflic: Storytelling with Data (2015) – storytellingwithdata.com
- Rolf Hichert & Jürgen Faisst: International Business Communication Standards – ibcs.com
- NN/g: Minimize Cognitive Load to Maximize Usability – nngroup.com
- Highcharts: 10 Guidelines for DataViz Accessibility – highcharts.com

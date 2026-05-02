import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <main className="about-page">
      <div className="container">
        <header className="about-header">
          <h1>Rólunk</h1>
          <p className="about-subtitle">Az ux.hu a magyar nyelvű UX tudásmegosztás platformja.</p>
        </header>

        <div className="about-content content-width">
          <section className="about-section">
            <h2>Mi ez az oldal?</h2>
            <p>
              Az ux.hu célja, hogy magyar nyelven, szakmailag megalapozott és közérthető cikkeket
              nyújtson a felhasználói élmény (UX) tervezésről. Legyen szó alapfogalmakról,
              módszertanokról, tervezési elvekről vagy a mesterséges intelligencia hatásáról a
              designra – itt magyarul olvashatod, amit máshol csak angolul találsz.
            </p>
            <p>
              A cikkeket tapasztalt UX szakemberek írják és szerkesztik. Minden tartalom átesik
              szakmai lektoráláson, hogy pontos, naprakész és valóban hasznos legyen.
            </p>
          </section>

          <section className="about-section">
            <h2>Kinek szól?</h2>
            <ul>
              <li>
                <strong>UX designereknek</strong> – akik magyar nyelvű referenciát keresnek
              </li>
              <li>
                <strong>Termékmenedzsereknek és fejlesztőknek</strong> – akik jobban akarják
                érteni a tervezési folyamatot
              </li>
              <li>
                <strong>Diákoknak és pályakezdőknek</strong> – akik most ismerkednek a UX-szel
              </li>
              <li>
                <strong>Vezetőknek</strong> – akik meg akarják érteni, miért éri meg a UX
              </li>
            </ul>
          </section>

          <section className="about-section">
            <h2>Ki áll mögötte?</h2>
            <p>
              Az ux.hu az{' '}
              <a href="https://exaltinteractive.com" target="_blank" rel="noopener noreferrer">
                Exalt Interactive
              </a>{' '}
              szakmai projektje. Az Exalt Interactive UX stratégiával, kutatással és
              terméktervezéssel foglalkozik – több mint 15 év tapasztalattal a digitális iparágban.
            </p>
            <p>
              A tartalom alapjait korábbi szerzőink – Eszter, Mika, Zsófi és Dana – fektették le.
              Az ő munkájukat bővítjük, frissítjük és fejlesztjük tovább.
            </p>
          </section>

          <section className="about-section">
            <h2>Szerkesztési elvek</h2>
            <ul>
              <li>
                <strong>Szakmai pontosság</strong> – hivatkozásokkal alátámasztott állítások
              </li>
              <li>
                <strong>Magyar nyelv</strong> – nem gépi fordítás, hanem tudatos magyar
                fogalmazás
              </li>
              <li>
                <strong>Időtállóság és frissesség</strong> – az alapelvek mellett a 2026-os
                trendeket is követjük
              </li>
              <li>
                <strong>AI mint eszköz</strong> – a mesterséges intelligenciát a tervező
                munkáját kiegészítő eszközként mutatjuk be, nem helyettesítőként
              </li>
            </ul>
          </section>

          <section className="about-cta-section">
            <div className="about-cta">
              <h2>UX projekted van?</h2>
              <p>
                Segíthetünk: kutatás, stratégia, terméktervezés. Keress minket!
              </p>
              <a
                href="https://exaltinteractive.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                exaltinteractive.com →
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

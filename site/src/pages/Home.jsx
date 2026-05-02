import { Link } from 'react-router-dom';
import { articles, categories } from '../data/articles';
import './Home.css';

const categorySymbols = {
  'ux-alapok': '◆',
  'modszertanok': '○',
  'tervezesi-elvek': '□',
  'ai-es-design': '△',
  'uzlet-es-design': '▸',
};

export default function Home() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <main className="home" id="main-content">
      {/* ── Masthead ── */}
      <header className="masthead">
        <h1 className="masthead__title">ux.hu</h1>
        <p className="masthead__desc">
          Felhasználói élmény tervezés: alapoktól a gyakorlatig
        </p>
        <div className="rule rule--thick" aria-hidden="true" />
      </header>

      {/* ── Article Index ── */}
      <section className="index" aria-labelledby="index-heading">
        <h2 className="index__label" id="index-heading">§ Cikkek</h2>

        {/* Featured article */}
        <article className="featured">
          <div className="featured__meta">
            <span className="featured__symbol" aria-hidden="true">
              {categorySymbols[featured.category]}
            </span>
            <span className="featured__cat">
              {categories[featured.category]?.name}
            </span>
            <span className="featured__sep" aria-hidden="true">·</span>
            <span>{featured.author}</span>
            <span className="featured__sep" aria-hidden="true">·</span>
            <span>{featured.readingTime}&thinsp;perc</span>
          </div>
          <h3 className="featured__title">
            <Link to={`/cikkek/${featured.slug}`} className="featured__link">
              {featured.title}
            </Link>
          </h3>
          <p className="featured__intro">{featured.intro}</p>
          <Link
            to={`/cikkek/${featured.slug}`}
            className="featured__cta"
            aria-label={`${featured.title} — Tovább olvasás`}
          >
            → Tovább
          </Link>
        </article>

        <div className="rule rule--thin" aria-hidden="true" />

        {/* Remaining articles */}
        <div className="article-list" role="list">
          {rest.map((article, i) => (
            <div key={article.id} role="listitem">
              <Link
                to={`/cikkek/${article.slug}`}
                className="article-row"
                aria-label={`${article.title} — ${categories[article.category]?.name}, ${article.author}, ${article.readingTime} perc`}
              >
                <span className="article-row__symbol" aria-hidden="true">
                  {categorySymbols[article.category]}
                </span>
                <span className="article-row__title">
                  {article.title}
                </span>
                <span className="article-row__author">{article.author}</span>
                <span className="article-row__time">
                  {article.readingTime}&thinsp;perc
                </span>
              </Link>
              {i < rest.length - 1 && (
                <div className="rule rule--thin" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Glossary Teaser ── */}
      <section className="glossary" aria-labelledby="glossary-heading">
        <div className="rule rule--thin" aria-hidden="true" />
        <h2 className="glossary__label" id="glossary-heading">§ Szótár</h2>
        <p className="glossary__text">
          UX kifejezések magyarul — 20+ szakkifejezés{' '}
          <Link to="/szotar" className="glossary__link">→ Szótár</Link>
        </p>
      </section>

      {/* ── CTA Footer ── */}
      <footer className="cta-footer">
        <div className="rule rule--thick" aria-hidden="true" />
        <p className="cta-footer__text">
          UX projekted van?{' '}
          <a
            href="https://exaltinteractive.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-footer__link"
          >
            → exaltinteractive.com ↗
          </a>
        </p>
        <p className="cta-footer__end" aria-hidden="true">∎</p>
      </footer>
    </main>
  );
}

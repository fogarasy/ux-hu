import { useState } from 'react';
import { glossaryTerms } from '../data/glossary';
import './Glossary.css';

const glossaryCategories = [
  { id: 'all', name: 'Összes' },
  { id: 'kutatas', name: 'Kutatás' },
  { id: 'design', name: 'Design' },
  { id: 'strategia', name: 'Stratégia' },
  { id: 'ai', name: 'AI' },
];

export default function Glossary() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = glossaryTerms.filter(term => {
    const matchesCat = activeCategory === 'all' || term.category === activeCategory;
    const matchesSearch = searchQuery === '' ||
      term.hu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Group by first letter
  const grouped = {};
  for (const term of filtered) {
    const letter = term.hu[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(term);
  }
  const sortedLetters = Object.keys(grouped).sort((a, b) => a.localeCompare(b, 'hu'));

  return (
    <main className="glossary-page">
      <div className="container">
        <header className="glossary-header">
          <h1>UX Szótár</h1>
          <p className="glossary-subtitle">
            {glossaryTerms.length} kifejezés a felhasználói élmény tervezés világából
          </p>
        </header>

        <div className="glossary-controls">
          <input
            type="text"
            placeholder="Keresés..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glossary-search"
            aria-label="Keresés a szótárban"
          />
          <div className="glossary-filters">
            {glossaryCategories.map(cat => (
              <button
                key={cat.id}
                className={`glossary-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Letter index */}
        <nav className="glossary-index" aria-label="Betűrend">
          {sortedLetters.map(letter => (
            <a key={letter} href={`#letter-${letter}`} className="glossary-index-letter">
              {letter}
            </a>
          ))}
        </nav>

        {/* Terms */}
        <div className="glossary-terms">
          {sortedLetters.map(letter => (
            <section key={letter} id={`letter-${letter}`} className="glossary-letter-group">
              <h2 className="glossary-letter">{letter}</h2>
              {grouped[letter].map(term => (
                <div key={term.id} className="glossary-term" id={`term-${term.id}`}>
                  <div className="glossary-term-header">
                    <h3 className="glossary-term-hu">{term.hu}</h3>
                    <span className="glossary-term-en">{term.en}</span>
                    <span className={`glossary-term-cat glossary-cat-${term.category}`}>
                      {term.category}
                    </span>
                  </div>
                  <p className="glossary-term-def">{term.definition}</p>
                  {term.relatedArticle && (
                    <a href={`/cikkek/${term.relatedArticle}`} className="glossary-term-link">
                      Kapcsolódó cikk →
                    </a>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="glossary-empty">
            <p>Nincs találat.</p>
          </div>
        )}
      </div>
    </main>
  );
}

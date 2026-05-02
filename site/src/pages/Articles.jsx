import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { articles, categories } from '../data/articles';
import './Articles.css';

export default function Articles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('kategoria') || 'all';
  const [searchQuery, setSearchQuery] = useState('');

  const categoryList = [
    { id: 'all', name: 'Összes', color: 'var(--color-text)' },
    ...Object.values(categories),
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const matchesSearch = searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.intro.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCategoryClick = (catId) => {
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ kategoria: catId });
    }
  };

  return (
    <main className="articles-page">
      <div className="container">
        <header className="articles-header">
          <h1>Cikkek</h1>
          <p className="articles-subtitle">
            {articles.length} cikk a felhasználói élmény tervezésről
          </p>
        </header>

        {/* Search */}
        <div className="articles-search">
          <input
            type="text"
            placeholder="Keresés a cikkek között..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="articles-search-input"
            aria-label="Keresés"
          />
        </div>

        {/* Category Filter */}
        <div className="articles-filters">
          {categoryList.map(cat => (
            <button
              key={cat.id}
              className={`articles-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              style={activeCategory === cat.id ? { '--active-color': cat.color } : {}}
              onClick={() => handleCategoryClick(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredArticles.length > 0 ? (
          <div className="articles-grid">
            {filteredArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="articles-empty">
            <p>Nincs találat a megadott szűrőkkel.</p>
          </div>
        )}
      </div>
    </main>
  );
}

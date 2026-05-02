import { Link } from 'react-router-dom';
import { categories } from '../data/articles';
import './ArticleCard.css';

export default function ArticleCard({ article }) {
  const category = categories[article.category];

  return (
    <article className="article-card">
      <Link to={`/cikkek/${article.slug}`} className="article-card-link">
        <div className="article-card-meta">
          <span
            className="article-card-category"
            style={{ '--cat-color': category?.color || 'var(--color-accent)' }}
          >
            {category?.name}
          </span>
          <span className="article-card-time">{article.readingTime} perc olvasás</span>
        </div>
        <h3 className="article-card-title">{article.title}</h3>
        <p className="article-card-intro">{article.intro}</p>
        <div className="article-card-author">
          <span className="article-card-author-name">Szerző: {article.author}</span>
        </div>
      </Link>
    </article>
  );
}

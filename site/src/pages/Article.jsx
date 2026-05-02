import { useParams, Link } from 'react-router-dom';
import { getArticleBySlug, getRelatedArticles, categories } from '../data/articles';
import SidebarBox from '../components/SidebarBox';
import ArticleCard from '../components/ArticleCard';
import './Article.css';

function renderMarkdown(text) {
  // Simple markdown-to-JSX renderer for article content
  const lines = text.split('\n');
  const elements = [];
  let currentParagraph = [];
  let inList = false;
  let listItems = [];
  let key = 0;

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const text = currentParagraph.join(' ').trim();
      if (text) {
        elements.push(<p key={key++} dangerouslySetInnerHTML={{ __html: formatInline(text) }} />);
      }
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key++}>
          {listItems.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ul>
      );
      listItems = [];
      inList = false;
    }
  };

  const formatInline = (text) => {
    // Bold
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // Italic
    text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
    return text;
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed === '') {
      flushList();
      flushParagraph();
      continue;
    }

    // Headings
    if (trimmed.startsWith('## ')) {
      flushList();
      flushParagraph();
      const id = trimmed.slice(3).toLowerCase().replace(/[^\wáéíóöőúüű]/g, '-').replace(/-+/g, '-');
      elements.push(<h2 key={key++} id={id}>{trimmed.slice(3)}</h2>);
      continue;
    }

    if (trimmed.startsWith('### ')) {
      flushList();
      flushParagraph();
      elements.push(<h3 key={key++}>{trimmed.slice(4)}</h3>);
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      flushList();
      flushParagraph();
      elements.push(
        <blockquote key={key++}>
          <p dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(2)) }} />
        </blockquote>
      );
      continue;
    }

    // List items
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      flushParagraph();
      inList = true;
      listItems.push(trimmed.slice(2));
      continue;
    }

    // Regular text
    if (inList) {
      flushList();
    }
    currentParagraph.push(trimmed);
  }

  flushList();
  flushParagraph();

  return elements;
}

function TableOfContents({ content }) {
  const headings = [];
  const lines = content.split('\n');

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      const text = trimmed.slice(3);
      const id = text.toLowerCase().replace(/[^\wáéíóöőúüű]/g, '-').replace(/-+/g, '-');
      headings.push({ text, id });
    }
  }

  if (headings.length < 2) return null;

  return (
    <nav className="article-toc" aria-label="Tartalomjegyzék">
      <h4 className="article-toc-title">Tartalomjegyzék</h4>
      <ol className="article-toc-list">
        {headings.map(h => (
          <li key={h.id}>
            <a href={`#${h.id}`}>{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function Article() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <main className="article-not-found container">
        <h1>Cikk nem található</h1>
        <p>A keresett cikk nem létezik.</p>
        <Link to="/cikkek">Vissza a cikkekhez</Link>
      </main>
    );
  }

  const category = categories[article.category];
  const relatedArticles = getRelatedArticles(slug);

  return (
    <main className="article-page">
      <article className="container" itemScope itemType="https://schema.org/Article">
        {/* Header */}
        <header className="article-header">
          <div className="article-breadcrumb">
            <Link to="/">Főoldal</Link>
            <span className="article-breadcrumb-sep">›</span>
            <Link to="/cikkek">Cikkek</Link>
            <span className="article-breadcrumb-sep">›</span>
            <Link
              to={`/cikkek?kategoria=${category?.id}`}
              style={{ color: category?.color }}
            >
              {category?.name}
            </Link>
          </div>

          <h1 className="article-title" itemProp="headline">{article.title}</h1>
          {article.subtitle && (
            <p className="article-subtitle">{article.subtitle}</p>
          )}

          <div className="article-meta">
            <span className="article-meta-author" itemProp="author">{article.author}</span>
            <span className="article-meta-sep">·</span>
            <span className="article-meta-time">{article.readingTime} perc olvasás</span>
            <span className="article-meta-sep">·</span>
            <time className="article-meta-date" itemProp="datePublished" dateTime={article.publishDate}>
              {new Date(article.publishDate).toLocaleDateString('hu-HU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>
        </header>

        {/* Intro */}
        <div className="article-intro">
          <p>{article.intro}</p>
        </div>

        {/* Table of Contents */}
        <TableOfContents content={article.content} />

        {/* Content */}
        <div className="article-body content-width" itemProp="articleBody">
          {renderMarkdown(article.content)}

          {/* Sidebar boxes */}
          {article.sidebar?.map((box, i) => (
            <SidebarBox key={i} type={box.type} title={box.title}>
              <p>{box.content}</p>
            </SidebarBox>
          ))}
        </div>

        {/* Sources */}
        {article.sources?.length > 0 && (
          <footer className="article-sources content-width">
            <h3>Források</h3>
            <ul>
              {article.sources.map((source, i) => (
                <li key={i}>{source}</li>
              ))}
            </ul>
          </footer>
        )}

        {/* Related */}
        {relatedArticles.length > 0 && (
          <section className="article-related">
            <h2>Kapcsolódó cikkek</h2>
            <div className="article-related-grid">
              {relatedArticles.map(a => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}

        {/* Exalt CTA */}
        <div className="article-cta content-width">
          <p>
            Segítségre van szükséged UX projektedhez?{' '}
            <a href="https://exaltinteractive.com" target="_blank" rel="noopener noreferrer">
              Az Exalt Interactive csapata áll rendelkezésedre →
            </a>
          </p>
        </div>
      </article>
    </main>
  );
}

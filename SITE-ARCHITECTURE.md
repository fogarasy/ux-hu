# UX.HU Site Architecture

## Navigation Structure

```
ux.hu
├── / (Landing page)
├── /cikkek (Articles index — all articles, filterable by category)
│   ├── /mi-az-a-ux
│   ├── /mi-az-a-ui
│   ├── /mire-epit-a-ux
│   ├── /miert-hasznos-a-ux-design
│   ├── /design-thinking
│   ├── /service-design
│   ├── /ux-kutatasi-modszerek
│   ├── /universal-design
│   ├── /jo-es-rossz-ikonok
│   ├── /ai-a-ux-designban
│   ├── /tervezes-ai-termekekhez
│   └── /design-es-uzleti-ertek
├── /szotar (Glossary)
└── /rolunk (About)
```

## Page Templates

### Landing Page
- Hero: "UX tudásbázis magyarul" + brief value prop
- Featured articles (3-4 cards)
- Category navigation
- Recent articles
- Subtle Exalt CTA (footer area)

### Article Page
- Title + subtitle
- Author + reading time
- Category badge + tags
- Table of contents (generated from headings)
- Article body (with "keret" sidebars for definitions/quotes)
- Related articles (3)
- Sources/references
- Subtle CTA: "Segíthetünk? → exaltinteractive.com"

### Articles Index
- Filter by category
- Sort by date / alphabetical
- Card grid layout
- Search (client-side)

### Glossary Page
- Alphabetical index
- Category filter (research / design / strategy)
- Each term: Hungarian name, English equivalent, definition
- Link to related article where applicable

### About Page
- What is ux.hu
- Who's behind it (Exalt Interactive mention)
- Contributing authors
- Contact / CTA

## Component System

### Typography
- Display: bold serif or geometric sans for headings
- Body: clean sans-serif, optimized for reading
- Code/technical: monospace for any code examples
- Hungarian typographic rules: proper quotation marks „", long dashes

### Colors
- Accent: #5e00ff (purple)
- Text: rich black (#0a0a0a light mode, #f0f0f0 dark mode)
- Background: white (#ffffff) / dark (#121212)
- Secondary: muted grays for metadata, borders
- System dark mode detection via prefers-color-scheme

### Components
- ArticleCard (thumbnail, title, category, reading time)
- CategoryBadge (colored pill)
- SidebarBox (for "keret" content — definitions, quotes)
- TableOfContents (sticky, generated from headings)
- GlossaryEntry (term, definition, related link)
- Navigation (responsive, hamburger on mobile)
- Footer (with subtle Exalt branding)
- DarkModeToggle (follows system, optional manual override)

## SEO & GEO Technical Requirements

### Per page:
- `<title>` with primary keyword
- `<meta name="description">` — unique, 150-160 chars
- Open Graph tags (og:title, og:description, og:image)
- Canonical URL
- JSON-LD structured data:
  - Article schema (for articles)
  - FAQPage schema (where applicable)
  - Organization schema (for about page)
  - BreadcrumbList schema

### GEO-specific:
- Clear definition paragraphs at article start (AI-citable)
- FAQ sections where natural
- Structured headings (H1 > H2 > H3)
- Clean HTML, semantic elements
- Hungarian hreflang tag
- Sitemap.xml
- robots.txt

## Technical Stack
- React (Vite or CRA)
- React Router for navigation
- CSS Modules or Tailwind for styling
- Static build (npm run build → dist/ folder)
- No server dependencies
- No external API calls at runtime
- All content embedded as data/components

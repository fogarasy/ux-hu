import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nav" role="navigation" aria-label="Fő navigáció">
      <div className="nav-inner container">
        <Link to="/" className="nav-logo" aria-label="ux.hu főoldal">
          <span className="nav-logo-text">ux</span>
          <span className="nav-logo-dot">.hu</span>
        </Link>

        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Menü"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link
            to="/cikkek"
            className={`nav-link ${isActive('/cikkek') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Cikkek
          </Link>
          <Link
            to="/szotar"
            className={`nav-link ${isActive('/szotar') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Szótár
          </Link>
          <Link
            to="/rolunk"
            className={`nav-link ${isActive('/rolunk') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Rólunk
          </Link>
        </div>
      </div>
    </nav>
  );
}

import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-text">ux</span>
            <span className="footer-logo-dot">.hu</span>
          </Link>
          <p className="footer-tagline">
            UX tudásbázis magyarul
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4 className="footer-col-title">Tartalom</h4>
            <Link to="/cikkek">Cikkek</Link>
            <Link to="/szotar">Szótár</Link>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Rólunk</h4>
            <Link to="/rolunk">A projektről</Link>
            <a href="https://exaltinteractive.com" target="_blank" rel="noopener noreferrer">
              Exalt Interactive
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} ux.hu – Egy{' '}
            <a href="https://exaltinteractive.com" target="_blank" rel="noopener noreferrer">
              Exalt Interactive
            </a>{' '}
            projekt
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <h1>Az oldal nem található</h1>
        <p>A keresett oldal nem létezik vagy áthelyeztük.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">Főoldal</Link>
          <Link to="/cikkek" className="btn btn-secondary">Cikkek</Link>
        </div>
      </div>
    </main>
  );
}

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Articles from './pages/Articles';
import Article from './pages/Article';
import Glossary from './pages/Glossary';
import About from './pages/About';
import NotFound from './pages/NotFound';
import './styles/global.css';

export default function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cikkek" element={<Articles />} />
          <Route path="/cikkek/:slug" element={<Article />} />
          <Route path="/szotar" element={<Glossary />} />
          <Route path="/rolunk" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

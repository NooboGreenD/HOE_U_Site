import { ArrowLeft, Compass } from 'lucide-react';
import { Link, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { DevelopmentPage } from './pages/DevelopmentPage';
import { BiblePage } from './pages/BiblePage';
import { FactionsPage } from './pages/FactionsPage';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import { NaturePage } from './pages/NaturePage';
import { TransportPage } from './pages/TransportPage';
import { WorldPage } from './pages/WorldPage';

function NotFoundPage() {
  return (
    <section className="not-found-page">
      <div className="not-found-mark"><Compass size={25} strokeWidth={1.2} /><span>ЛИСТ НЕ НАЙДЕН</span></div>
      <p>404 / Архивная запись отсутствует</p>
      <h1>Эта дорога<br />не отмечена на карте.</h1>
      <Link className="button button-primary" to="/"><ArrowLeft size={16} /> Вернуться на главную</Link>
    </section>
  );
}

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mir" element={<WorldPage />} />
        <Route path="/bibliya" element={<BiblePage />} />
        <Route path="/istoriya" element={<HistoryPage />} />
        <Route path="/fraktsii" element={<FactionsPage />} />
        <Route path="/transport" element={<TransportPage />} />
        <Route path="/priroda" element={<NaturePage />} />
        <Route path="/razrabotka" element={<DevelopmentPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}

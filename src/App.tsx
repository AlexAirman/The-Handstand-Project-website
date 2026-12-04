import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { t } from './copy';
import { Catalog } from './pages/Catalog';
import { Landing } from './pages/Landing';
import { PositionPage } from './pages/PositionPage';
import { SessionProvider } from './session';

export function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main id="content">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/p/:slug" element={<PositionPage />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </SessionProvider>
  );
}

function Missing() {
  useEffect(() => {
    document.title = t.notFoundTitle;
  }, []);

  return (
    <div className="page">
      <div className="notice">
        <h1 className="notice-title">{t.notFoundTitle}</h1>
        <p>{t.notFoundBody}</p>
        <Link className="text-link" to="/">
          {t.title}
        </Link>
      </div>
    </div>
  );
}

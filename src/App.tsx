import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { Catalog } from './pages/Catalog';
import { PositionPage } from './pages/PositionPage';
import { SessionProvider, useSession } from './session';

export function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </SessionProvider>
  );
}

function Shell() {
  const { t } = useSession();
  return (
    <div className="wrap">
      <Header />
      <main id="content">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/p/:slug" element={<PositionPage />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

function Missing() {
  const { t } = useSession();
  useEffect(() => {
    document.title = t.notFoundTitle;
  }, [t.notFoundTitle]);

  return (
    <div className="notice page-gap">
      <h1 className="notice-title">{t.notFoundTitle}</h1>
      <p>{t.notFoundBody}</p>
      <Link className="text-link" to="/">
        {t.catalog}
      </Link>
    </div>
  );
}

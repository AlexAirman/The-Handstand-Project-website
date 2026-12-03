import { Link, useLocation } from 'react-router-dom';
import { useSession } from '../session';

export function Header() {
  const { lang, setLang, signedIn, signIn, signOut, t } = useSession();
  const onCatalog = useLocation().pathname === '/';
  const brand = <Link to="/">{t.title}</Link>;

  return (
    <header className="site-header">
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <div className="brand-block">
        <p className="eyebrow">{t.catalog}</p>
        {onCatalog ? <h1 className="brand">{brand}</h1> : <p className="brand">{brand}</p>}
      </div>
      <div className="actions">
        <div className="lang" role="group" aria-label={t.language}>
          <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
            English
          </button>
          <button type="button" aria-pressed={lang === 'ru'} onClick={() => setLang('ru')}>
            Русский
          </button>
        </div>
        {signedIn ? (
          <span className="demo" title={t.demoHint}>
            {t.demo}
          </span>
        ) : null}
        <button type="button" className={signedIn ? 'sign sign-out' : 'sign'} onClick={signedIn ? signOut : signIn}>
          {signedIn ? t.signOut : t.signIn}
        </button>
      </div>
    </header>
  );
}

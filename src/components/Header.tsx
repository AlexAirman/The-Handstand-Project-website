import { Link, useLocation } from 'react-router-dom';
import { t } from '../copy';
import { useSession } from '../session';

export function Header() {
  const { signedIn, signIn, signOut } = useSession();
  const { pathname } = useLocation();
  const onCatalog = pathname === '/catalog';

  return (
    <header className="topbar">
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <div className="topbar-inner">
        <Link className="brand" to="/">
          {t.title}
        </Link>
        <div className="actions">
          <Link className={onCatalog ? 'btn current' : 'btn'} to="/catalog" aria-current={onCatalog ? 'page' : undefined}>
            {t.catalog}
          </Link>
          {signedIn ? (
            <span className="demo" title={t.demoHint}>
              {t.demo}
            </span>
          ) : null}
          <button type="button" className={signedIn ? 'btn' : 'btn primary'} onClick={signedIn ? signOut : signIn}>
            {signedIn ? t.signOut : t.signIn}
          </button>
        </div>
      </div>
    </header>
  );
}

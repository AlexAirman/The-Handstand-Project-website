import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filters } from '../components/Filters';
import { PositionCard } from '../components/PositionCard';
import { t } from '../copy';
import { filterPositions } from '../filter';
import { positions } from '../positions';
import { useSession } from '../session';

export function Catalog() {
  const { signedIn, favorites } = useSession();
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    document.title = `${t.catalog} · ${t.title}`;
  }, []);

  useEffect(() => {
    if (!signedIn && params.get('fav') === '1') {
      const next = new URLSearchParams(params);
      next.delete('fav');
      setParams(next, { replace: true });
    }
  }, [signedIn, params, setParams]);

  const favOn = signedIn && params.get('fav') === '1';
  const shown = useMemo(
    () =>
      filterPositions(positions, {
        q: params.get('q') ?? '',
        type: params.get('type') ?? '',
        subtype: params.get('subtype') ?? '',
        difficulty: params.get('difficulty') ?? '',
        from: params.get('from') ?? '',
        favorites: favOn ? new Set(favorites) : null,
      }),
    [params, favOn, favorites],
  );

  const otherFilters =
    Boolean((params.get('q') ?? '').trim()) ||
    Boolean(params.get('type')) ||
    Boolean(params.get('subtype')) ||
    Boolean(params.get('difficulty')) ||
    Boolean(params.get('from'));
  const noSavedFavorites = shown.length === 0 && favOn && favorites.length === 0 && !otherFilters;

  return (
    <div className="page page-wide">
      <header className="db-head">
        <h1>{t.catalog}</h1>
        <p>{t.lede}</p>
      </header>
      <Filters shown={shown.length} total={positions.length} />
      {shown.length === 0 ? (
        <div className="notice empty">
          <h2 className="notice-title">{noSavedFavorites ? t.noFavTitle : t.noMatchTitle}</h2>
          <p>{noSavedFavorites ? t.noFavBody : t.noMatchBody}</p>
          <button type="button" className="clear empty-clear" onClick={() => setParams({}, { replace: true })}>
            {t.clear}
          </button>
        </div>
      ) : (
        <ul className="grid">
          {shown.map((position) => (
            <li key={position.slug}>
              <PositionCard position={position} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { Link, useSearchParams } from 'react-router-dom';
import { filterHref } from '../filter';
import { label } from '../i18n';
import { difficultyClass, type Position } from '../positions';
import { useSession } from '../session';
import { Heart } from './Heart';

export function PositionCard({ position }: { position: Position }) {
  const { lang, signedIn, isFavorite, t } = useSession();
  const [params] = useSearchParams();
  const favored = signedIn && isFavorite(position.slug);
  const tags = [
    position.type ? { key: 'type', value: position.type } : null,
    position.subtype ? { key: 'subtype', value: position.subtype } : null,
    position.from ? { key: 'from', value: position.from } : null,
  ].filter((tag): tag is { key: string; value: string } => Boolean(tag));

  return (
    <article className={favored ? 'card favored' : 'card'}>
      {favored ? (
        <span className="fav-mark">
          <Heart filled />
        </span>
      ) : null}
      <h2>
        <Link to={`/p/${position.slug}`}>{position.name}</Link>
      </h2>
      {tags.length > 0 ? (
        <ul className="tags">
          {tags.map((tag) => (
            <li key={tag.key}>
              <Link className="tag" to={filterHref(params, tag.key, tag.value)}>
                {label(lang, tag.value)}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="teaser">
        <span className="k">{t.difficulty}</span>
        {position.difficulty ? (
          <Link
            className={`diff ${difficultyClass(position.difficulty)}`}
            to={filterHref(params, 'difficulty', position.difficulty)}
          >
            {label(lang, position.difficulty)}
          </Link>
        ) : (
          <span className="v">—</span>
        )}
      </p>
    </article>
  );
}

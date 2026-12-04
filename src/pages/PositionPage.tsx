import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart } from '../components/Heart';
import { t } from '../copy';
import { filterHref } from '../filter';
import { difficultyClass, getPosition } from '../positions';
import { useSession } from '../session';
import { embedUrl, linkHost, youtubeId } from '../youtube';

export function PositionPage() {
  const { slug = '' } = useParams();
  const position = getPosition(slug);
  const { signedIn, signIn, isFavorite, toggleFavorite, notes, setNote } = useSession();

  useEffect(() => {
    document.title = position ? `${position.name} · ${t.title}` : t.notFoundTitle;
  }, [position]);

  if (!position) {
    return (
      <div className="page">
      <div className="notice">
        <h1 className="notice-title">{t.notFoundTitle}</h1>
        <p>{t.notFoundBody}</p>
        <Link className="text-link" to="/catalog">
          {t.catalog}
        </Link>
      </div>
      </div>
    );
  }

  const favored = isFavorite(position.slug);
  const tags = [
    position.type ? { key: 'type', value: position.type } : null,
    position.subtype ? { key: 'subtype', value: position.subtype } : null,
    position.from ? { key: 'from', value: position.from } : null,
  ].filter((tag): tag is { key: string; value: string } => Boolean(tag));

  const facts = [
    position.difficulty
      ? { key: 'difficulty', label: t.difficulty, value: position.difficulty, className: `diff ${difficultyClass(position.difficulty)}` }
      : null,
    position.from ? { key: 'from', label: t.from, value: position.from, className: '' } : null,
    position.location ? { key: 'location', label: t.location, value: position.location, className: '' } : null,
    position.achievedAt ? { key: 'achieved', label: t.achieved, value: position.achievedAt, className: '' } : null,
  ].filter((fact): fact is { key: string; label: string; value: string; className: string } => Boolean(fact));

  return (
    <article className="article">
      <p className="back">
        <Link to="/catalog">← {t.catalog}</Link>
      </p>
      <div className="title-row">
        <h1 className="position-title">{position.name}</h1>
        {signedIn ? (
          <button
            type="button"
            className={favored ? 'fav on' : 'fav'}
            aria-pressed={favored}
            onClick={() => toggleFavorite(position.slug)}
          >
            <Heart filled={favored} />
            {favored ? t.favorited : t.favorite}
          </button>
        ) : null}
      </div>
      {tags.length > 0 ? (
        <ul className="tags page-tags">
          {tags.map((tag) => (
            <li key={tag.key}>
              <Link className="tag" to={filterHref(new URLSearchParams(), tag.key, tag.value)}>
                {tag.value}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {signedIn ? (
        <div className={position.link.includes('/shorts/') ? 'detail detail-short' : 'detail'}>
          <Media link={position.link} title={position.name} openYouTube={t.openYouTube} openLink={t.openLink} noVideoTitle={t.noVideoTitle} noVideoBody={t.noVideoBody} />
          <div className="detail-copy">
            {facts.length > 0 ? (
              <dl className="facts">
                {facts.map((fact) => (
                  <div key={fact.key}>
                    <dt>{fact.label}</dt>
                    <dd className={fact.className}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <Notes
              slug={position.slug}
              stored={notes[position.slug] ?? ''}
              label={t.notes}
              placeholder={t.notesPlaceholder}
              empty={t.notesEmpty}
              saved={t.notesSaved}
              whitespace={t.notesWhitespace}
              onChange={(value) => setNote(position.slug, value)}
            />
          </div>
        </div>
      ) : (
        <>
          <p className="page-teaser">
            <span>{t.difficulty}</span>
            {position.difficulty ? (
              <Link
                className={`diff ${difficultyClass(position.difficulty)}`}
                to={filterHref(new URLSearchParams(), 'difficulty', position.difficulty)}
              >
                {position.difficulty}
              </Link>
            ) : (
              <span className="v">—</span>
            )}
          </p>
          <section className="gate" aria-labelledby="gate-title">
            <h2 id="gate-title">{t.signInTitle}</h2>
            <p>{t.signInBody}</p>
            <button type="button" className="btn primary" onClick={signIn}>
              {t.signIn}
            </button>
          </section>
        </>
      )}
    </article>
  );
}

function Media({
  link,
  title,
  openYouTube,
  openLink,
  noVideoTitle,
  noVideoBody,
}: {
  link: string;
  title: string;
  openYouTube: string;
  openLink: string;
  noVideoTitle: string;
  noVideoBody: string;
}) {
  if (!link) {
    return (
      <div className="notice media-gap">
        <p className="notice-title">{noVideoTitle}</p>
        <p>{noVideoBody}</p>
      </div>
    );
  }

  const id = youtubeId(link);
  const short = /\/shorts\//.test(link);
  if (!id) {
    return (
      <a className="external media-gap" href={link} target="_blank" rel="noopener noreferrer">
        <span>
          <strong>{linkHost(link)}</strong>
          <small>{openLink}</small>
        </span>
        <span aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <div className="video media-gap">
      <div className={short ? 'frame frame-short' : 'frame'}>
        <iframe
          src={embedUrl(id)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <a className="video-link" href={link} target="_blank" rel="noopener noreferrer">
        {openYouTube}
      </a>
    </div>
  );
}

function Notes({
  slug,
  stored,
  label,
  placeholder,
  empty,
  saved,
  whitespace,
  onChange,
}: {
  slug: string;
  stored: string;
  label: string;
  placeholder: string;
  empty: string;
  saved: string;
  whitespace: string;
  onChange: (value: string) => void;
}) {
  const [draft, setDraft] = useState(stored);
  const [seenSlug, setSeenSlug] = useState(slug);
  if (seenSlug !== slug) {
    setSeenSlug(slug);
    setDraft(stored);
  }

  const onlySpaces = draft.length > 0 && draft.trim() === '';
  const status = onlySpaces ? whitespace : stored.trim() ? saved : empty;

  return (
    <div className="notes">
      <label htmlFor={`note-${slug}`}>{label}</label>
      <textarea
        id={`note-${slug}`}
        value={draft}
        placeholder={placeholder}
        onChange={(event) => {
          const value = event.target.value;
          setDraft(value);
          onChange(value);
        }}
        onBlur={() => {
          if (draft.trim() === '') setDraft('');
        }}
      />
      <p className={onlySpaces ? 'note-status is-empty' : 'note-status'} aria-live="polite">
        {status}
      </p>
    </div>
  );
}

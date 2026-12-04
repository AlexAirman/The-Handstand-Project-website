import { useEffect } from 'react';
import { positions } from '../positions';
import { t } from '../copy';

export function Landing() {
  useEffect(() => {
    document.title = t.title;
  }, []);

  return (
    <article className="doc">
      <div className="doc-icon" aria-hidden="true">
        🤸
      </div>
      <h1>{t.title}</h1>
      <p className="doc-lead">
        A personal index of handstand positions. Every name is kept exactly as it was written in the source list.
      </p>
      <div className="callout">
        <span className="callout-icon" aria-hidden="true">
          📘
        </span>
        <p>
          Catalog, in the header, opens the full list with search and filters. A card shows the name, the group, and
          the difficulty. Sign in on this browser to open the video, the place, and the date, and to keep favorites
          and notes.
        </p>
      </div>
      <dl className="props">
        <div>
          <dt>Positions</dt>
          <dd>{positions.length}</dd>
        </div>
        <div>
          <dt>Groups</dt>
          <dd>Type, sub-type, and source</dd>
        </div>
        <div>
          <dt>On this browser</dt>
          <dd>Favorites and notes, after you sign in</dd>
        </div>
      </dl>
    </article>
  );
}

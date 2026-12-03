import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { label, type Lang } from '../i18n';
import { fieldValues } from '../positions';
import { useSession } from '../session';
import { Heart } from './Heart';

const fields = ['type', 'subtype', 'difficulty', 'from'] as const;

function withOption(options: string[], current: string): string[] {
  if (current && !options.includes(current)) return [current, ...options];
  return options;
}

function sortByLabel(options: string[], lang: Lang): string[] {
  return [...options].sort((a, b) => label(lang, a).localeCompare(label(lang, b), lang));
}

export function Filters({ shown, total }: { shown: number; total: number }) {
  const { lang, signedIn, favorites, t } = useSession();
  const [params, setParams] = useSearchParams();

  const selected = {
    type: params.get('type') ?? '',
    subtype: params.get('subtype') ?? '',
    difficulty: params.get('difficulty') ?? '',
    from: params.get('from') ?? '',
  };
  const q = params.get('q') ?? '';
  const favOn = signedIn && params.get('fav') === '1';

  const options = useMemo(
    () => ({
      type: withOption(fieldValues('type'), selected.type),
      subtype: withOption(sortByLabel(fieldValues('subtype'), lang), selected.subtype),
      difficulty: withOption(fieldValues('difficulty'), selected.difficulty),
      from: withOption(sortByLabel(fieldValues('from'), lang), selected.from),
    }),
    [lang, selected.type, selected.subtype, selected.difficulty, selected.from],
  );

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const chips = [
    q ? { key: 'q', name: t.searchLabel, value: q } : null,
    selected.type ? { key: 'type', name: t.type, value: label(lang, selected.type) } : null,
    selected.subtype ? { key: 'subtype', name: t.subtype, value: label(lang, selected.subtype) } : null,
    selected.difficulty ? { key: 'difficulty', name: t.difficulty, value: label(lang, selected.difficulty) } : null,
    selected.from ? { key: 'from', name: t.from, value: label(lang, selected.from) } : null,
    favOn ? { key: 'fav', name: t.favorites, value: '' } : null,
  ].filter((chip): chip is { key: string; name: string; value: string } => Boolean(chip));

  const anyLabels = {
    type: t.anyType,
    subtype: t.anySubtype,
    difficulty: t.anyDifficulty,
    from: t.anyFrom,
  };
  const fieldLabels = {
    type: t.type,
    subtype: t.subtype,
    difficulty: t.difficulty,
    from: t.from,
  };

  return (
    <form className="toolbar" role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="search">
        <span>{t.searchLabel}</span>
        <input
          type="search"
          name="q"
          value={q}
          placeholder={t.searchPlaceholder}
          autoComplete="off"
          onChange={(event) => setParam('q', event.target.value)}
        />
      </label>
      <div className="selects">
        {fields.map((field) => (
          <label key={field}>
            <span>{fieldLabels[field]}</span>
            <select value={selected[field]} onChange={(event) => setParam(field, event.target.value)}>
              <option value="">{anyLabels[field]}</option>
              {options[field].map((value) => (
                <option key={value} value={value}>
                  {label(lang, value)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {chips.length > 0 ? (
        <ul className="chips">
          {chips.map((chip) => (
            <li key={chip.key}>
              <button type="button" onClick={() => setParam(chip.key, '')} aria-label={t.removeFilter(chip.name)}>
                <span>{chip.value ? `${chip.name}: ${chip.value}` : chip.name}</span>
                <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="toolbar-foot">
        <p className="count" aria-live="polite">
          {t.count(shown, total)}
        </p>
        <div className="toolbar-actions">
          {signedIn ? (
            <button
              type="button"
              className={favOn ? 'fav-filter on' : 'fav-filter'}
              aria-pressed={favOn}
              onClick={() => setParam('fav', favOn ? '' : '1')}
            >
              <Heart filled={favOn} />
              {t.favorites}
              {favorites.length > 0 ? <span className="fav-count">{favorites.length}</span> : null}
            </button>
          ) : null}
          {chips.length > 0 ? (
            <button type="button" className="clear" onClick={() => setParams({}, { replace: true })}>
              {t.clear}
            </button>
          ) : null}
        </div>
      </div>
    </form>
  );
}

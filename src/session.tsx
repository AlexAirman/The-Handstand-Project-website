import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { copyFor, type Copy, type Lang } from './i18n';

const STORAGE_KEY = 'all-handstands';

type State = {
  lang: Lang;
  signedIn: boolean;
  favorites: string[];
  notes: Record<string, string>;
};

type SessionValue = State & {
  t: Copy;
  setLang: (lang: Lang) => void;
  signIn: () => void;
  signOut: () => void;
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  setNote: (slug: string, value: string) => void;
};

const SessionContext = createContext<SessionValue | null>(null);

function emptyState(): State {
  return { lang: 'en', signedIn: false, favorites: [], notes: {} };
}

function loadState(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<State> & { notes?: Record<string, unknown> };
    const notes: Record<string, string> = {};
    if (parsed.notes && typeof parsed.notes === 'object') {
      for (const [slug, value] of Object.entries(parsed.notes)) {
        if (typeof value === 'string' && value.trim()) notes[slug] = value;
      }
    }
    const favorites = Array.isArray(parsed.favorites)
      ? parsed.favorites.filter((slug): slug is string => typeof slug === 'string')
      : [];
    return {
      lang: parsed.lang === 'ru' ? 'ru' : 'en',
      signedIn: Boolean(parsed.signedIn),
      favorites,
      notes,
    };
  } catch {
    return emptyState();
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
  }, [state.lang]);

  const value = useMemo<SessionValue>(() => {
    const t = copyFor(state.lang);
    return {
      ...state,
      t,
      setLang: (lang) => setState((current) => ({ ...current, lang })),
      signIn: () => setState((current) => ({ ...current, signedIn: true })),
      signOut: () => setState((current) => ({ ...current, signedIn: false })),
      isFavorite: (slug) => state.favorites.includes(slug),
      toggleFavorite: (slug) =>
        setState((current) => ({
          ...current,
          favorites: current.favorites.includes(slug)
            ? current.favorites.filter((item) => item !== slug)
            : [...current.favorites, slug],
        })),
      setNote: (slug, value) =>
        setState((current) => {
          const notes = { ...current.notes };
          if (value.trim()) notes[slug] = value;
          else delete notes[slug];
          return { ...current, notes };
        }),
    };
  }, [state]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession must be used within SessionProvider');
  return value;
}

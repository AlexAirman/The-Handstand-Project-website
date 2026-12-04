import type { Position } from './positions';

export type FilterQuery = {
  q: string;
  type: string;
  subtype: string;
  difficulty: string;
  from: string;
  /** Null leaves favorites out of the filter. */
  favorites: Set<string> | null;
};

export function filterPositions(list: Position[], query: FilterQuery): Position[] {
  const q = query.q.trim().toLowerCase();
  return list.filter((position) => {
    if (q && !position.name.toLowerCase().includes(q)) return false;
    if (query.type && position.type !== query.type) return false;
    if (query.subtype && position.subtype !== query.subtype) return false;
    if (query.difficulty && position.difficulty !== query.difficulty) return false;
    if (query.from && position.from !== query.from) return false;
    if (query.favorites && !query.favorites.has(position.slug)) return false;
    return true;
  });
}

export function filterHref(params: URLSearchParams, key: string, value: string): string {
  const next = new URLSearchParams(params);
  next.set(key, value);
  const search = next.toString();
  return search ? `/catalog?${search}` : '/catalog';
}

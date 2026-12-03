import raw from '../data/handstand-variations.csv?raw';
import { parseCsv } from './csv';
import { assertTranslated } from './i18n';

export type Position = {
  name: string;
  slug: string;
  type: string;
  subtype: string;
  difficulty: string;
  from: string;
  achievedAt: string;
  location: string;
  link: string;
};

export function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function positionsFromCsv(text: string): Position[] {
  const rows = parseCsv(text).filter((row) => row.some((cell) => cell.trim() !== ''));
  if (rows.length < 2) {
    throw new Error('The position sheet is empty.');
  }

  const header = rows[0].map((cell) => cell.replace(/^\uFEFF/, '').trim());
  const index = new Map(header.map((name, i) => [name, i]));
  const required = ['Name', 'Type', 'Sub-type', 'Difficulty', 'From', 'Achieved at', 'Location', 'It looks like'];
  for (const column of required) {
    if (!index.has(column)) {
      throw new Error(`The position sheet is missing a ${column} column.`);
    }
  }

  const cell = (row: string[], column: string) => (row[index.get(column) ?? -1] ?? '').trim();
  const positions = rows.slice(1).map((row) => {
    const name = cell(row, 'Name');
    if (!name) {
      throw new Error('A row in the position sheet has no name.');
    }
    return {
      name,
      slug: slugify(name),
      type: cell(row, 'Type'),
      subtype: cell(row, 'Sub-type'),
      difficulty: cell(row, 'Difficulty'),
      from: cell(row, 'From'),
      achievedAt: cell(row, 'Achieved at'),
      location: cell(row, 'Location'),
      link: cell(row, 'It looks like'),
    };
  });

  const names = new Set<string>();
  const slugs = new Set<string>();
  for (const position of positions) {
    if (names.has(position.name)) throw new Error(`Duplicate name: ${position.name}`);
    if (slugs.has(position.slug)) throw new Error(`Duplicate slug: ${position.slug}`);
    names.add(position.name);
    slugs.add(position.slug);
  }

  return positions;
}

function must(list: Position[], name: string): Position {
  const found = list.find((position) => position.name === name);
  if (!found) throw new Error(`Missing position: ${name}`);
  return found;
}

function assertSheet(list: Position[]): void {
  if (list[0]?.name !== '7 Handstand' || list.at(-1)?.name !== 'Zombie press') {
    throw new Error('The position sheet is not in source order.');
  }

  const baby = must(list, 'Baby crow pose');
  if (baby.achievedAt !== 'July 2, 2023' || baby.location !== 'Phi Phi Islands' || baby.difficulty !== 'Easy') {
    throw new Error('Quoted fields in the position sheet were parsed incorrectly.');
  }

  const archer = must(list, 'Archer handstand pushup');
  if (archer.subtype || archer.from || archer.link || archer.difficulty !== 'Impossible' || archer.type !== 'Dynamics') {
    throw new Error('Empty cells in the position sheet were parsed incorrectly.');
  }

  const backspring = must(list, 'Backspring to handstand');
  if (backspring.link !== 'https://www.youtube.com/watch?v=QZm2vsFcyvc&list=FLtWcQxrGKO1yipAKo-cAArw&index=32') {
    throw new Error('A video link was changed while reading the sheet.');
  }

  const sticks = must(list, 'Handstand walk on sticks');
  if (sticks.link || sticks.from !== 'Handbalancing') {
    throw new Error('A missing video link was filled in.');
  }

  assertTranslated(list.flatMap((position) => [position.type, position.subtype, position.difficulty, position.from]));
}

export const positions: Position[] = positionsFromCsv(raw);
assertSheet(positions);

const bySlug = new Map(positions.map((position) => [position.slug, position]));

export function getPosition(slug: string): Position | undefined {
  return bySlug.get(slug);
}

const difficultyOrder = ['Easy', 'Medium', 'Hard', 'Impossible'];
const typeOrder = ['Statics', 'Dynamics', 'Entries'];

export function fieldValues(field: 'type' | 'subtype' | 'difficulty' | 'from'): string[] {
  const values = [...new Set(positions.map((position) => position[field]).filter(Boolean))];
  if (field === 'difficulty') {
    return values.sort((a, b) => difficultyOrder.indexOf(a) - difficultyOrder.indexOf(b));
  }
  if (field === 'type') {
    return values.sort((a, b) => {
      const ai = typeOrder.indexOf(a);
      const bi = typeOrder.indexOf(b);
      if (ai === -1 && bi === -1) return a.localeCompare(b);
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
  }
  return values.sort((a, b) => a.localeCompare(b));
}

export function difficultyClass(value: string): string {
  switch (value) {
    case 'Easy':
      return 'd-easy';
    case 'Medium':
      return 'd-medium';
    case 'Hard':
      return 'd-hard';
    case 'Impossible':
      return 'd-impossible';
    default:
      return '';
  }
}

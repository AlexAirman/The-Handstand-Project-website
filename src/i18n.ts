export type Lang = 'en' | 'ru';

export type Copy = {
  catalog: string;
  title: string;
  lede: string;
  searchLabel: string;
  searchPlaceholder: string;
  type: string;
  subtype: string;
  difficulty: string;
  from: string;
  location: string;
  achieved: string;
  anyType: string;
  anySubtype: string;
  anyDifficulty: string;
  anyFrom: string;
  clear: string;
  signIn: string;
  signOut: string;
  demo: string;
  demoHint: string;
  favorites: string;
  favorite: string;
  favorited: string;
  notes: string;
  notesPlaceholder: string;
  notesEmpty: string;
  notesSaved: string;
  notesWhitespace: string;
  count: (shown: number, total: number) => string;
  noMatchTitle: string;
  noMatchBody: string;
  noFavTitle: string;
  noFavBody: string;
  signInTitle: string;
  signInBody: string;
  noVideoTitle: string;
  noVideoBody: string;
  openLink: string;
  openYouTube: string;
  notFoundTitle: string;
  notFoundBody: string;
  language: string;
  skip: string;
  removeFilter: (name: string) => string;
  footer: string;
};

const copy: Record<Lang, Copy> = {
  en: {
    catalog: 'Catalog',
    title: 'All handstands',
    lede: 'A quiet index of positions, from easy balances to the ones that stay out of reach.',
    searchLabel: 'Search by name',
    searchPlaceholder: 'Name',
    type: 'Type',
    subtype: 'Sub-type',
    difficulty: 'Difficulty',
    from: 'From',
    location: 'Location',
    achieved: 'Achieved at',
    anyType: 'Any type',
    anySubtype: 'Any sub-type',
    anyDifficulty: 'Any difficulty',
    anyFrom: 'Any source',
    clear: 'Clear filters',
    signIn: 'Sign in',
    signOut: 'Sign out',
    demo: 'Demo',
    demoHint: 'Demo session, stored in this browser',
    favorites: 'Favorites',
    favorite: 'Favorite',
    favorited: 'Favorited',
    notes: 'Notes',
    notesPlaceholder: 'A note for yourself',
    notesEmpty: 'Nothing saved yet. Notes stay in this browser.',
    notesSaved: 'Saved in this browser.',
    notesWhitespace: 'Spaces alone are not kept.',
    count: (shown, total) => `${shown} of ${total}`,
    noMatchTitle: 'No positions match',
    noMatchBody: 'Nothing in the catalog fits these filters. Clear one, or try another name.',
    noFavTitle: 'No favorites yet',
    noFavBody: 'Open a position and mark it. Favorites stay in this browser.',
    signInTitle: 'Sign in to see the rest',
    signInBody:
      'Video, location, and the date achieved stay behind a demo sign-in. Favorites and notes stay in this browser. No account or password.',
    noVideoTitle: 'No video linked',
    noVideoBody: 'This position has no recording in the catalog.',
    openLink: 'Open link',
    openYouTube: 'Open on YouTube',
    notFoundTitle: 'This position is not in the catalog',
    notFoundBody: 'The link does not match a row in the source list.',
    language: 'Language',
    skip: 'Skip to content',
    removeFilter: (name) => `Remove ${name} filter`,
    footer: 'Names are kept as written in the source list.',
  },
  ru: {
    catalog: 'Каталог',
    title: 'Все стойки на руках',
    lede: 'Спокойный указатель позиций — от простых балансов до тех, что пока не даются.',
    searchLabel: 'Поиск по названию',
    searchPlaceholder: 'Название',
    type: 'Тип',
    subtype: 'Подтип',
    difficulty: 'Сложность',
    from: 'Откуда',
    location: 'Место',
    achieved: 'Освоено',
    anyType: 'Любой тип',
    anySubtype: 'Любой подтип',
    anyDifficulty: 'Любая сложность',
    anyFrom: 'Любой источник',
    clear: 'Сбросить фильтры',
    signIn: 'Войти',
    signOut: 'Выйти',
    demo: 'Демо',
    demoHint: 'Демо-сессия, хранится в этом браузере',
    favorites: 'Избранное',
    favorite: 'В избранное',
    favorited: 'В избранном',
    notes: 'Заметки',
    notesPlaceholder: 'Заметка для себя',
    notesEmpty: 'Пока ничего не сохранено. Заметки остаются в этом браузере.',
    notesSaved: 'Сохранено в этом браузере.',
    notesWhitespace: 'Одни пробелы не сохраняются.',
    count: (shown, total) => `${shown} из ${total}`,
    noMatchTitle: 'Нет подходящих позиций',
    noMatchBody: 'В каталоге ничего не нашлось. Сбросьте фильтр или измените название.',
    noFavTitle: 'В избранном пока пусто',
    noFavBody: 'Откройте позицию и отметьте её. Избранное остаётся в этом браузере.',
    signInTitle: 'Войдите, чтобы увидеть остальное',
    signInBody:
      'Видео, место и дата освоения открываются после демо-входа. Избранное и заметки хранятся в этом браузере. Аккаунт и пароль не нужны.',
    noVideoTitle: 'Видео не указано',
    noVideoBody: 'В каталоге нет записи для этой позиции.',
    openLink: 'Открыть ссылку',
    openYouTube: 'Открыть на YouTube',
    notFoundTitle: 'Этой позиции нет в каталоге',
    notFoundBody: 'Ссылка не совпадает ни с одной строкой списка.',
    language: 'Язык',
    skip: 'К содержанию',
    removeFilter: (name) => `Убрать фильтр «${name}»`,
    footer: 'Названия оставлены как в исходном списке.',
  },
};

const values: Record<string, Record<Lang, string>> = {
  Statics: { en: 'Statics', ru: 'Статика' },
  Dynamics: { en: 'Dynamics', ru: 'Динамика' },
  Entries: { en: 'Entries', ru: 'Входы' },
  Aligned: { en: 'Aligned', ru: 'Ровная' },
  Unaligned: { en: 'Unaligned', ru: 'Неровная' },
  'One arm': { en: 'One arm', ru: 'На одной руке' },
  'Advanced surface': { en: 'Advanced surface', ru: 'Сложная опора' },
  'Push up': { en: 'Push up', ru: 'Отжимание' },
  Spinning: { en: 'Spinning', ru: 'Вращение' },
  Combined: { en: 'Combined', ru: 'Комбинация' },
  Jumps: { en: 'Jumps', ru: 'Прыжки' },
  Momentum: { en: 'Momentum', ru: 'С махом' },
  Walking: { en: 'Walking', ru: 'Ходьба' },
  Press: { en: 'Press', ru: 'Жим' },
  Easy: { en: 'Easy', ru: 'Легко' },
  Medium: { en: 'Medium', ru: 'Средне' },
  Hard: { en: 'Hard', ru: 'Сложно' },
  Impossible: { en: 'Impossible', ru: 'Невозможно' },
  Yoga: { en: 'Yoga', ru: 'Йога' },
  Calisthenics: { en: 'Calisthenics', ru: 'Калистеника' },
  Breakdance: { en: 'Breakdance', ru: 'Брейкданс' },
  Handbalancing: { en: 'Handbalancing', ru: 'Хендбаланс' },
  Gymnastics: { en: 'Gymnastics', ru: 'Гимнастика' },
  Crossfit: { en: 'Crossfit', ru: 'Кроссфит' },
};

export function copyFor(lang: Lang): Copy {
  return copy[lang];
}

/** Translate a controlled value. Names are never passed here. */
export function label(lang: Lang, value: string): string {
  if (!value) return '';
  return values[value]?.[lang] ?? value;
}

export function assertTranslated(used: string[]): void {
  const missing = [...new Set(used.filter((value) => value && !values[value]))];
  if (missing.length > 0) {
    throw new Error(`Missing translations: ${missing.join(', ')}`);
  }
}

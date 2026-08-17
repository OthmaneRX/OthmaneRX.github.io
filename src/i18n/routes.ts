/**
 * Table des routes bilingues.
 *
 * Une "clé de route" (ex. `projects`) est le nom logique d'une page ; chaque
 * langue lui associe son segment d'URL. Le sélecteur de langue s'appuie
 * là-dessus pour renvoyer vers la page ÉQUIVALENTE et non vers l'accueil.
 *
 * Pour ajouter une page : ajoute une clé ici, puis les fichiers
 * `src/pages/<segment-fr>/` et `src/pages/en/<segment-en>/`.
 */

export const LOCALES = ['fr', 'en'] as const;
export type Lang = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Lang = 'fr';

export const ROUTE_SEGMENTS = {
  home: { fr: '', en: '' },
  projects: { fr: 'projets', en: 'projects' },
  background: { fr: 'parcours', en: 'background' },
  blog: { fr: 'blog', en: 'blog' },
  contact: { fr: 'contact', en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTE_SEGMENTS;

/**
 * Construit une URL absolue interne, avec slash final (Astro génère des
 * dossiers : `/projets/index.html`).
 *
 *   path('fr', 'projects')            -> '/projets/'
 *   path('en', 'projects', 'mon-lab') -> '/en/projects/mon-lab/'
 *   path('en', 'home')                -> '/en/'
 */
export function path(lang: Lang, key: RouteKey, slug?: string): string {
  const segments: string[] = [];

  if (lang !== DEFAULT_LOCALE) segments.push(lang);

  const segment = ROUTE_SEGMENTS[key][lang];
  if (segment) segments.push(segment);

  if (slug) segments.push(slug);

  return segments.length === 0 ? '/' : `/${segments.join('/')}/`;
}

/** L'autre langue (le site en compte deux). */
export function otherLang(lang: Lang): Lang {
  return lang === 'fr' ? 'en' : 'fr';
}

/** Normalise la valeur remontée par `Astro.currentLocale`. */
export function toLang(value: string | undefined): Lang {
  return (LOCALES as readonly string[]).includes(value ?? '') ? (value as Lang) : DEFAULT_LOCALE;
}

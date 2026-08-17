import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { UI, type UIKey } from './ui';
import { DEFAULT_LOCALE, otherLang, type Lang } from './routes';

/** Un champ traduit dans les fichiers JSON de `src/data/`. */
export type Bilingue<T = string> = { fr: T; en: T };

/** Choisit la bonne langue dans un champ bilingue. */
export function pick<T>(value: Bilingue<T>, lang: Lang): T {
  return value[lang];
}

/**
 * Traducteur de l'interface.
 *
 *   const t = useT(lang);
 *   t('nav.projects')  ->  'Projets'
 */
export function useT(lang: Lang) {
  return (key: UIKey): string => UI[lang][key] ?? UI[DEFAULT_LOCALE][key];
}

/* --------------------------------------------------------------------------
 * CONTENU
 * ----------------------------------------------------------------------- */

/** Les collections rangées en `<collection>/<langue>/<slug>.md`. */
export type BilingualCollection =
  | 'projects'
  | 'experiences'
  | 'education'
  | 'certifications'
  | 'posts';

/**
 * Slug d'une entrée, sans son préfixe de langue.
 *
 *   'fr/lab-same-origin-policy'  ->  'lab-same-origin-policy'
 *
 * Le slug est volontairement identique en FR et EN : c'est ce qui permet au
 * sélecteur de langue de basculer sur la traduction de la MÊME fiche.
 */
export function slugOf(entry: { id: string }): string {
  const separateur = entry.id.indexOf('/');
  return separateur === -1 ? entry.id : entry.id.slice(separateur + 1);
}

/**
 * Toutes les entrées d'une collection pour une langue donnée.
 *
 * Les entrées sont renvoyées telles quelles (pas de copie) : `render()` a
 * besoin de l'objet d'origine pour retrouver le contenu compilé.
 */
export async function getLocalized<C extends BilingualCollection>(
  collection: C,
  lang: Lang,
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection);
  return entries.filter((entry) => entry.id.startsWith(`${lang}/`)) as CollectionEntry<C>[];
}

/** Une entrée précise, par sa langue et son slug. */
export async function getLocalizedEntry<C extends BilingualCollection>(
  collection: C,
  lang: Lang,
  slug: string,
): Promise<CollectionEntry<C> | undefined> {
  return getEntry(collection as never, `${lang}/${slug}`) as Promise<
    CollectionEntry<C> | undefined
  >;
}

/** L'entrée existe-t-elle aussi dans l'autre langue ? */
export async function hasTranslation<C extends BilingualCollection>(
  collection: C,
  lang: Lang,
  slug: string,
): Promise<boolean> {
  return Boolean(await getLocalizedEntry(collection, otherLang(lang), slug));
}

/* --------------------------------------------------------------------------
 * DATES
 * ----------------------------------------------------------------------- */

const LOCALE_TAG: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB' };

/** '2024-09' -> 'sept. 2024' / 'Sep 2024' */
export function formatMonth(value: string, lang: Lang): string {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year!, (month ?? 1) - 1, 1));

  return new Intl.DateTimeFormat(LOCALE_TAG[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** '2024-09' + null -> 'sept. 2024 — Aujourd’hui' */
export function formatRange(debut: string, fin: string | null | undefined, lang: Lang): string {
  const t = useT(lang);
  const finTexte = fin ? formatMonth(fin, lang) : t('common.present');
  return `${formatMonth(debut, lang)} — ${finTexte}`;
}

/**
 * Période d'un diplôme, en années.
 *
 * Une même année de début et de fin (le bac, par exemple) s'affiche « 2022 »
 * plutôt que « 2022 — 2022 ».
 */
export function formatYearRange(debut: string, fin: string): string {
  const anneeDebut = debut.slice(0, 4);
  const anneeFin = fin.slice(0, 4);
  return anneeDebut === anneeFin ? anneeDebut : `${anneeDebut} — ${anneeFin}`;
}

/** Date complète, pour les articles de blog. */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(LOCALE_TAG[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Attribut `datetime` d'un <time> : AAAA-MM-JJ. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Estimation de la durée de lecture, à ~200 mots/minute. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/**
 * Libellés des valeurs fermées définies dans `src/content.config.ts`.
 *
 * Les fichiers Markdown stockent une clé stable (`cybersecurite`) et c'est ici
 * qu'on décide comment elle s'affiche dans chaque langue. Changer un libellé
 * ne demande donc pas de toucher au contenu.
 */
import type { Lang } from './routes';
import type { Bilingue } from './utils';

export const CATEGORIES_PROJET = {
  cryptographie: { fr: 'Cryptographie & PKI', en: 'Cryptography & PKI' },
  cybersecurite: { fr: 'Cybersécurité', en: 'Cybersecurity' },
  devops: { fr: 'DevOps', en: 'DevOps' },
  reseau: { fr: 'Réseau', en: 'Networking' },
  web: { fr: 'Web', en: 'Web' },
} as const satisfies Record<string, Bilingue>;

export type CategorieProjet = keyof typeof CATEGORIES_PROJET;

export const TYPES_EXPERIENCE = {
  alternance: { fr: 'Alternance', en: 'Apprenticeship' },
  stage: { fr: 'Stage', en: 'Internship' },
  cdi: { fr: 'CDI', en: 'Full-time' },
  associatif: { fr: 'Associatif', en: 'Volunteering' },
  autre: { fr: 'Autre', en: 'Other' },
} as const satisfies Record<string, Bilingue>;

export type TypeExperience = keyof typeof TYPES_EXPERIENCE;

export function labelCategorie(categorie: CategorieProjet, lang: Lang): string {
  return CATEGORIES_PROJET[categorie][lang];
}

export function labelTypeExperience(type: TypeExperience, lang: Lang): string {
  return TYPES_EXPERIENCE[type][lang];
}

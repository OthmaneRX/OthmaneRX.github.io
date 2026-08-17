/**
 * Noms d'icônes disponibles dans `Icon.astro`.
 *
 * Ce type vit dans un fichier `.ts` séparé plutôt que dans le composant :
 * les autres composants peuvent l'importer sans dépendre du rendu Astro.
 */
export type IconName =
  | 'sun'
  | 'moon'
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'download'
  | 'arrow-right'
  | 'arrow-left'
  | 'external'
  | 'menu'
  | 'close'
  | 'rss'
  | 'map-pin'
  | 'check'
  | 'clock'
  | 'globe';

/** Icônes de marque : tracé plein, sans contour. */
export const SOLID_ICONS = new Set<IconName>(['github', 'linkedin']);

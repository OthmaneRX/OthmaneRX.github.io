# Portfolio — Othmane TAIRECH

Site personnel bilingue (FR / EN), construit avec [Astro](https://astro.build) et
[Tailwind CSS](https://tailwindcss.com), publié automatiquement sur GitHub Pages.

**En ligne :** https://othmanerx.github.io
**Administration :** https://othmanerx.github.io/admin/

---

## Démarrage rapide

```bash
npm install     # une seule fois
npm run dev     # http://localhost:4321
```

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur local avec rechargement automatique |
| `npm run build` | Construit le site final dans `dist/` |
| `npm run preview` | Sert `dist/` exactement comme le fera GitHub Pages |
| `npm run check` | Vérifie les types et la validité du contenu |

---

## Modifier le contenu

Deux façons, au choix — elles écrivent les mêmes fichiers.

### 1. Avec l'interface visuelle (recommandé)

Formulaires, aperçu, glisser-déposer d'images. Voir **[docs/ADMIN.md](docs/ADMIN.md)**.

### 2. Directement dans les fichiers

Tout le contenu vit dans deux dossiers, et nulle part ailleurs :

```
src/data/          Profil, compétences, options du site   (fichiers JSON)
src/content/       Projets, expériences, diplômes, …      (fichiers Markdown)
```

Pour **ajouter un projet**, crée deux fichiers avec le *même nom* :

```
src/content/projects/fr/mon-nouveau-projet.md
src/content/projects/en/mon-nouveau-projet.md
```

```markdown
---
titre: Mon nouveau projet
resume: Une ou deux phrases qui donnent envie de cliquer.
periode: '2026'
categorie: cybersecurite # cybersecurite | devops | reseau | web
technos: [Python, Docker]
misEnAvant: true # remonte le projet sur la page d'accueil
ordre: 5 # plus petit = plus haut dans la liste
---

Le contenu de la page, en Markdown.
```

Le fichier apparaît immédiatement sur `/projets/` **et** `/en/projects/` : aucune
autre modification n'est nécessaire.

> Le nom de fichier doit être **identique** en `fr/` et `en/`. C'est ce qui permet au
> sélecteur de langue de basculer sur la traduction de la même fiche.

### Champs disponibles

La liste exacte des champs de chaque type de contenu est dans
[`src/content.config.ts`](src/content.config.ts), avec un commentaire par champ.
Si tu écris un champ inconnu ou du mauvais type, `npm run build` s'arrête avec un
message précis — c'est volontaire, ça évite de publier une page cassée.

---

## Structure du projet

```
.github/workflows/deploy.yml   Publication automatique à chaque push
public/
  admin/                       L'interface d'administration
  cv/                          Le CV téléchargeable
  uploads/                     Images déposées depuis l'admin
src/
  content.config.ts            Les champs autorisés pour chaque contenu
  content/                     ← LE CONTENU (Markdown, fr/ et en/)
  data/                        ← LE CONTENU (JSON : profil, compétences, réglages)
  i18n/                        Textes de l'interface, routes bilingues, utilitaires
  styles/global.css            ← LES COULEURS ET LES POLICES
  components/                  Briques réutilisables
  components/pages/            Une par page, partagée entre FR et EN
  layouts/BaseLayout.astro     En-tête, pied de page, balises SEO
  pages/                       Routes (FR à la racine, EN sous /en/)
docs/                          Guides d'administration et de déploiement
```

**Le principe :** les fichiers de `src/pages/` ne font que 3 lignes. Toute la logique
d'une page vit dans `src/components/pages/`, appelée une fois en français et une fois
en anglais. Il n'y a donc jamais de code à modifier en double.

---

## Changer l'apparence

Toutes les couleurs sont définies **en un seul endroit** :
[`src/styles/global.css`](src/styles/global.css), en haut du fichier.

```css
html.dark {
  --app-bg: #0b1220; /* fond */
  --app-accent: #2dd4bf; /* couleur d'accent (teal) */
  ...
}
```

Modifie une valeur, tout le site suit. Les thèmes clair et sombre sont définis
séparément ; le site démarre en sombre et mémorise le choix du visiteur.

---

## Masquer une section

Dans [`src/data/site.json`](src/data/site.json) (ou depuis l'admin, *Réglages →
Options du site*) :

```json
"sections": {
  "blog": false
}
```

La rubrique disparaît de la navigation et de la page d'accueil, sans rien supprimer.

---

## Publier

```bash
git add -A
git commit -m "Ajout d'un projet"
git push
```

GitHub Actions reconstruit et publie le site en une minute environ. Le détail de la
mise en place est dans **[docs/DEPLOY.md](docs/DEPLOY.md)**.

---

## À finir de configurer

Trois points nécessitent tes identifiants personnels — chacun est documenté :

| Quoi | Où | Sans ça |
| --- | --- | --- |
| Dépôt GitHub + activation de Pages | [docs/DEPLOY.md](docs/DEPLOY.md) | Le site n'est pas en ligne |
| Connexion à l'admin en ligne | [docs/ADMIN.md](docs/ADMIN.md) | L'admin ne marche qu'en local |
| Clé Web3Forms | [docs/ADMIN.md](docs/ADMIN.md) | Le formulaire de contact renvoie vers l'e-mail |

---

## Contenu à revoir

Le site a été pré-rempli à partir de `CV_Cybersecurity.pdf`. Deux points méritent
ton attention :

- **Les projets** — ton CV ne contient pas de section projets. Les fiches actuelles
  reprennent tes labs (Same-Origin Policy, supply chain Kubernetes, MITRE ATT&CK) et
  RapidoCine. Elles sont volontairement courtes : c'est la section à enrichir en
  premier, et celle que les recruteurs lisent le plus.
- **L'article de blog** — c'est un premier jet écrit à partir de ta présentation de
  CV. Relis-le et signe-le, ou supprime-le depuis l'admin.

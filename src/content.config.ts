import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * SCHÉMAS DE CONTENU
 *
 * Chaque collection décrit la forme attendue des fichiers Markdown.
 * Si un champ manque ou a le mauvais type, `npm run build` échoue avec un
 * message précis — plutôt que d'afficher une page cassée en production.
 *
 * Organisation sur le disque : `src/content/<collection>/<langue>/<slug>.md`
 * Le même `<slug>` dans `fr/` et `en/` = deux versions de la même entrée.
 */

/** Mois au format AAAA-MM : trie correctement en tant que texte. */
const mois = z
  .string()
  .regex(/^\d{4}-\d{2}$/, 'Format attendu : AAAA-MM (exemple : 2024-09)');

/**
 * Mois facultatif.
 *
 * L'admin écrit une chaîne vide plutôt que d'omettre un champ laissé blanc :
 * on la ramène à `null` pour que le reste du code n'ait qu'un cas à gérer.
 */
const moisFacultatif = z
  .union([mois, z.literal(''), z.null()])
  .default(null)
  .transform((valeur) => (valeur ? valeur : null));

/** Fabrique un loader pour une collection bilingue. */
const bilingue = (dossier: string) =>
  glob({ pattern: '**/[^_]*.md', base: `./src/content/${dossier}` });

const projects = defineCollection({
  loader: bilingue('projects'),
  schema: z.object({
    titre: z.string(),
    /** Une à deux phrases : sert de résumé sur les cartes et en meta description. */
    resume: z.string(),
    /** Texte libre affiché tel quel : « 2025 », « 2024 – 2025 », « En cours »… */
    periode: z.string(),
    categorie: z.enum(['cryptographie', 'cybersecurite', 'devops', 'reseau', 'web']),
    technos: z.array(z.string()).default([]),
    /** Chemin public déposé par l'admin, ex. /uploads/mon-projet.png */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    liens: z
      .object({
        repo: z.string().optional(),
        demo: z.string().optional(),
      })
      .default({}),
    /** Remonte le projet sur la page d'accueil. */
    misEnAvant: z.boolean().default(false),
    /** Plus le nombre est petit, plus le projet apparaît tôt. */
    ordre: z.number().default(100),
    brouillon: z.boolean().default(false),
  }),
});

const experiences = defineCollection({
  loader: bilingue('experiences'),
  schema: z.object({
    poste: z.string(),
    organisation: z.string(),
    lieu: z.string().optional(),
    debut: mois,
    /** Laisser vide pour « Aujourd'hui ». */
    fin: moisFacultatif,
    type: z.enum(['alternance', 'stage', 'cdi', 'associatif', 'autre']),
    technos: z.array(z.string()).default([]),
    url: z.string().optional(),
    /**
     * Force la position dans la liste (plus petit = plus haut).
     * Deux expériences en cours ne se départagent pas par la date : ce champ
     * permet de mettre l'expérience principale en tête.
     */
    ordre: z.number().default(100),
  }),
});

const education = defineCollection({
  loader: bilingue('education'),
  schema: z.object({
    diplome: z.string(),
    etablissement: z.string(),
    lieu: z.string().optional(),
    debut: mois,
    fin: mois,
    /** « Mention Très Bien », « Major de promotion »… */
    mention: z.string().optional(),
    enseignements: z.array(z.string()).default([]),
    /** Diplôme en cours d'obtention : affiche « prévu ». */
    enCours: z.boolean().default(false),
  }),
});

const certifications = defineCollection({
  loader: bilingue('certifications'),
  schema: z.object({
    nom: z.string(),
    organisme: z.string(),
    date: moisFacultatif,
    /** « en-cours » assume les compétences en préparation, sans les survendre. */
    statut: z.enum(['obtenue', 'en-cours']).default('obtenue'),
    /** Lien de vérification ou page du programme. */
    url: z.string().optional(),
    ordre: z.number().default(100),
  }),
});

const posts = defineCollection({
  loader: bilingue('posts'),
  schema: z.object({
    titre: z.string(),
    resume: z.string(),
    date: z.coerce.date(),
    maj: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Un brouillon reste sur le disque mais n'est jamais publié. */
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { projects, experiences, education, certifications, posts };

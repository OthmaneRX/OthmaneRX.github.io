/**
 * Tous les textes de l'interface (boutons, titres de section, libellés).
 *
 * Le contenu éditorial, lui, vit dans `src/content/` et `src/data/` et
 * s'édite depuis l'admin. Ici, ce sont les mots du "châssis" du site :
 * tu n'y touches que si tu renommes une section.
 */

export const UI = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.background': 'Parcours',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer le menu',
    'nav.skipToContent': 'Aller au contenu principal',

    // Thème & langue
    'theme.toggle': 'Basculer entre thème clair et sombre',
    'lang.switch': 'Switch to English',
    'lang.label': 'Langue',

    // Accueil
    'home.cta.projects': 'Voir mes projets',
    'home.cta.cv': 'Télécharger le CV',
    'home.featured.title': 'Projets mis en avant',
    'home.featured.all': 'Tous les projets',
    'home.skills.title': 'Compétences',
    'home.skills.all': 'Voir le parcours complet',
    'home.timeline.title': 'En bref',
    'home.contact.title': 'Travaillons ensemble',
    'home.contact.body':
      'Je cherche une alternance en cybersécurité pour ma dernière année d’école d’ingénieur. Une question, une opportunité, ou juste envie d’échanger ? Écris-moi.',
    'home.contact.cta': 'Me contacter',

    // Projets
    'projects.title': 'Projets',
    'projects.subtitle': 'Labs, études et réalisations techniques.',
    'projects.filter.all': 'Tout',
    'projects.filter.label': 'Filtrer par catégorie',
    'projects.empty': 'Aucun projet dans cette catégorie pour l’instant.',
    'projects.readMore': 'Lire la suite',
    'projects.repo': 'Code source',
    'projects.demo': 'Démo',
    'projects.stack': 'Technologies',
    'projects.prev': 'Projet précédent',
    'projects.next': 'Projet suivant',
    'projects.back': 'Tous les projets',

    // Parcours
    'background.title': 'Parcours',
    'background.subtitle': 'Expérience, formation, certifications et compétences.',
    'background.experience': 'Expérience professionnelle',
    'background.education': 'Formation',
    'background.certifications': 'Certifications',
    'background.skills': 'Compétences',
    'background.languages': 'Langues',
    'background.interests': 'Centres d’intérêt',
    'background.courses': 'Enseignements principaux',
    'background.cta.cv': 'Télécharger le CV (PDF)',
    'background.status.done': 'Obtenue',
    'background.status.inProgress': 'En cours',
    'background.credential': 'Voir la certification',

    // Blog
    'blog.title': 'Blog',
    'blog.subtitle': 'Notes de veille, retours de lab et apprentissages.',
    'blog.empty': 'Aucun article publié pour le moment.',
    'blog.filter.all': 'Tous les tags',
    'blog.readingTime': 'min de lecture',
    'blog.back': 'Tous les articles',
    'blog.publishedOn': 'Publié le',
    'blog.updatedOn': 'Mis à jour le',
    'blog.toc': 'Sommaire',
    'blog.rss': 'Flux RSS',

    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Le plus simple reste l’e-mail — je réponds sous 48 h.',
    'contact.form.name': 'Nom',
    'contact.form.email': 'E-mail',
    'contact.form.subject': 'Sujet',
    'contact.form.message': 'Message',
    'contact.form.send': 'Envoyer le message',
    'contact.form.sending': 'Envoi en cours…',
    'contact.form.success': 'Message envoyé. Merci, je reviens vers toi rapidement.',
    'contact.form.error': 'L’envoi a échoué. Écris-moi directement par e-mail :',
    'contact.form.required': 'Champ obligatoire',
    'contact.direct': 'En direct',
    'contact.setupNotice':
      'Le formulaire n’est pas encore activé (clé Web3Forms manquante). En attendant, utilise l’e-mail ci-dessous.',

    // Divers
    'common.present': 'Aujourd’hui',
    'common.readMore': 'En savoir plus',
    'common.externalLink': '(nouvel onglet)',
    'common.backToTop': 'Haut de page',
    'footer.builtWith': 'Construit avec Astro et Tailwind CSS.',
    'footer.sourceCode': 'Code source du site',
    'error.404.title': 'Page introuvable',
    'error.404.body': 'Ce lien ne mène nulle part. Il a peut-être changé, ou n’a jamais existé.',
    'error.404.cta': 'Retour à l’accueil',
  },

  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'nav.skipToContent': 'Skip to main content',

    // Theme & language
    'theme.toggle': 'Toggle light and dark theme',
    'lang.switch': 'Passer en français',
    'lang.label': 'Language',

    // Home
    'home.cta.projects': 'View my projects',
    'home.cta.cv': 'Download résumé',
    'home.featured.title': 'Featured projects',
    'home.featured.all': 'All projects',
    'home.skills.title': 'Skills',
    'home.skills.all': 'See full background',
    'home.timeline.title': 'At a glance',
    'home.contact.title': 'Let’s work together',
    'home.contact.body':
      'I’m looking for a cybersecurity apprenticeship for my final year of engineering school. A question, an opportunity, or just want to chat? Drop me a line.',
    'home.contact.cta': 'Get in touch',

    // Projects
    'projects.title': 'Projects',
    'projects.subtitle': 'Labs, research and technical work.',
    'projects.filter.all': 'All',
    'projects.filter.label': 'Filter by category',
    'projects.empty': 'No project in this category yet.',
    'projects.readMore': 'Read more',
    'projects.repo': 'Source code',
    'projects.demo': 'Live demo',
    'projects.stack': 'Tech stack',
    'projects.prev': 'Previous project',
    'projects.next': 'Next project',
    'projects.back': 'All projects',

    // Background
    'background.title': 'Background',
    'background.subtitle': 'Experience, education, certifications and skills.',
    'background.experience': 'Professional experience',
    'background.education': 'Education',
    'background.certifications': 'Certifications',
    'background.skills': 'Skills',
    'background.languages': 'Languages',
    'background.interests': 'Interests',
    'background.courses': 'Core coursework',
    'background.cta.cv': 'Download résumé (PDF)',
    'background.status.done': 'Completed',
    'background.status.inProgress': 'In progress',
    'background.credential': 'View credential',

    // Blog
    'blog.title': 'Blog',
    'blog.subtitle': 'Research notes, lab write-ups and things I learn.',
    'blog.empty': 'No posts published yet.',
    'blog.filter.all': 'All tags',
    'blog.readingTime': 'min read',
    'blog.back': 'All posts',
    'blog.publishedOn': 'Published on',
    'blog.updatedOn': 'Updated on',
    'blog.toc': 'Contents',
    'blog.rss': 'RSS feed',

    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Email works best — I reply within 48 hours.',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send message',
    'contact.form.sending': 'Sending…',
    'contact.form.success': 'Message sent. Thanks — I’ll get back to you shortly.',
    'contact.form.error': 'Sending failed. Please email me directly:',
    'contact.form.required': 'Required field',
    'contact.direct': 'Direct',
    'contact.setupNotice':
      'The form is not active yet (missing Web3Forms key). In the meantime, use the email below.',

    // Misc
    'common.present': 'Present',
    'common.readMore': 'Learn more',
    'common.externalLink': '(opens in a new tab)',
    'common.backToTop': 'Back to top',
    'footer.builtWith': 'Built with Astro and Tailwind CSS.',
    'footer.sourceCode': 'Site source code',
    'error.404.title': 'Page not found',
    'error.404.body': 'This link leads nowhere. It may have moved, or never existed.',
    'error.404.cta': 'Back to home',
  },
} as const;

export type UIKey = keyof (typeof UI)['fr'];

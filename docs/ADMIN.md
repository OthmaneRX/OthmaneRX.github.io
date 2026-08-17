# Utiliser l'interface d'administration

L'admin te permet d'ajouter un projet, une expérience, un diplôme, une certification
ou un article **sans toucher au code** : des formulaires, un éditeur de texte riche,
et le glisser-déposer pour les images.

Elle s'utilise de deux façons. Les deux écrivent exactement les mêmes fichiers.

---

## 1. En local (aucune configuration)

C'est le mode le plus simple, et il fonctionne déjà.

```bash
npm run dev
```

Puis ouvre **http://localhost:4321/admin/index.html** dans **Edge** ou **Chrome**.

> ⚠️ Le `/index.html` est nécessaire *en local uniquement* : le serveur de
> développement d'Astro ne devine pas les index de dossier. En ligne, l'adresse est
> simplement `/admin/`.

Puis :

1. Clique sur **« Travailler avec un dépôt local »**
2. Sélectionne le dossier `portfolio` quand le navigateur le demande
3. Autorise l'accès en écriture

L'éditeur écrit alors directement sur ton disque. Quand tu as fini :

```bash
git add -A
git commit -m "Mise à jour du contenu"
git push
```

**Pourquoi Edge ou Chrome ?** Ce mode utilise l'API *File System Access*, que Firefox
et Safari ne prennent pas encore en charge.

---

## 2. En ligne, depuis n'importe où (mobile compris)

Adresse : **https://othmanerx.github.io/admin/**

Chaque enregistrement crée un commit sur `main`, GitHub Actions reconstruit le site,
et la modification est visible une minute plus tard.

Il faut d'abord activer une méthode de connexion. Il y en a deux.

### Option A — Jeton d'accès personnel (5 minutes)

La plus rapide. Aucun service tiers à déployer.

1. Va sur https://github.com/settings/tokens?type=beta
2. **Generate new token** → *Fine-grained personal access token*
3. Remplis :
   - **Token name** : `portfolio-cms`
   - **Expiration** : la durée qui te convient (à renouveler ensuite)
   - **Repository access** : *Only select repositories* → `OthmaneRX.github.io`
   - **Permissions → Repository permissions → Contents** : **Read and write**
4. **Generate token**, puis **copie-le immédiatement** (il ne sera plus jamais affiché)
5. Sur `/admin/`, clique **« Se connecter avec un jeton d'accès »** et colle-le

> 🔒 Ce jeton donne le droit d'écrire dans ce dépôt. Ne le partage pas, ne le colle
> nulle part ailleurs. S'il fuite, révoque-le depuis la même page GitHub.

**Limite :** le jeton expire à la date choisie ; il faudra en générer un nouveau.

### Option B — Connexion « Se connecter avec GitHub » (15 minutes, une seule fois)

Plus confortable à l'usage : un vrai bouton de connexion GitHub, rien à renouveler.
Cela demande un petit service d'authentification, gratuit, hébergé chez Cloudflare.

**1. Déployer le worker**

- Crée un compte gratuit sur https://dash.cloudflare.com
- Va sur https://github.com/sveltia/sveltia-cms-auth et suis le bouton
  *Deploy to Cloudflare Workers*
- Note l'adresse obtenue, du type `https://sveltia-cms-auth.TON-COMPTE.workers.dev`

**2. Créer l'application OAuth GitHub**

- https://github.com/settings/developers → **OAuth Apps** → **New OAuth App**
- **Application name** : `Portfolio CMS`
- **Homepage URL** : `https://othmanerx.github.io`
- **Authorization callback URL** : l'adresse du worker suivie de `/callback`
  → `https://sveltia-cms-auth.TON-COMPTE.workers.dev/callback`
- **Register application**
- Note le **Client ID**, puis **Generate a new client secret** et note le secret

**3. Donner les clés au worker**

Dans le tableau de bord Cloudflare → ton worker → **Settings** → **Variables and
Secrets**, ajoute trois secrets :

| Nom | Valeur |
| --- | --- |
| `GITHUB_CLIENT_ID` | le Client ID de l'étape 2 |
| `GITHUB_CLIENT_SECRET` | le secret de l'étape 2 |
| `ALLOWED_DOMAINS` | `othmanerx.github.io` |

**4. Brancher l'admin**

Dans [`public/admin/config.yml`](../public/admin/config.yml), décommente la ligne
`base_url` et mets-y l'adresse de ton worker :

```yaml
backend:
  name: github
  repo: OthmaneRX/OthmaneRX.github.io
  branch: main
  base_url: https://sveltia-cms-auth.TON-COMPTE.workers.dev
```

Puis `git commit` et `git push`. Le bouton **« Se connecter avec GitHub »** fonctionne.

---

## Ce que tu peux modifier

| Rubrique | Ce qu'elle contient |
| --- | --- |
| **Réglages → Profil** | Nom, titre, accroche, photo, e-mail, liens, CV PDF, statut de recherche |
| **Réglages → Compétences** | Groupes de compétences et leur niveau, langues, centres d'intérêt |
| **Réglages → Options du site** | Titre et description pour Google, sections visibles, clé du formulaire |
| **Projets** | Une fiche par projet, avec catégorie, technos, liens et contenu libre |
| **Expériences** | Postes, alternances, engagements associatifs |
| **Formation** | Diplômes et parcours académique |
| **Certifications** | Obtenues ou en préparation |
| **Articles** | Le blog |

### Les deux onglets de langue

Les champs de **texte** ont un onglet `fr` et un onglet `en` : il faut les remplir
tous les deux.

Les champs **techniques** (dates, technos, liens, images, ordre d'affichage) ne sont
saisis **qu'une fois** — ils sont automatiquement recopiés dans l'autre langue.

### Les champs utiles à connaître

- **Mettre en avant** — affiche le projet sur la page d'accueil (les 3 premiers)
- **Ordre d'affichage** — plus le nombre est petit, plus l'élément apparaît haut
- **Brouillon** — le contenu est conservé mais jamais publié
- **Sections visibles** (dans *Options du site*) — masque une rubrique entière du site

---

## Activer le formulaire de contact

Sans clé, le formulaire affiche un message et renvoie vers ton adresse e-mail.
Pour l'activer :

1. Va sur https://web3forms.com
2. Saisis `othmane.tairech@gmail.com` → tu reçois une **Access Key** par e-mail
3. Colle-la dans l'admin : **Réglages → Options du site → Clé d'accès Web3Forms**

C'est gratuit, sans compte à créer, et les messages arrivent directement dans ta
boîte mail.

---

## En cas de problème

**L'admin affiche une erreur de configuration**
Le fichier `public/admin/config.yml` contient une erreur de syntaxe YAML. L'indentation
compte : deux espaces par niveau, jamais de tabulation.

**J'ai ajouté un champ dans l'admin et le site ne construit plus**
Normal : chaque champ doit aussi être déclaré dans
[`src/content.config.ts`](../src/content.config.ts). Le message d'erreur de
`npm run build` indique exactement le champ en cause.

**« Travailler avec un dépôt local » n'apparaît pas**
Tu n'es pas sur un navigateur Chromium. Utilise Edge ou Chrome.

**L'interface d'administration ne se charge plus du tout**
Sveltia CMS est encore en version 0.x et évolue vite. Le projet lit le format de
configuration de Decap CMS : en dernier recours, remplace la ligne `<script>` de
[`public/admin/index.html`](../public/admin/index.html) par celle de Decap, indiquée
en commentaire juste au-dessus. La configuration, elle, reste valable.

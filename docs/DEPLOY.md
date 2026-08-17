# Mettre le site en ligne

Le site se publie sur **GitHub Pages**, gratuitement. Une fois ces étapes faites,
chaque `git push` republie le site automatiquement — tu n'y reviendras plus.

---

## 1. Créer le dépôt

Le nom du dépôt doit être **exactement** `OthmaneRX.github.io`. C'est ce qui place le
site à la racine du domaine (`othmanerx.github.io`) plutôt que dans un sous-dossier,
et évite tous les problèmes de chemins d'images et de liens.

1. Va sur https://github.com/new
2. **Repository name** : `OthmaneRX.github.io`
3. **Public** (obligatoire pour GitHub Pages sur un compte gratuit)
4. **Ne coche rien** (pas de README, pas de .gitignore, pas de licence) — le dépôt
   local en contient déjà
5. **Create repository**

---

## 2. Envoyer le code

Depuis le dossier `portfolio` :

```bash
git remote add origin https://github.com/OthmaneRX/OthmaneRX.github.io.git
git branch -M main
git push -u origin main
```

Si Git demande un mot de passe, ce n'est pas celui de ton compte GitHub mais un
**jeton d'accès personnel** : https://github.com/settings/tokens

---

## 3. Activer GitHub Pages

1. Sur le dépôt → **Settings** → **Pages** (menu de gauche)
2. **Build and deployment → Source** : choisis **GitHub Actions**

C'est tout. Ne choisis pas « Deploy from a branch » : le site a besoin d'être
construit, pas juste servi.

---

## 4. Vérifier

- Onglet **Actions** du dépôt → le workflow « Déploiement GitHub Pages » doit passer
  au vert (environ une minute)
- Le site est alors en ligne : **https://othmanerx.github.io**

Le workflow lance `npm run check` avant de construire. Si un contenu est invalide, le
déploiement s'arrête **avant** de publier : le site en ligne reste dans son dernier
état correct.

---

## Utiliser un nom de domaine personnel

Si tu achètes un domaine (par exemple `othmane-tairech.fr`) :

**1.** Chez ton hébergeur de domaine, crée ces enregistrements DNS :

| Type | Nom | Valeur |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `othmanerx.github.io.` |

**2.** Crée le fichier `public/CNAME` contenant uniquement ton domaine :

```
othmane-tairech.fr
```

**3.** Remplace l'ancienne adresse par la nouvelle à ces trois endroits :

| Fichier | Ligne |
| --- | --- |
| `astro.config.mjs` | `site: 'https://…'` |
| `src/data/site.json` | `"url": "https://…"` |
| `public/robots.txt` | `Sitemap: https://…` |

**4.** Sur GitHub → **Settings → Pages → Custom domain**, saisis le domaine et coche
**Enforce HTTPS** (disponible quelques minutes après la validation DNS).

Si tu utilises l'admin en ligne, pense aussi à mettre à jour `ALLOWED_DOMAINS` dans
le worker Cloudflare et l'URL de l'application OAuth (voir [ADMIN.md](ADMIN.md)).

---

## Diagnostic

**Le workflow échoue sur `npm run check`**
Un contenu ne respecte pas son schéma. Lance `npm run check` en local : le message
indique le fichier et le champ fautifs.

**Le workflow échoue avec « Pages site not found »**
L'étape 3 n'a pas été faite, ou « Deploy from a branch » est encore sélectionné.

**Le site est en ligne mais sans styles**
L'adresse dans `astro.config.mjs` ne correspond pas à l'adresse réelle du site.

**Une modification n'apparaît pas**
Regarde l'onglet **Actions** : le déploiement est peut-être encore en cours, ou en
échec. Sinon, force le rafraîchissement du navigateur (`Ctrl + F5`).

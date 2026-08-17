---
titre: Lab — Same-Origin Policy et sécurité navigateur
resume: Exploitation pratique des règles cross-origin pour mesurer ce que le navigateur autorise vraiment, et où les implémentations divergent.
periode: '2025'
categorie: cybersecurite
technos:
  - Sécurité web
  - JavaScript
  - HTTP
  - Linux
misEnAvant: true
ordre: 10
---

La **Same-Origin Policy** (SOP) est la frontière de sécurité la plus importante du navigateur, et aussi
l'une des plus mal comprises : elle ne bloque pas tout de la même façon selon qu'on parle de *lecture*,
d'*écriture* ou de *navigation*.

## Ce que j'ai fait

- Mise en place d'un environnement de lab avec plusieurs origines contrôlées.
- Test systématique des trois grandes catégories d'interaction cross-origin : **lecture** (accès au DOM,
  réponses XHR), **écriture** (envoi de requêtes, formulaires) et **navigation** (redirections,
  `window.open`).
- Comparaison du comportement obtenu entre plusieurs navigateurs, pour mettre en évidence les écarts
  d'implémentation.
- Portage de l'environnement de lab de **Linux vers Windows**, ce qui a demandé de rejouer la chaîne de
  configuration réseau et de certificats.

## Ce que j'en retiens

Le point clé, c'est que « bloqué par la SOP » ne veut pas dire « la requête n'est pas partie ». Une
requête cross-origin en écriture part bel et bien : c'est seulement la **lecture de la réponse** qui est
refusée. C'est exactement l'écart qui rend les attaques de type CSRF possibles, et c'est ce qui justifie
des protections dédiées plutôt que de faire confiance à la SOP seule.

---
titre: Ce que l'exploitation m'a appris avant la sécurité
resume: Un an à opérer des infrastructures Kubernetes change la façon de lire un rapport de vulnérabilité. Retour sur ce que le DevOps apporte à un profil cyber.
date: 2026-08-17
tags:
  - Cybersécurité
  - DevOps
  - Kubernetes
brouillon: false
---

Je suis arrivé dans l'exploitation par la porte du DevOps, pas par celle de la sécurité. Un an plus tard,
je pense que c'est l'ordre le plus utile — et pas seulement pour moi.

## Une vulnérabilité n'est pas un risque

La première chose que l'exploitation apprend, c'est l'écart entre un scanner et la réalité. Un rapport
qui remonte trois cents CVE sur un cluster ne dit rien tant qu'on ne sait pas :

- quelles images tournent **réellement** en production, et depuis quand ;
- si le composant vulnérable est atteignable depuis l'extérieur, ou enterré derrière trois couches ;
- ce qu'il en coûte de le mettre à jour, et ce que ça casse.

C'est exactement ce que formalisent les **SBOM** et le format **VEX** : séparer « la vulnérabilité est
présente » de « la vulnérabilité est exploitable ici ». Sans cette distinction, une équipe sécurité
produit du bruit et perd la confiance des équipes qui déploient.

## Les logs existent déjà — encore faut-il savoir lesquels

Quand on opère une plateforme, on passe beaucoup de temps dans la télémétrie : métriques, traces,
journaux d'API server, événements du cluster.

```bash
# Qui a modifié ce déploiement, et quand ?
kubectl get events --field-selector involvedObject.name=mon-app \
  --sort-by=.lastTimestamp
```

Cette habitude se transpose directement à la détection. Lire la matrice **MITRE ATT&CK** avec un réflexe
d'exploitant, ça revient à se poser la même question technique par technique :

> Est-ce que cette action laisse une trace dans ce que nous journalisons déjà ? Si non, qu'est-ce qu'il
> faudrait activer — et à quel coût ?

## La chaîne de déploiement est une surface d'attaque

Le dernier point est le plus contre-intuitif quand on découvre la sécurité par la théorie. On imagine
l'attaquant en face du pare-feu de production. Or SolarWinds, Log4j et la backdoor XZ racontent tous la
même histoire : le maillon faible était **en amont** — un serveur de build, une dépendance transitive, un
compte mainteneur.

Quand on a soi-même écrit des pipelines CI/CD, on voit tout de suite où sont les secrets, qui peut
déclencher un déploiement, et ce qu'un runner compromis permettrait de faire.

## Ce que je construis maintenant

Ma spécialisation en cybersécurité à Télécom SudParis vient poser la théorie sur cette base pratique :
cryptographie appliquée, sécurité des identités, méthodologie offensive. L'objectif n'est pas de quitter
l'infrastructure — c'est de la regarder du point de vue de quelqu'un qui essaierait d'y entrer.

---

*Cet article est un premier jet publié avec le site. Tu peux le modifier ou le supprimer depuis
l'interface d'administration.*

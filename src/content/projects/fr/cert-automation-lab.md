---
titre: 'Lab : automatiser le cycle de vie des certificats'
resume: Lab personnel en cours. PKI interne step-ca avec ACME, renouvellement automatique sur VM et sur Kubernetes (cert-manager), supervision des expirations et scénarios d'incident.
periode: 'En cours'
categorie: cryptographie
technos:
  - step-ca
  - ACME
  - cert-manager
  - Kubernetes (kind)
  - Prometheus
  - Grafana
liens:
  repo: https://github.com/OthmaneRX/cert-automation-lab
misEnAvant: true
ordre: 2
---

Un certificat qui expire sans prévenir reste l'une des pannes les plus banales. Et la durée de vie des
certificats TLS publics raccourcit : 200 jours au maximum depuis mars 2026, 47 jours à partir de 2029.
Automatiser leur cycle de vie devient la condition de la crypto-agilité.

## Ce que le lab couvre

- **PKI interne** avec step-ca et le protocole **ACME**.
- **Renouvellement automatique** sur VM et sur Kubernetes avec **cert-manager**.
- **Supervision** des dates d'expiration.
- **Scénarios d'incident** : que se passe-t-il quand un renouvellement échoue ?

## État

En construction : l'étape 0 (environnement) est terminée. Les outils sont installés et vérifiés par
empreinte SHA-256, avec des versions figées. Les clés privées et l'état de l'autorité de certification
restent hors du dépôt.

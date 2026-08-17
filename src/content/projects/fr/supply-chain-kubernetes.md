---
titre: Étude — Sécurité de la supply chain & Kubernetes
resume: Analyse des grandes attaques de chaîne d'approvisionnement logicielle et des contre-mesures applicables à un cluster Kubernetes.
periode: '2025'
categorie: cybersecurite
technos:
  - Kubernetes
  - SBOM
  - SLSA
  - CycloneDX
  - Supply chain
misEnAvant: true
ordre: 20
---

Une chaîne de déploiement est une surface d'attaque à part entière : compromettre un maillon en amont
permet de toucher tous les environnements en aval, sans jamais attaquer la production directement.

## Cas étudiés

| Incident | Maillon compromis |
| --- | --- |
| SolarWinds | Serveur de build du fournisseur |
| Log4j | Dépendance transitive très largement diffusée |
| Backdoor XZ | Compte mainteneur d'un projet amont |

## Contre-mesures examinées

- **SBOM** (`CycloneDX`, `SPDX`) — savoir précisément ce qui tourne, condition préalable à toute réaction.
- **VEX** — distinguer « la vulnérabilité est présente » de « la vulnérabilité est exploitable ici »,
  pour éviter de noyer les équipes sous des alertes non actionnables.
- **SLSA** — niveaux de garantie sur l'intégrité de la chaîne de build.
- **Admission Controllers Kubernetes** — refuser au niveau du cluster les images non signées ou hors
  registre de confiance.

## Source

Travail bâti à partir d'une présentation de la **KubeCon Paris 2024** (Thales), recoupée avec les
publications de référence sur SLSA et les SBOM.

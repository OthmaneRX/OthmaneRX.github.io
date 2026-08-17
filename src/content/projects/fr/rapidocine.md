---
titre: RapidoCine — API de catalogue de films
resume: Application web conteneurisée autour d'une API FastAPI en architecture routers / services / schémas, avec notes, commentaires et watchlist.
periode: '2025'
categorie: web
technos:
  - Python
  - FastAPI
  - SQLAlchemy
  - Docker
  - Docker Compose
  - Nginx
liens:
  repo: https://github.com/raniapsi/RapidoCine
misEnAvant: false
ordre: 40
---

Projet applicatif construit autour d'une **API REST FastAPI**, avec un front servi par Nginx et
l'ensemble orchestré par Docker Compose.

## Architecture

Le backend est découpé en couches explicites plutôt qu'écrit d'un bloc :

- `models/` — entités persistées (film, utilisateur, note, commentaire, watchlist)
- `schemas/` — schémas Pydantic d'entrée et de sortie, qui isolent l'API du modèle interne
- `services/` — logique métier, testable indépendamment du transport HTTP
- `routers/` — points d'entrée HTTP, volontairement fins

Cette séparation évite le piège classique du contrôleur qui accumule requêtes SQL et règles métier.

## Fonctionnalités

- Catalogue de films avec recherche
- Notation et commentaires par utilisateur
- Watchlist personnelle
- Déploiement complet en une commande via `docker compose up`

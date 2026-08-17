---
titre: RapidoCine — movie catalogue API
resume: Containerised web application built on a FastAPI backend with a routers / services / schemas architecture, featuring ratings, comments and a watchlist.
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

An application project built around a **FastAPI REST API**, with a front end served by Nginx and the
whole stack orchestrated by Docker Compose.

## Architecture

The backend is split into explicit layers rather than written as one block:

- `models/` — persisted entities (movie, user, rating, comment, watchlist)
- `schemas/` — Pydantic input and output schemas, isolating the API from the internal model
- `services/` — business logic, testable independently of the HTTP transport
- `routers/` — HTTP entry points, deliberately thin

This separation avoids the classic trap of a controller accumulating SQL queries and business rules.

## Features

- Movie catalogue with search
- Per-user ratings and comments
- Personal watchlist
- Full deployment in one command via `docker compose up`

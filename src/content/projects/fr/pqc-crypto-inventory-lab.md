---
titre: 'Lab : inventaire cryptographique et migration post-quantique'
resume: Lab personnel en cours de construction. Inventorier la cryptographie d'un mini-parc conteneurisé au format CBOM, puis préparer sa migration vers ML-KEM, ML-DSA et SLH-DSA.
periode: 'En cours'
categorie: cryptographie
technos:
  - OpenSSL 3.5
  - ML-KEM
  - ML-DSA
  - SLH-DSA
  - TLS hybride
  - CBOM (CycloneDX)
  - Docker
liens:
  repo: https://github.com/OthmaneRX/pqc-crypto-inventory-lab
misEnAvant: true
ordre: 1
---

Avant de migrer vers la cryptographie post-quantique, il faut savoir où se trouve la cryptographie. La
feuille de route européenne de juin 2025 en fait sa première étape, qualifiée de « sans regret » :
l'inventaire cryptographique.

## Ce que le lab couvre

- **Découverte** de la cryptographie utilisée par un mini-parc de services conteneurisés : certificats,
  protocoles, bibliothèques.
- **Inventaire** au format **CBOM** (*Cryptography Bill of Materials*, CycloneDX).
- **Priorisation** de la migration à partir de cet inventaire.
- **Mise en pratique** des algorithmes standardisés par le NIST en août 2024 (ML-KEM, ML-DSA, SLH-DSA)
  et du TLS hybride avec **OpenSSL 3.5**.

## État

En cours de construction. L'environnement est 100 % local (Docker) : aucun système, scan ou donnée
d'entreprise. Aucune clé privée n'est versionnée : tout le matériel cryptographique est régénéré par
script.

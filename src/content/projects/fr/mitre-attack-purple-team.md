---
titre: MITRE ATT&CK, TIBER-EU et couverture de détection
resume: Autoformation offensive structurée autour de la matrice ATT&CK, pour relier techniques d'attaque et sources de logs exploitables.
periode: 'En cours'
categorie: cybersecurite
technos:
  - MITRE ATT&CK
  - TIBER-EU
  - Purple Team
  - VECTR
  - Analyse de logs
misEnAvant: false
ordre: 30
---

Venant de l'exploitation, je connais les logs que produit une infrastructure. Ce que je construis ici,
c'est l'autre moitié du pont : **savoir quelle technique d'attaque laisse quelle trace**.

## Axes de travail

- **Matrice MITRE ATT&CK** — parcours des tactiques et techniques, en notant pour chacune les sources de
  télémétrie qui permettraient de la repérer.
- **TIBER-EU** — le cadre européen de tests d'intrusion pilotés par la menace, appliqué au secteur
  financier. Il structure la façon dont un scénario d'attaque est conçu à partir du renseignement.
- **Cycle Purple Team** — écriture de *test cases*, exécution des TTPs, mesure de la **couverture de
  détection** (l'outillage type VECTR sert à suivre cette couverture dans le temps).

## Pourquoi cet angle

Un test offensif qui ne produit pas d'amélioration de la détection n'a qu'une valeur ponctuelle.
L'approche Purple Team m'intéresse parce qu'elle transforme chaque test en une question mesurable :
*est-ce que nous aurions vu passer ça, et sinon, que faut-il journaliser ?*

> ⚠️ Ce projet est une **autoformation en cours**, pas une mission professionnelle.

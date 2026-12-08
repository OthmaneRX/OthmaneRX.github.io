---
titre: MITRE ATT&CK, TIBER-EU and detection coverage
resume: Structured offensive self-study around the ATT&CK matrix, connecting attack techniques to the log sources that make them visible.
periode: 'Ongoing'
categorie: cybersecurite
technos:
  - MITRE ATT&CK
  - TIBER-EU
  - Purple Team
  - VECTR
  - Log analysis
misEnAvant: false
ordre: 30
---

Coming from operations, I know the logs an infrastructure produces. What I'm building here is the other
half of the bridge: **knowing which attack technique leaves which trace**.

## Focus areas

- **MITRE ATT&CK matrix** — working through the tactics and techniques, noting for each the telemetry
  sources that would surface it.
- **TIBER-EU** — the European framework for threat-led penetration testing in the financial sector. It
  structures how an attack scenario is designed from intelligence.
- **Purple Team cycle** — writing *test cases*, executing TTPs, measuring **detection coverage** (tooling
  such as VECTR tracks that coverage over time).

## Why this angle

An offensive test that produces no detection improvement only has one-off value. The Purple Team approach
interests me because it turns every test into a measurable question: *would we have seen this, and if
not, what needs to be logged?*

> ⚠️ This project is **ongoing self-study**, not professional work.

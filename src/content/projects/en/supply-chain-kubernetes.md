---
titre: Research — Supply chain security & Kubernetes
resume: Analysis of major software supply chain attacks and the countermeasures that apply to a Kubernetes cluster.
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

A deployment chain is an attack surface in its own right: compromising one upstream link reaches every
downstream environment without ever attacking production directly.

## Cases studied

| Incident | Compromised link |
| --- | --- |
| SolarWinds | The vendor's build server |
| Log4j | A very widely distributed transitive dependency |
| XZ backdoor | An upstream project's maintainer account |

## Countermeasures reviewed

- **SBOM** (`CycloneDX`, `SPDX`) — knowing exactly what is running, a precondition for any response.
- **VEX** — separating "the vulnerability is present" from "the vulnerability is exploitable here", so
  teams aren't drowned in non-actionable alerts.
- **SLSA** — assurance levels for build chain integrity.
- **Kubernetes admission controllers** — rejecting unsigned images or images from untrusted registries at
  the cluster level.

## Source

Built from a **KubeCon Paris 2024** talk (Thales), cross-checked against the reference publications on
SLSA and SBOMs.

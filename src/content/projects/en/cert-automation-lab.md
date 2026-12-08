---
titre: 'Lab: automating the certificate lifecycle'
resume: Personal lab, in progress. Internal step-ca PKI with ACME, automatic renewal on VMs and on Kubernetes (cert-manager), expiry monitoring and incident scenarios.
periode: 'Ongoing'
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

A certificate that expires without warning is still one of the most mundane outages there is. And
public TLS certificates keep getting shorter-lived: 200 days at most since March 2026, 47 days from 2029.
Automating their lifecycle is becoming a precondition for crypto-agility.

## What the lab covers

- **Internal PKI** with step-ca and the **ACME** protocol.
- **Automatic renewal** on VMs and on Kubernetes with **cert-manager**.
- **Monitoring** of expiry dates.
- **Incident scenarios**: what happens when a renewal fails?

## Status

Under construction: step 0 (environment) is done. Tools are installed and checked against their SHA-256
digests, with pinned versions. Private keys and the certificate authority's state stay out of the
repository.

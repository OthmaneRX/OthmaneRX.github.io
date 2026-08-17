---
titre: What operations taught me before security did
resume: A year of running Kubernetes infrastructure changes how you read a vulnerability report. On what DevOps brings to a security profile.
date: 2026-08-17
tags:
  - Cybersecurity
  - DevOps
  - Kubernetes
brouillon: false
---

I came into operations through the DevOps door, not the security one. A year later, I think that's the
more useful order — and not just for me.

## A vulnerability is not a risk

The first thing operations teaches you is the gap between a scanner and reality. A report listing three
hundred CVEs on a cluster says nothing until you know:

- which images are **actually** running in production, and since when;
- whether the vulnerable component is reachable from outside, or buried behind three layers;
- what updating it costs, and what it breaks.

That is exactly what **SBOMs** and the **VEX** format formalise: separating "the vulnerability is present"
from "the vulnerability is exploitable here". Without that distinction, a security team produces noise and
loses the trust of the teams shipping code.

## The logs already exist — you just need to know which ones

When you operate a platform, you spend a lot of time in telemetry: metrics, traces, API server logs,
cluster events.

```bash
# Who changed this deployment, and when?
kubectl get events --field-selector involvedObject.name=my-app \
  --sort-by=.lastTimestamp
```

That habit transfers directly to detection. Reading the **MITRE ATT&CK** matrix with an operator's reflex
means asking the same question technique by technique:

> Does this action leave a trace in what we already log? If not, what would we need to turn on — and at
> what cost?

## The deployment chain is an attack surface

The last point is the most counter-intuitive when you come to security through theory. You picture the
attacker facing the production firewall. Yet SolarWinds, Log4j and the XZ backdoor all tell the same
story: the weak link was **upstream** — a build server, a transitive dependency, a maintainer account.

Once you've written CI/CD pipelines yourself, you immediately see where the secrets live, who can trigger
a deployment, and what a compromised runner would allow.

## What I'm building now

My cybersecurity specialisation at Télécom SudParis lays the theory on top of that practical base:
applied cryptography, identity security, offensive methodology. The goal isn't to leave infrastructure
behind — it's to look at it from the point of view of someone trying to get in.

---

*This post ships as a first draft with the site. You can edit or delete it from the admin interface.*

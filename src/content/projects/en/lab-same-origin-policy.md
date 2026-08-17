---
titre: Lab — Same-Origin Policy and browser security
resume: Hands-on exploration of cross-origin rules to measure what the browser actually allows, and where implementations diverge.
periode: '2025'
categorie: cybersecurite
technos:
  - Web security
  - JavaScript
  - HTTP
  - Linux
misEnAvant: true
ordre: 10
---

The **Same-Origin Policy** (SOP) is the browser's most important security boundary — and one of the most
widely misunderstood: it does not block everything the same way depending on whether you're talking about
*reading*, *writing* or *navigating*.

## What I did

- Set up a lab environment with several controlled origins.
- Systematically tested the three main categories of cross-origin interaction: **read** (DOM access, XHR
  responses), **write** (sending requests, form submissions) and **navigation** (redirects,
  `window.open`).
- Compared observed behaviour across several browsers to surface implementation differences.
- Ported the lab environment from **Linux to Windows**, which meant replaying the whole network and
  certificate configuration chain.

## What I took away

The key point is that "blocked by the SOP" does not mean "the request never left". A cross-origin write
request does go out — what's denied is **reading the response**. That gap is precisely what makes CSRF
attacks possible, and it's why dedicated protections are needed rather than trusting the SOP alone.

---
title: "Username pivots: mapping a target from one handle"
description: "A sample OSINT workflow for turning a reused username into a small, verified map of public accounts and infrastructure."
category: "OSINT"
difficulty: "Easy"
date: 2026-09-14
tags: ["Username recon", "Pivoting", "Attribution"]
tools: ["Sherlock", "theHarvester", "Shodan"]
ctf: "Practice challenge"
draft: false
---

_Sample writeup. Replace this file with your own notes, screenshots, and payloads._

## Summary

The challenge started with a single username and a public profile page. The goal
was to find the person behind the account and identify one piece of
infrastructure they controlled. The useful signal came from a reused avatar
hash and a personal domain mentioned in an old post.

## Workflow

1. **Collect handles.** Search the username across developer and social
   platforms, then record only profiles that match the target's bio or avatar.
2. **Verify before pivoting.** A matching username is not proof. Look for two
   independent signals, such as the same avatar and a link to the same domain.
3. **Check the domain.** Passive DNS and certificate transparency often reveal
   sibling hosts that were never linked from the main site.
4. **Fingerprint services.** Shodan results can confirm which hosts are still
   alive and what software they expose.
5. **Write it down.** Keep a timeline and a confidence level for every claim.

## The pivot

The profile's avatar matched an account on a photography forum. That account
linked to a personal domain. Certificate transparency logs for the domain
included a staging hostname, which resolved to a small server with a default
login page.

Nothing dramatic, but the chain was verifiable:

```text
username -> forum profile -> personal domain -> CT logs -> staging host
```

## Lessons

- Reused usernames are weak identifiers on their own; combine at least two.
- Old posts often contain the domain or email that ties accounts together.
- Certificate transparency is a reliable source of forgotten subdomains.
- Track confidence, not just findings. OSINT is evidence management.

## Ethics

Only test assets you own or have explicit permission to assess. Public
information is not automatically in scope for intrusive testing.

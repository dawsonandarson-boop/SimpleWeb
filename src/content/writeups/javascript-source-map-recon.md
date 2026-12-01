---
title: "From source maps to admin: JavaScript recon that paid off"
description: "A sample writeup about reading frontend bundles, recovering hidden endpoints, and finding an authorization gap that never appeared in the UI."
category: "Web Exploitation"
difficulty: "Easy"
date: 2026-10-27
tags: ["JavaScript", "Source maps", "IDOR"]
tools: ["Burp Suite", "Chrome DevTools", "ffuf"]
ctf: "Practice challenge"
draft: false
---

_Sample writeup. Replace this file with your own notes, screenshots, and payloads._

## Summary

A single-page app looked clean from the outside: no obvious links, no exposed
admin panel, and only a handful of API calls in the network tab. The production
bundle still shipped a source map, which made the client-side route table and
API client readable.

## What the bundle revealed

The minified code referenced routes that were not reachable from the UI:

```js
const adminRoutes = [
  "/admin/users",
  "/admin/impersonate",
  "/admin/exports"
];
```

A quick grep through the source map also produced the API base path and a list
of feature flags. One flag, `beta_admin_tools`, was enabled for every
authenticated user but only rendered in the UI for staff accounts.

## Testing the gap

I created a normal account, captured a valid session, and called the endpoint
directly:

```http
GET /api/admin/users?page=1 HTTP/1.1
Authorization: Bearer <user-token>
```

The server returned the user list. The UI hid the page, but the API trusted the
client to be staff. From there, the export endpoint accepted a `userId` query
parameter that was not checked against the caller.

## Lessons

- Always inspect production source maps; they are a recon gift.
- Feature flags are not authorization boundaries.
- Browse the API as a low-privileged user, not just through the rendered UI.
- Compare what the frontend hides with what the backend actually checks.

## Remediation notes

Authorization belongs on the server, per request and per object. Hiding a route
or disabling a button is presentation, not access control.

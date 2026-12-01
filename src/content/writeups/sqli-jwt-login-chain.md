---
title: "Chaining SQLi and JWT confusion in a CTF login flow"
description: "A sample web exploitation writeup: mapping a login flow, confirming an injection point, then abusing a token check that trusted the client a little too much."
category: "Web Exploitation"
difficulty: "Medium"
date: 2026-11-18
tags: ["SQLi", "JWT", "Auth bypass"]
tools: ["Burp Suite", "sqlmap", "jwt_tool"]
ctf: "Practice challenge"
draft: false
---

_Sample writeup. Replace this file with your own notes, screenshots, and payloads._

## Summary

The challenge exposed a small login portal with a password-reset endpoint and a
dashboard that used a JWT for authorization. The interesting part was not a
single bug, but the way two weak assumptions combined into a full account
takeover.

- **Entry point:** login and password-reset forms
- **Primitive:** SQL injection in the reset lookup
- **Pivot:** a JWT whose `role` claim was trusted without verification
- **Impact:** authenticated access to the admin dashboard

## Recon

I started by mapping the application in Burp and noting every request that
changed state:

1. `POST /login` returned a JWT on success.
2. `POST /reset` accepted an email and returned a generic message.
3. `GET /dashboard` required a bearer token.

The reset response time changed noticeably when the email existed. That was
enough of a hint to test the lookup behind the form.

## Confirming the injection

A simple quote in the email field produced a database error. From there I used a
boolean pair to confirm the query was injectable:

```http
POST /reset HTTP/1.1
Content-Type: application/json

{"email":"victim@example.test' AND '1'='1"}
```

The response text stayed identical, but the timing did not. A short, controlled
`UNION` payload returned a synthetic row that the reset flow accepted.

## The token mistake

The dashboard token looked normal at first:

```json
{
  "sub": "user-1042",
  "role": "user",
  "exp": 1765000000
}
```

Changing `role` to `admin` should have invalidated the signature. It did not,
because the verifier decoded the payload before checking the algorithm and
accepted a `none` token for a subset of routes. I replayed the modified token
against `/dashboard` and received the admin view.

## What I would test next time

- Treat password-reset lookups as injection candidates, not just login forms.
- Check how the server handles `alg: none` and algorithm switching.
- Test every role boundary with a token you can modify, not just a normal user.
- Keep a request/response pair for every confirmed primitive; it makes the
  writeup and the final report much easier to trust.

## References

- OWASP WSTG: Testing for SQL Injection
- PortSwigger: JWT attacks

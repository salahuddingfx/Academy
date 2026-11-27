# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x (current) | ✅ Yes |

## ⚠️ Important — Client-Side Only

Web Dev Academy is currently a **fully client-side** application. All data (users, submissions, reviews, notes, quiz scores) is stored in **`localStorage` / `sessionStorage`** in the user's own browser.

This means:
- There is **no server**, **no database**, and **no backend API**.
- Data does not leave the user's browser.
- OTP codes for password reset are simulated locally (console-logged) and are **not sent over any network**.

## Reporting a Vulnerability

If you discover a security issue (e.g., XSS via unsanitised user input, localStorage injection, prototype pollution in dependencies), please **do not open a public GitHub issue**.

Instead, report it privately:

1. **Email**: salahuddinfx@gmail.com _(replace with your actual contact)_
2. **Subject**: `[SECURITY] Web Dev Academy — <brief description>`
3. Include: steps to reproduce, affected version, potential impact.

We aim to acknowledge reports within **48 hours** and provide a fix timeline within **7 days** for critical issues.

## Scope

| In Scope | Out of Scope |
|----------|-------------|
| XSS / DOM injection | Social engineering |
| Dependency vulnerabilities (npm audit) | Attacks requiring physical device access |
| Client-side data exposure | Third-party CDN content |

## Disclosure Policy

We follow **responsible disclosure**. Please give us a reasonable window to patch before making any public disclosure. We will credit you in the CHANGELOG unless you prefer anonymity.

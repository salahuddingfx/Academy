# Contributing to Web Dev Academy

Thank you for your interest in contributing! 🎉  
Please read this guide before opening a PR or issue.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Branch & Commit Conventions](#branch--commit-conventions)
- [Code Style](#code-style)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Requesting Features](#requesting-features)

---

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating you agree to uphold it.

---

## Getting Started

```bash
# Fork → clone → install
git clone https://github.com/YOUR_USERNAME/web-dev-academy.git
cd web-dev-academy
npm install
npm run dev
```

---

## Branch & Commit Conventions

| Type | Branch prefix | Commit prefix |
|------|--------------|--------------|
| New feature | `feat/` | `feat: ` |
| Bug fix | `fix/` | `fix: ` |
| Styling / UI | `style/` | `style: ` |
| Refactor | `refactor/` | `refactor: ` |
| Documentation | `docs/` | `docs: ` |
| Tests | `test/` | `test: ` |

**Examples**:
```
feat/quiz-timer
fix/leaderboard-badge-overlap
docs/update-readme
```

Commit messages should be **imperative, present tense**, under 72 characters:
```
feat: add OTP resend timer to forgot-password flow
fix: prevent review card overflow on long descriptions
```

---

## Code Style

> [!IMPORTANT]
> This project is **JavaScript (`.jsx`) only** — do NOT introduce TypeScript.

| Rule | Detail |
|------|--------|
| **Language** | JavaScript + JSX (`.jsx`). No TypeScript. |
| **Styling** | Tailwind CSS v4 utility classes only. |
| **Color palette** | Warm stone (`stone-*`) + emerald (`emerald-*`). No blue, indigo, or zinc. |
| **Glass panels** | Use existing `glass-panel` / `glass-panel-dark` CSS classes. |
| **Icons** | `lucide-react` only. No Font Awesome or hero-icons. |
| **State** | React Context API. No Redux or Zustand. |
| **Formatting** | Prettier defaults (2-space indent, single quotes). |

---

## Pull Request Process

1. **Ensure the build passes** before opening a PR:
   ```bash
   npm run build
   ```
2. Keep PRs **focused** — one feature or fix per PR.
3. Fill in the [PR template](.github/PULL_REQUEST_TEMPLATE.md).
4. Request a review from a maintainer.
5. Squash commits before merge if requested.

---

## Reporting Bugs

Use the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md). Include:
- Steps to reproduce
- Expected vs. actual behaviour
- Browser + OS
- Screenshot or console error (if relevant)

---

## Requesting Features

Use the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md). Describe the problem the feature solves, not just the solution.

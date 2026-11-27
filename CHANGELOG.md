# Changelog

All notable changes to **Web Dev Academy** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Real backend / database (replace localStorage)
- Real email OTP delivery via SMTP or third-party service
- Admin panel for class management
- File upload support for task submissions

---

## [1.0.0] — 2026-11-27

### Added

#### 🌐 Public Site
- **Home** page with animated hero, feature highlights, `TestimonialsMarquee` section, and CTA
- **About**, **Team**, **Technologies**, **Contact** pages
- **Reviews** page (public read-only, aggregate 4.8★ rating display, star-filter tabs)
- Liquid glass design system: warm stone + emerald palette, dark-mode BB-8 toggle

#### 🔐 Authentication
- Signup / Login with `localStorage` persistence
- **Remember Me** checkbox (persists login across sessions)
- **Forgot Password** — full 3-step OTP flow: email/username → OTP entry with 40-second resend timer → new password
- Password field eye-toggle on all auth and profile screens
- Floating-label animated input component (`FloatingField.jsx`)

#### 📋 Dashboard
- Collapsible sidebar with mobile drawer (`DashboardShell.jsx`)
- **Overview** — personal stats, streak, points, submission count
- **All Tasks** — 90 classes, paginated 12/page, domain/status filters, submission status pills
  - Bookmark icon per task (save for later revision)
  - Per-task study notes (quick inline note editor)
- **My Submissions** — table of submitted links with marks and status
- **My Progress** — domain-wise progress bars, overall completion %
- **Edit Profile** — name/avatar update, change password, earned badges display

#### 🏆 Gamification
- **Achievement Badges**: First Commit, 5-Day Streak, 95+ Scorer, Domain Specialist
- **Learning Streak** tracking — displayed on Profile and Leaderboard
- **Leaderboard** — ranked table with top-3 podium, badges column, streak display

#### 📚 Learning Hub
- **Class Lessons** — 90-class hub with lesson summaries, starter templates, reference cheatsheets
- **Domain Quizzes** — 5-question MCQ per domain (Frontend, Digital Marketing, Graphics Design, etc.); +20 pts per correct answer, scores feed the leaderboard

#### ⭐ Reviews
- Dashboard review submission form with star rating (half-stars), text, optional image/video attach
- Video URL embed support (`.mp4`)
- Reviews stored in `localStorage`, public Reviews page reads same store (read-only)

#### 🔧 Tech Infrastructure
- React 19 + Vite 6 + Tailwind CSS v4
- Framer Motion v12 + GSAP 3 for animations
- Radix UI primitives (Avatar, Dialog, Progress, Tabs)
- Lucide React icons
- `studentRewards.js` utility module for all badge/streak/bookmark/note/quiz logic

---

[Unreleased]: https://github.com/salahuddinfx/web-dev-academy/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/salahuddinfx/web-dev-academy/releases/tag/v1.0.0

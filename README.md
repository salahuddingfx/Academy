# 🎓 Web Dev Academy

> A structured 90-class web engineering learning portal with a public site, private student dashboard, gamified leaderboard, quizzes, and lesson hub.

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## 📸 Screenshots

> _Add screenshots or a GIF of the app here._

---

## ✨ Features

### 🌐 Public Site
| Page | Description |
|------|-------------|
| **Home** | Hero, animated features, testimonials marquee, CTA |
| **About** | Program overview and goals |
| **Team** | Instructor and mentor profiles |
| **Technologies** | Full tech stack with icons |
| **Reviews** | Public read-only student reviews (4.8★ aggregate) |
| **Contact** | Contact information |

### 🔒 Private Dashboard (`/dashboard/*`)
| Page | Description |
|------|-------------|
| **Overview** | Personal stats — streak, points, submission count |
| **All Tasks** | 90 classes, paginated 12/page, filters, bookmarks, per-class study notes |
| **My Submissions** | Submitted task links, marks, status pills |
| **Class Lessons** | 90-class lesson hub with summaries, starter templates, cheatsheets |
| **Domain Quizzes** | 5-question MCQ per domain (+20 pts/correct to leaderboard) |
| **My Progress** | Domain-wise progress bar and overall completion |
| **Leaderboard** | Ranked table with podium, badges, learning streaks |
| **Technologies** | Domain selector: Frontend, Backend, DevOps, etc. |
| **Reviews** | Submit review with star rating, text, image/video attach |
| **Edit Profile** | Update name/avatar, change password, view earned badges |

### 🔐 Authentication
- Signup / Login with `localStorage` persistence
- **Remember Me** checkbox
- **Forgot Password** — 3-step OTP flow (email → OTP → new password) with 40-second resend timer
- Password field eye toggle on all auth screens

### 🏆 Gamification
- **Badges**: First Commit, 5-Day Streak, 95+ Scorer, Domain Specialist
- **Learning Streak** tracking and display on Profile & Leaderboard
- **Quiz Points** contribute to the global leaderboard score

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + React Router DOM v7 |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion v12, GSAP 3 |
| UI Primitives | Radix UI (Avatar, Dialog, Progress, Tabs) |
| Icons | Lucide React |
| State | React Context API |
| Persistence | `localStorage` / `sessionStorage` (client-side only) |
| Node | ≥ 18 |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/salahuddinfx/web-dev-academy.git
cd web-dev-academy

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |

---

## 📁 Project Structure

```
Academy/
├── public/              # Static assets
├── src/
│   ├── components/
│   │   ├── ui/          # Reusable UI components (FloatingField, TestimonialsMarquee…)
│   │   ├── DashboardShell.jsx
│   │   └── TaskCard.jsx
│   ├── context/
│   │   ├── AuthContext.jsx   # Auth state, OTP flow, localStorage
│   │   └── ThemeContext.jsx  # Dark/light mode
│   ├── pages/           # Route-level page components
│   ├── utils/
│   │   └── studentRewards.js # Badges, streaks, quiz scores
│   ├── App.jsx          # Router, ProtectedRoute
│   └── index.css        # Tailwind v4 base + glass-panel theme
├── index.html
├── vite.config.js
└── package.json
```

---

## 🎨 Design System

- **Color palette**: Warm stone (`#f5f5f4`) + Emerald (`#059669`)
- **Theme**: Liquid glass panels with backdrop blur
- **Dark mode**: BB-8 Star Wars toggle, dark glass overrides
- **Typography**: Inter / system-ui

---

## ⚠️ Notes

> [!NOTE]
> This project currently uses **`localStorage`** for all data persistence — there is no backend or database. All users, submissions, reviews, bookmarks, notes, and quiz scores are stored client-side.

> [!IMPORTANT]
> OTP codes in the forgot-password flow are simulated via `sessionStorage` and printed to the browser console. In production, replace with a real email/OTP API.

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

1. Fork the repository
2. Create your branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push and open a Pull Request

---

## 🔒 Security

Please see [SECURITY.md](SECURITY.md) for responsible disclosure guidelines.

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

## 👤 Author

**Salah Uddin**  
Web Dev Academy — Learning Portal  
© 2026

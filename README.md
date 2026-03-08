<div align="center">

# MoodSpace

**Your zen space to create, feel, and organize.**

A wellness platform that provides a simple and stimulating environment to explore emotions, stay organized, and unleash daily creativity — no sign-up required, works offline, and 100% private.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-moodsspace.vercel.app-7c3aed?style=for-the-badge&logo=vercel)](https://moodsspace.vercel.app)

![Screenshot](./public/screenshot.png)

</div>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Pages & Routes](#pages--routes)
- [Architecture](#architecture)
  - [Storage Layer](#storage-layer)
  - [Context Providers](#context-providers)
  - [Custom Hooks](#custom-hooks)
  - [Serverless API](#serverless-api)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Internationalization](#internationalization)
- [Theming](#theming)
- [PWA Support](#pwa-support)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Features

| Feature | Description |
|---|---|
| **AI Chat Assistant** | Built-in AI chatbot (powered by DeepSeek via Hugging Face Router) that adapts responses based on your current mood. |
| **Mood Tracking** | Log your daily mood with inner weather, emotional state, music, personal notes, and a 1-10 direct rating. |
| **Weekly Mood History** | Interactive chart showing your emotional evolution over the past 7 days with average score, best day, and trend analysis. |
| **Mood Score Calculation** | Intelligent formula combining direct rating (40%), usage frequency (25%), and recent trend (35%). |
| **Moodboard** | Drag-and-drop image collection for visual inspirations. Supports file uploads and random images from Unsplash. |
| **Aesthetic Cards** | Create customizable cards with gradient backgrounds, decorative shapes, and custom text. Export as PNG or PDF. |
| **Task Manager** | Minimalist daily to-do list (max 5 tasks) with progress tracking and completion celebrations. |
| **Pomodoro Timer** | 25/5-minute work/break cycles with a circular progress indicator, session tracking, and built-in ambient music player (7 tracks). |
| **Theme Customizer** | 8 pre-built color themes (Kawaii Princess, Cyber Robot, Gaming Beast, Nature Zen, Galaxy Dreams, Sunset Vibes, Magic Sparkle, Ocean Depths) with dark mode support. |
| **Background Animations** | 4 animation types: Bubbles, Snow, Particles, and Fireflies — all togglable from Settings. |
| **Bilingual (FR/EN)** | Full French and English translations for the entire UI. |
| **Offline-First** | All data stored locally in IndexedDB via `idb-keyval` — works without internet. |
| **Keyboard Shortcuts** | Navigate the app quickly with `Ctrl+H/M/T/P/C/K/S/D` shortcuts. |
| **Smart Notifications** | Contextual toast notifications for welcome messages, productivity reminders, and task encouragements. |
| **PWA Ready** | Web app manifest with icons for installable progressive web app experience. |

---

## Tech Stack

| Category | Technologies |
|---|---|
| **Framework** | [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 5](https://vitejs.dev/) (with SWC plugin) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) + [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Routing** | [React Router DOM v6](https://reactrouter.com/) |
| **State Management** | React Context API + [TanStack React Query](https://tanstack.com/query) |
| **Local Storage** | [idb-keyval](https://github.com/nicedoc/idb-keyval) (IndexedDB wrapper) |
| **Charts** | [Recharts](https://recharts.org/) |
| **PDF/Image Export** | [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/) |
| **Canvas** | [Fabric.js](http://fabricjs.com/) |
| **File Upload** | [react-dropzone](https://react-dropzone.js.org/) |
| **AI Integration** | [OpenAI SDK](https://github.com/openai/openai-node) (pointed at Hugging Face Router) |
| **HTTP Client** | [Axios](https://axios-http.com/) |
| **Form Validation** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **Date Utilities** | [date-fns](https://date-fns.org/) |
| **Serverless** | [Vercel Serverless Functions](https://vercel.com/docs/functions) |
| **Linting** | [ESLint 9](https://eslint.org/) with React Hooks & React Refresh plugins |

---

## Project Structure

```
MoodSpace/
├── api/                          # Vercel serverless functions
│   ├── hfchat.ts                 # AI chat endpoint (Hugging Face / DeepSeek)
│   ├── unsplash.ts               # Random image endpoint (Unsplash API)
│   └── tsconfig.json
├── public/                       # Static assets
│   ├── favicon.ico / favicon.png
│   ├── icon-*.png                # PWA icons (192, 256, 384, 512)
│   ├── logo.png
│   ├── manifest.json             # PWA web manifest
│   ├── musics/                   # Ambient music tracks for Pomodoro
│   ├── robots.txt
│   └── screenshot.png
├── src/
│   ├── components/
│   │   ├── ui/                   # shadcn/ui component library
│   │   ├── AIChatBubble.tsx      # Floating AI chat widget
│   │   ├── BackgroundAnimations.tsx # Animated backgrounds (bubbles, snow, etc.)
│   │   ├── FeedbackSection.tsx   # User feedback component
│   │   ├── MoodCalculation.tsx   # Mood score explanation card
│   │   ├── MoodHistory.tsx       # Weekly mood chart (Recharts)
│   │   └── Navigation.tsx        # Bottom navigation bar + theme toggle
│   ├── contexts/
│   │   ├── AnimationProvider.tsx  # Background animation preferences
│   │   ├── LanguageProvider.tsx   # i18n translations (FR/EN)
│   │   └── ThemeProvider.tsx      # Light/Dark/System theme + custom themes
│   ├── hooks/
│   │   ├── use-mobile.tsx        # Mobile viewport detection
│   │   ├── use-toast.ts          # Toast notification hook
│   │   ├── useKeyboardShortcuts.ts # Global keyboard shortcut handler
│   │   ├── useOnlineStatus.ts    # Online/offline detection
│   │   └── useSmartNotifications.ts # Contextual notification system
│   ├── lib/
│   │   ├── storage.ts            # IndexedDB storage layer (CRUD, cleanup, queries)
│   │   └── utils.ts              # Utility functions (cn helper)
│   ├── pages/
│   │   ├── AestheticCards.tsx     # Card designer with PNG/PDF export
│   │   ├── Dashboard.tsx         # Main mood tracking page
│   │   ├── Landing.tsx           # Welcome/landing page
│   │   ├── Moodboard.tsx         # Visual inspiration board
│   │   ├── NotFound.tsx          # 404 page
│   │   ├── PomodoroTimer.tsx     # Pomodoro timer with music
│   │   ├── Settings.tsx          # App settings (theme, language, animations, data)
│   │   ├── Tasks.tsx             # Daily task manager (max 5)
│   │   └── ThemeCustomizer.tsx   # Color theme picker (8 themes)
│   ├── App.tsx                   # Root component with routes and providers
│   ├── App.css
│   ├── index.css                 # Global styles + CSS variables
│   ├── main.tsx                  # Entry point
│   └── vite-env.d.ts
├── .env.example                  # Required environment variables
├── .gitignore
├── components.json               # shadcn/ui configuration
├── eslint.config.js
├── index.html                    # HTML entry point with Open Graph meta
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vercel.json                   # Vercel SPA rewrite rules
└── vite.config.ts                # Vite config with path aliases
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9 (or any compatible package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/Elvis-Sy/MoodSpace.git
cd MoodSpace

# Install dependencies
npm install
```

### Environment Variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env
```

| Variable | Description | Required |
|---|---|---|
| `VITE_API_URL` | Base API URL (set automatically on Vercel) | Optional |
| `UNSPLASH_ACCESS_KEY` | [Unsplash API](https://unsplash.com/developers) access key for random moodboard images | For moodboard demo images |
| `HF_API_KEY` | [Hugging Face](https://huggingface.co/settings/tokens) API token for the AI chat assistant | For AI chat |

> **Note:** The app works fully offline without these keys. The AI chat and Unsplash demo images are the only features that require API keys and an internet connection.

### Running Locally

```bash
# Start the Vite dev server (frontend only)
npm run dev
# App available at http://localhost:8080

# Start with Vercel dev (includes serverless API functions)
npm run dev:api
# Enables /api/hfchat and /api/unsplash endpoints

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Landing | Welcome page with feature highlights and CTA |
| `/dashboard` | Dashboard | Main mood tracking: notes, weather, emotion, music, rating, history chart, and AI chat |
| `/tasks` | Tasks | Daily to-do list (max 5 tasks) with progress bar |
| `/moodboard` | Moodboard | Visual inspiration board with drag-and-drop upload and Unsplash integration |
| `/pomodoro` | Pomodoro Timer | 25/5 min timer with circular progress, session stats, and ambient music player |
| `/cards` | Aesthetic Cards | Card designer with gradient backgrounds, shapes, text customization, and PNG/PDF export |
| `/themes` | Theme Customizer | Pick from 8 color themes with live preview and dark mode variants |
| `/settings` | Settings | Theme, language, animation preferences, and data management |
| `*` | Not Found | 404 catch-all |

All pages except Landing and NotFound include the bottom navigation bar and the floating theme toggle button.

---

## Architecture

### Storage Layer

All data is persisted locally in **IndexedDB** using [`idb-keyval`](https://github.com/nicedoc/idb-keyval), wrapped in a `Storage` class (`src/lib/storage.ts`) that provides:

- **Generic CRUD**: `create`, `getAll`, `getById`, `update`, `delete` for any table
- **Specialized queries**: `getMoodByDate`, `getTasksByDate`, `getRecentMoodHistory`, `getPomodoroSessionForToday`, etc.
- **Automatic cleanup**: Old moods (>7 days) and aesthetic cards (>2) are automatically pruned
- **Key-value store**: `getValue` / `setValue` for simple preferences

**Database tables:**

| Table | Purpose |
|---|---|
| `user_settings` | Theme, language, animation preferences |
| `moods` | Daily mood entries (weather, emotion, rating, notes, music) |
| `tasks` | Daily tasks (max 5, with order and completion status) |
| `moodboard_items` | Uploaded/saved images with captions |
| `aesthetic_cards` | Exported card designs (keeps last 2) |
| `pomodoro_sessions` | Daily Pomodoro completion count and focus time |
| `conversations` | AI chat messages (kept for current day only) |
| `user_feedback` | User comments, suggestions, and bug reports |
| `app_metadata` | Visit tracking and notification state |

### Context Providers

The app uses three React Context providers, wrapped at the root level in `App.tsx`:

| Provider | File | Purpose |
|---|---|---|
| `ThemeProvider` | `src/contexts/ThemeProvider.tsx` | Manages light/dark/system theme + custom theme color overrides. Persists to IndexedDB. |
| `LanguageProvider` | `src/contexts/LanguageProvider.tsx` | Manages FR/EN translations with a `t()` lookup function. All UI strings are translation keys. |
| `AnimationProvider` | `src/contexts/AnimationProvider.tsx` | Controls background animation type (bubbles, snow, particles, fireflies, none) and enabled state. |

### Custom Hooks

| Hook | File | Purpose |
|---|---|---|
| `useKeyboardShortcuts` | `src/hooks/useKeyboardShortcuts.ts` | Registers global `Ctrl+Key` shortcuts for page navigation and theme toggling |
| `useSmartNotifications` | `src/hooks/useSmartNotifications.ts` | Shows contextual toasts: welcome message, productivity reminders (morning/afternoon), task encouragements |
| `useOnlineStatus` | `src/hooks/useOnlineStatus.ts` | Tracks browser online/offline status via event listeners |
| `useMobile` | `src/hooks/use-mobile.tsx` | Detects mobile viewport width |
| `useToast` | `src/hooks/use-toast.ts` | Toast notification state management |

### Serverless API

Two Vercel serverless functions live in the `api/` directory:

| Endpoint | Method | File | Description |
|---|---|---|---|
| `/api/hfchat` | POST | `api/hfchat.ts` | Proxies chat messages to Hugging Face Router (DeepSeek-R1 model). Accepts `{ prompt }` body, returns `{ text }`. Strips `<think>` tags from responses. |
| `/api/unsplash` | GET | `api/unsplash.ts` | Fetches a random photo from Unsplash API. Returns `{ photo: url }`. |

Both functions read API keys from server-side environment variables (`HF_API_KEY`, `UNSPLASH_ACCESS_KEY`), keeping them secure and unexposed to the client.

---

## Keyboard Shortcuts

All shortcuts use `Ctrl` (or `Cmd` on macOS):

| Shortcut | Action |
|---|---|
| `Ctrl + H` | Go to Dashboard |
| `Ctrl + M` | Go to Moodboard |
| `Ctrl + T` | Go to Tasks |
| `Ctrl + P` | Go to Pomodoro |
| `Ctrl + C` | Go to Aesthetic Cards |
| `Ctrl + K` | Go to Theme Customizer |
| `Ctrl + S` | Go to Settings |
| `Ctrl + D` | Cycle theme (Light -> Dark -> System) |
| `Shift + ?` | Show keyboard shortcuts help |

---

## Internationalization

The app supports **French** and **English**, configurable from the Settings page.

All UI strings are stored as key-value pairs in `src/contexts/LanguageProvider.tsx` under the `translations` object. The `useLanguage()` hook provides:

- `language` — Current language code (`'fr'` or `'en'`)
- `setLanguage(lang)` — Switch language (persisted to IndexedDB)
- `t(key)` — Translate a key to the current language string

To add a new language, add a new entry to the `translations` object with the same keys.

---

## Theming

### Light / Dark / System

The `ThemeProvider` supports three modes. The selected mode is persisted in IndexedDB and applied via a CSS class (`light` or `dark`) on the root `<html>` element. The system mode follows the OS preference via `prefers-color-scheme`.

### Custom Color Themes

The Theme Customizer page offers 8 pre-built color palettes, each with separate light and dark variants. Selecting a theme overrides the following CSS custom properties:

- `--primary`
- `--secondary`
- `--accent`
- `--background`
- `--card`

Custom themes are persisted in IndexedDB and re-applied automatically on page load.

---

## PWA Support

MoodSpace includes a `manifest.json` with app icons (192px to 512px), standalone display mode, and portrait orientation. This enables "Add to Home Screen" on supported browsers for a native-like experience.

---

## Deployment

The project is configured for **Vercel** deployment:

1. Connect your GitHub repository to [Vercel](https://vercel.com)
2. Set the environment variables (`UNSPLASH_ACCESS_KEY`, `HF_API_KEY`) in the Vercel dashboard
3. Deploy — Vercel auto-detects Vite and builds with `npm run build`

The `vercel.json` includes a SPA catch-all rewrite (`/(.*) -> /index.html`) for client-side routing.

The serverless functions in `api/` are automatically deployed as Vercel Serverless Functions.

---

## Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and ensure `npm run lint` passes
4. Commit your changes: `git commit -m "feat: add your feature"`
5. Push to your branch: `git push origin feature/your-feature`
6. Open a Pull Request

---

## License

This project is open source.

---

## Author

**Elvis Sylvano**

- LinkedIn: [elvis-sylvano](https://www.linkedin.com/in/elvis-sylvano)
- Email: [elvissy04@gmail.com](mailto:elvissy04@gmail.com)
- Phone: +261 34 67 658 16

---

<div align="center">
  <sub>Beta version &bull; Copyright &copy; 2025 MoodSpace &bull; Made with love by Elvis Sylvano</sub>
</div>


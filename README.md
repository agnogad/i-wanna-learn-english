# IWLE — I Wanna Learn English

**IWLE (I Wanna Learn English)** is an offline-first, privacy-focused English fluency studio built as a Progressive Web App (PWA). Every vocabulary deck, grammar lesson, reading article, dialogue roleplay, and study analytics record lives directly in your browser—with **zero accounts, zero cloud tracking, and full offline functionality**.

---

## Content & Curriculum Overview

IWLE spans **CEFR A1 through C2** across Beginner, Intermediate, and Advanced tracks:

| Module | Included Content |
| :--- | :--- |
| **Vocabulary Bank** | **1,769** curated words (644 Beginner · 569 Intermediate · 556 Advanced) with IPA transcriptions, parts of speech, example sentences, custom word creation, spaced-repetition scheduling, and 4 quiz modes (Definition, Cloze, Listening, Spelling) |
| **Grammar Curriculum** | **48** structured A1–C2 units with core formulas, common-mistake ledgers, personal unit notes, timed mixed exams, missed-question review, and **1,248** graded test questions (26 per unit) |
| **Shadowing Studio** | **21** curated talks across A1–C2 with timestamped transcripts, pronunciation/intonation focus cues, offline speech synthesis, variable playback speed, microphone self-recording, and custom YouTube session import |
| **Interactive Practice Lab** | **288** drills — 84 Sentence Builders, 84 Error Spotting challenges, 36 Contextual Cloze Passages (144 blanks), and 84 Audio Dictation sentences |
| **Graded Reading Lab** | **24** leveled articles with reading-speed (WPM) timer, adjustable text size, **120** clickable in-text glossary entries (save directly to your vocabulary deck), and **96** comprehension questions |
| **Guided Writing Studio** | **24** structured writing prompts (A1–C2) with live word count, lexical variety metrics, target vocabulary checklists, model responses, and `.txt` export |
| **Real-Life Dialogue Roleplays** | **24** multi-turn interactive scenarios (96 turns) with pragmatic coaching feedback (`optimal`, `acceptable`, `awkward`) and savable key expressions |
| **Pronunciation & Reference Desk** | **36** minimal pairs (Vowels, Consonants, Word Stress), **35** silent-letter & stress traps, **113** irregular verbs, **80** phrasal verbs, **70** idioms & collocations, and **60** word families with interactive Word Formation quizzes |

---

## Key Features

- **100% Local & Private:** All study progress, streaks, XP logs, bookmarks, writing drafts, and personal grammar notes are persisted exclusively in browser `localStorage`.
- **Offline-First PWA:** Service-worker precaching (`vite-plugin-pwa`) enables full offline study on desktop, Android, and iOS home screens.
- **CEFR Placement Check:** Built-in 18-item diagnostic assessment (with audio support) that estimates your current CEFR band locally and recommends your starting tier.
- **Spaced-Repetition Review & Weak-Spot Radar:** Surfaces due vocabulary cards, missed grammar questions, and weakest units directly on your Overview dashboard.
- **Instant Global Search (`⌘K` / `Ctrl+K`):** Jump immediately to any vocabulary entry, grammar unit, reading article, dialogue, irregular verb, phrasal verb, idiom, or word family.
- **Portable Backups & Exports:** Export and import full JSON snapshots, download Anki/spreadsheet-ready CSV vocabulary decks, or export a compiled Markdown Study Notebook.
- **Editorial Light & Dark Themes:** Harmonized high-contrast typography (`Fraunces`, `Epilogue`, and `IBM Plex Mono`) with automatic system theme detection and reduced-motion support.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **PWA / Offline Caching:** `vite-plugin-pwa` (Workbox)
- **Icons:** `lucide-react`
- **Audio:** Browser Web Speech API (`speechSynthesis`) & MediaRecorder API

---

## Local Development

### Prerequisites

- **Node.js 20+** (Node 22 recommended)
- **npm**

### Setup & Commands

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm run dev
```

Additional scripts:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Run local development server on port `3000` |
| `npm run lint` | Run strict TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Build production static bundle + PWA assets into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Deploying to GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml` that automatically type-checks, builds, and deploys **IWLE** to GitHub Pages.

### One-Time Repository Setup

1. Push this repository to GitHub (default branch `main` or `master`).
2. Open your repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push a commit to `main` (or run the workflow manually from **Actions → Deploy IWLE to GitHub Pages → Run workflow**).

### Subpath & Custom Domain Support

The workflow uses `actions/configure-pages@v5` to detect your site's base URL automatically and passes it via `VITE_BASE_PATH` during `npm run build`. Both project sites (`https://<username>.github.io/<repo>/`) and root/custom domains (`https://<username>.github.io/`) resolve assets, icons, and PWA manifests seamlessly.

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD workflow for GitHub Pages
├── public/                     # Static favicon & PWA icons
├── src/
│   ├── components/             # Views, modals, interactive labs & reference panels
│   ├── data/                   # Modular A1–C2 datasets (vocab, grammar, drills, readings, dialogues, shadowing)
│   ├── hooks/                  # Local store, online status & PWA install hooks
│   ├── types/                  # Shared TypeScript interfaces
│   ├── utils/                  # Offline speech synthesis helpers
│   ├── App.tsx                 # Top-level routing & modals
│   ├── index.css               # Design tokens, typography & motion rules
│   └── main.tsx                # Application entry point
├── index.html                  # Document metadata & theme boot script
├── package.json
└── vite.config.ts              # Vite + VitePWA configuration with dynamic base path
```

---

## Privacy

IWLE does not collect telemetry, require authentication, or send personal learning data to any server. You remain in complete control of your data—export or clear everything anytime from **Preferences**.

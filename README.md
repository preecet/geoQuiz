# GeoRecall — A-Level Geology Spaced Repetition App

An interactive spaced-repetition revision web app built from all **14 Fact-Check chapters (101 questions)** in this workspace, with A-level Geology explanations, distractor notes, key-term tags, and an interactive Figure 12.7 biostratigraphic range chart.

## Features
- **SM-2 Spaced Repetition**: Schedules reviews (`Again`, `Hard`, `Good`, `Easy`) over growing intervals as you master each concept.
- **Intra-Session Reinforcement**: Missed cards are automatically re-queued a few cards later in the same session so you actively reinforce the explanation right away.
- **A-Level Explanations**: Every question reveals a detailed A-level explanation, why the other options are wrong, and key syllabus terms.
- **Multi-User Ready (No Backend Required)**: Each person who opens the app on their own device automatically gets private `localStorage` progress. Includes a **Learner Profile Switcher** (for shared devices) and **JSON Export/Import** to move progress between devices.

## Running Locally
```bash
npm install
npm run dev
```

## Publishing on Google AI Studio (for sharing via the internet)
1. Push this project folder (or zip `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`, and `src/`) to Google AI Studio **Build** (or connect a GitHub repo / deploy to Cloud Run from AI Studio).
2. Because all 101 questions and A-level explanations are bundled statically in TypeScript (`src/data/`), the app requires **no Gemini API key** and incurs **zero per-request API cost** when shared with other learners over the internet.
3. Each user visiting the published URL has their own independent spaced-repetition progress saved in their browser.

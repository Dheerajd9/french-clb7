# 🇫🇷 Français CLB7 — TEF/TCF Canada Trainer

Free, offline-capable French learning PWA. Goal: **CLB 7 in all four skills** (TEF Canada / TCF Canada) for Canada PR.

**Live app:** https://dheerajd9.github.io/french-clb7/

## Install on iPhone (no App Store needed)

1. Open the live URL in **Safari**
2. Tap **Share** → **Add to Home Screen**
3. Launch from the icon — runs full-screen, works offline

## What's inside

- **413 cards**: ~350 frequency-ordered words (A1→B2, Pareto principle — top 1000 words ≈ 80% of daily French) + ~65 exam phrases & connectors
- Every card: French · IPA · **easy English phonetic** (bonjour → "bo(n)-ZHOOR") · meaning · example sentence
- **FSRS spaced repetition** (the algorithm behind modern Anki) — 20-30% fewer reviews than SM-2 for the same retention
- **Dictée** — iPhone's French TTS reads, you type, word-by-word scoring
- **Prononciation** — speech recognition checks what you say (with shadowing fallback)
- **Conjugaison** — 16 essential verbs × 4 tenses drill
- **Quiz** — multiple choice both directions
- **Examen** tab — CLB 7 score targets, TEF/TCF writing prompts with model answers, speaking scenarios, daily study plan
- Progress, streak, and settings stored locally on your phone (nothing leaves the device)

## Tech

Vanilla JS, no build step, no backend, no accounts, $0 forever. Service worker for offline. Hosted on GitHub Pages.

## Run locally

```
python3 -m http.server 8000
# open http://localhost:8000
```

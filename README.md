# Learning React

A collection of small React projects and exercises built while learning React, using Vite as the build tool. Each subfolder is an independent, standalone project with its own `package.json` and can be run on its own.

## Projects

| Project | Folder | Description |
|---|---|---|
| Assembly Endgame | [`Assembly-Endgame/`](./Assembly-Endgame) | A hangman-style word-guessing game with a coding theme and win/lose states. |
| Data-Driven UI | [`data-driven/my travel journal/`](./data-driven/my%20travel%20journal) | A travel journal that renders a list of visited places from a static data array. |
| React State | [`react-state/`](./react-state) | An AI-powered recipe recommender ("Chef Claude" style) that suggests recipes from a list of ingredients using the Groq API. |
| Side Effects | [`side-effects/meme-generator/`](./side-effects/meme-generator) | A meme generator that fetches meme templates from the Imgflip API and lets you add custom top/bottom text. |
| Static Pages | [`static pages/exercise_01/`](./static%20pages/exercise_01) | A basic static page exercise made of simple, non-interactive React components (navbar, header, main content, footer). |
| Tenzies | [`tenzies/`](./tenzies) | A dice-rolling game where the goal is to get all ten dice to show the same value. |

## Tech Stack

- **React 19** — component library
- **Vite** — dev server and build tool
- **Oxlint** — linting

## Getting Started

Each project is independent. To run any of them:

```bash
cd <project-folder>
npm install
npm run dev
```

Then open the local URL Vite prints in the terminal (usually `http://localhost:5173`).

## Structure

```
learning react/
├── Assembly-Endgame/
├── data-driven/
│   └── my travel journal/
├── react-state/
├── side-effects/
│   └── meme-generator/
├── static pages/
│   └── exercise_01/
└── tenzies/
```

Each project folder has its own `README.md` with project-specific details, setup, and notes.

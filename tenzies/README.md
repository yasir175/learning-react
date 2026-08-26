# Tenzies

A dice-rolling game built with React. Roll ten dice and try to get them all showing the same value in as few rolls as possible.

## How It Works

- Ten dice are generated with random values on load.
- Click "Roll" to re-roll all dice that aren't "held."
- Click any die to hold it at its current value between rolls.
- The game is won when all ten dice are held and show the same value — triggering a confetti celebration.
- After winning, the "Roll" button becomes "New Game," which resets all dice.

## Components

- `App.jsx` — dice state, roll logic, win detection
- `Die.jsx` — a single die, clickable to toggle "held"

## Tech Stack

- React 19
- Vite
- `nanoid` — generates unique IDs for each die
- `react-confetti` — win celebration animation
- Oxlint for linting

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint       # run oxlint
```

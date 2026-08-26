# Assembly Endgame

A hangman-style word-guessing game built with React. Guess the hidden word one letter at a time before you run out of attempts — themed around "saving" programming languages from being wiped out.

## How It Works

- A random word is chosen from a word list at the start of each game.
- Click letters on the on-screen keyboard to guess.
- Each wrong guess "eliminates" a programming language from the list, shown via the `Languages` component.
- A farewell message appears each time you lose a language.
- You win by guessing the word before exhausting all attempts; you lose after 8 wrong guesses.
- Winning triggers a confetti animation. A "New Game" button appears once the round ends.

## Components

- `App.jsx` — main game logic and state (current word, guessed letters, win/loss)
- `Header.jsx` — title/header
- `Status.jsx` — shows the win/lose/in-progress status banner
- `Languages.jsx` — displays the list of languages and marks them as "lost" as wrong guesses accumulate
- `Word.jsx` — displays the word with guessed letters revealed and blanks for the rest
- `Keyboard.jsx` — the clickable on-screen keyboard
- `Farewell.jsx` — farewell message shown after a wrong guess
- `words.js` / `languages.js` — data files for the word list and language list

## Tech Stack

- React 19
- Vite
- `react-confetti` for the win animation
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

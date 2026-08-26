# React State — AI Recipe Recommender

An AI-powered recipe recommender (in the style of "Chef Claude"). Add the ingredients you have on hand, and an AI model suggests a recipe you could make with them.

## How It Works

- Type ingredients into an input and add them to a running list.
- Once you have at least a few ingredients, click "Get a recipe" to send the list to the AI.
- The app calls the Groq API (`llama-3.3-70b-versatile`) with a system prompt asking for a recipe based on the given ingredients, allowing a few extra ingredients if needed.
- The returned recipe is written in Markdown and rendered on the page with `react-markdown`.

## Components

- `App.jsx` — renders `Header` and `Main`
- `Header.jsx` — page header
- `Main.jsx` — ingredient list state, input form, and triggers the recipe request
- `IngredientsList.jsx` — displays the added ingredients
- `Recipe.jsx` — renders the AI-generated recipe (Markdown)
- `ai.js` — Groq API client and prompt logic (`getRecipeFromGroq`)

## Tech Stack

- React 19
- Vite
- `groq-sdk` — calls the Groq chat completions API
- `react-markdown` — renders the AI's Markdown response
- Oxlint for linting

## Environment Variables

This project calls the Groq API directly from the browser, so it needs an API key:

```
VITE_GROQ_API_KEY=your_groq_api_key_here
```

Create a `.env` file in this folder with the line above before running the app. Get a key from [Groq](https://console.groq.com/).

> Note: the API key is used client-side (`dangerouslyAllowBrowser: true`), which is fine for local learning/demo purposes but not recommended for a production app, since the key would be exposed to anyone viewing the site.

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

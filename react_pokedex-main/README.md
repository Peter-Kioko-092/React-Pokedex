# Pokédex App

A dark-themed Pokédex web app built with React that lets you browse, search, and explore Pokémon using the free PokéAPI.

## Features

- **Browse** — Paginated grid of 50 Pokémon per page
- **Live Search** — Reactive search bar that filters results as you type, with a debounced API lookup for broader matches
- **Alphabetical Order** — Cards are always sorted A→Z
- **Pokémon Detail Page** — Click any card to view stats, type, height, weight, and a large sprite
- **Dark Theme** — Sleek dark UI with cyan/gold accents and smooth animations

## Tech Stack

- **React** + **React Router DOM**
- **PokéAPI** — free, open, no API key required
- **CSS** — custom dark theme with CSS variables

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open `http://localhost:5173` in your browser.



## API

All data is fetched from [PokéAPI](https://pokeapi.co/) — no API key or account needed.
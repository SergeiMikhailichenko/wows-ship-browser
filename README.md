# World of Warships — Ship Browser

A Vue 3 application for browsing World of Warships ships.

This project was developed as part of a frontend test assignment.

The application allows users to search and filter ships by name, nation, type
and tier, sort the results and view additional ship information.

## Features

- Search ships by name and tags
- Filter by nation, ship type and tier
- Sort ships by tier
- Show the number of matching ships
- View ship details
- Multiple language support
- Responsive desktop and mobile layout
- Virtual scrolling for large lists
- Loading skeletons
- API error state with retry
- Empty state when no ships match the selected filters

## Tech Stack

- Vue 3
- TypeScript
- Composition API
- Pinia
- Vite
- SCSS
- Axios
- Vue Virtual Scroller
- Vitest
- Vue Test Utils

## Highlights

- Game-inspired UI based on the World of Warships visual style
- Responsive layout for desktop and mobile
- Client-side filtering and sorting
- Virtualized ship list for large datasets
- Loading, error and empty states
- Unit tests for store logic and ship cards

## Project Structure

```text
src/
├── api/                  # API requests
├── assets/
│   └── styles/           # Global styles
├── components/
│   ├── filters/          # Ship filters
│   ├── layout/           # Header, menu and language switcher
│   ├── ships/            # Ship cards, grid and details
│   ├── skeletons/        # Loading states
│   └── toolbar/          # Search, sorting and result counter
├── constants/            # Application constants
├── stores/               # Pinia store
├── types/                # TypeScript types
├── App.vue
└── main.ts

tests/
├── components/
│   └── ShipCard.spec.ts
│
└── stores/
    └── shipsStore.spec.ts
```

## API

Ship data is loaded from the World of Warships API.

API requests are kept in a separate `api` layer, while the Pinia store handles
application state, filters and sorting.

During development, Vite proxy is used for API requests.

## Performance

The ship list uses `vue-virtual-scroller` so that only the ships currently
visible in the viewport need to be rendered.

This is useful because the API can return a large number of ships.

## Testing

The project uses Vitest and Vue Test Utils.

Current tests cover the main filtering and sorting logic in the Pinia store
and basic rendering and localization of the ShipCard component.

Run tests with:

```text
npm run test
```

## Getting Started

### Installation

```bash
git clone https://github.com/SergeiMikhailichenko/wows-ship-browser.git
cd wows-ship-browser
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Notes
Some ship status tags are available in the API but are not visually
distinguished in the current implementation.

## Disclaimer

World of Warships and its game assets belong to Wargaming. 
This project was created for a non-commercial test assignment and is not an official Wargaming product.

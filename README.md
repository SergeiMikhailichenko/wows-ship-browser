# World of Warships — Ship Browser

A Vue 3 application for browsing World of Warships ships.

This project was developed as part of a frontend test assignment.

The application allows users to search and filter ships by name, nation, type
and tier, sort the results and view additional ship information.

![World of Warships Ship Browser](docs/desktop.jpg)

[Mobile view](docs/mobile.jpg)

## Features

- Search ships by name, localized name and tags
- Filter by nation, ship type and tier
- Sort ships by tier
- Show the number of matching ships for each nation and ship type
- View ship details
- Support for 19 locales
- Keyboard navigation for filters and ship details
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
- Playwright
- GitHub Actions

## Highlights

- Game-inspired UI based on the World of Warships visual style
- Responsive layout for desktop and mobile
- Client-side filtering and sorting
- Virtualized ship list for large datasets
- Loading, error and empty states
- Unit and component tests for the Pinia store and ship cards
- End-to-end tests for desktop and mobile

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
├── locales/              # UI translations
├── stores/
│   ├── shipsStore.ts     # Pinia store
│   └── catalog.ts        # Search and filtering
├── types/                # TypeScript types
├── App.vue
└── main.ts

tests/
├── components/
│   └── ShipCard.spec.ts
│
└── stores/
    ├── catalog.spec.ts
    └── shipsStore.spec.ts

e2e/                      # Playwright tests
benchmarks/               # Search and filtering benchmark
```

## API

Ship data is loaded from the World of Warships API.

API requests are kept in a separate `api` layer, while the Pinia store handles
application state, filters and sorting.

The application loads ship data, nations, ship types and image paths in
parallel. Reloading the catalog cancels any pending requests.

Vite proxies API requests during development and preview.

## Performance

The ship list uses `vue-virtual-scroller` to render only the rows in and
around the viewport.

The application prepares ship names, translations and tags for search
when the catalog is loaded. Filtering and counting matching ships are
done in a single pass.

Run `npm run bench` to check search and filtering performance.

## Testing

The project uses Vitest and Vue Test Utils.

Tests cover filtering, sorting, request cancellation, error handling
and localization of the ShipCard component.

Run unit and component tests with

```bash
npm run test
```

Playwright tests cover search, filters, ship details and retrying failed
requests on mobile.

Run end-to-end tests with

```bash
npx playwright install chromium
npm run build
npm run e2e
```

To check the live API, run `LIVE_API=1 npm run e2e -- live.spec`.

GitHub Actions runs the tests and checks the build on pushes and pull
requests. The live API test is skipped by default.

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

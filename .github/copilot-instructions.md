# Project Guidelines

## Overview

Mini Games is a React + TypeScript app built with Vite and Tailwind CSS, using React Router for client-side routing. The current game collection includes Snake and Minesweeper. Keep the codebase ready for future games, but do not add automation such as hooks, GitHub workflows, or Playwright until the project needs them.

## Code Style

- TypeScript strict mode is enabled. Avoid `any`, unused locals, and unused parameters.
- Use functional components only. Prefer `useState`, `useRef`, `useEffect`, `useCallback`, and `useMemo` where they fit.
- Use Tailwind CSS for layout and styling. Inline styles are acceptable for dynamic game rendering values such as transforms, dimensions, and shadows.
- Game components should default-export a functional component named with the `[Name]Game` pattern.
- When a component annotates its return type, import the type with `import { type JSX } from 'react'` (React 19 removed the global `JSX` namespace).

## Tailwind CSS (v4)

- Tailwind v4 uses a CSS-first config. There is no `tailwind.config.js`.
- Global styles live in `src/index.css`, which starts with `@import "tailwindcss";`.
- The app uses a single fixed dark green theme (there is no light/dark toggle). Theme tokens are defined in `src/index.css` inside `@theme { ... }` (e.g. `--color-bg`, `--color-surface`, `--color-surface-2`, `--color-edge`, `--color-fg`, `--color-muted`, `--color-primary`, `--color-primary-bright`, `--color-accent`).
- Those tokens generate utilities like `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-edge`, `bg-primary`, and `text-accent`. Prefer these theme utilities over hardcoded grays. Green is the primary color; fuchsia/magenta is the complementary accent.
- `postcss.config.js` uses the `@tailwindcss/postcss` plugin. Autoprefixer is not needed (Tailwind v4 handles prefixing).

## Linting (ESLint flat config)

- ESLint uses the flat config file `eslint.config.js` (not `.eslintrc.json`).
- The lint script is `eslint . --report-unused-disable-directives --max-warnings 0` (no `--ext` flag).

## Architecture

```text
src/
├── App.tsx                       # RouterProvider entry
├── main.tsx                      # React entry point with StrictMode
├── index.css                     # Tailwind v4 import, theme tokens, global styles
├── vite-env.d.ts                 # Vite client types (declares CSS imports, etc.)
├── setupTests.ts                 # Vitest/Testing Library setup
├── components/
│   └── Layout.tsx                # App shell: sidebar navigation + <Outlet/>
├── features/
│   └── minigames/                # Mini Games feature domain
│       ├── components/
│       │   └── GameCard.tsx      # Reusable arcade cabinet card
│       ├── games/                # Individual game folders
│       │   ├── snake/            # SnakeGame.tsx + SnakeGame.test.tsx
│       │   └── minesweeper/      # MinesweeperGame.tsx + MinesweeperGame.test.tsx
│       └── pages/
│           ├── GamesListPage.tsx # Mini Games selection screen
│           └── GameArenaPage.tsx # Renders the active game by :gameId
└── routes/
    └── index.tsx                 # createBrowserRouter configuration
```

- Routing: React Router (`react-router-dom`). Routes are defined in `src/routes/index.tsx` with `createBrowserRouter`: `/` renders `GamesListPage`, `/games/:gameId` renders `GameArenaPage`. `App.tsx` only renders `<RouterProvider>`.
- Theme: a single fixed dark green theme. There is no theme toggle or `localStorage` persistence.
- State management: use local React state and refs unless a future feature truly needs shared state.
- Layout: `Layout` in `src/components/Layout.tsx` provides the sidebar navigation, skip link, and an `<Outlet/>` for page content. `GameArenaPage` provides the per-game back link, title, and content framing.

## Build And Test

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test:run
```

Always run `npm run build` and `npm run lint` after code changes. Run `npm run test:run` when touching game behavior or tests.

## Adding A New Game

1. Create `src/features/minigames/games/[name]/[Name]Game.tsx` with a default export.
2. Register it in the `GAMES` map in `src/features/minigames/pages/GameArenaPage.tsx` (keyed by route id).
3. Add a `GameCard` for it in `src/features/minigames/pages/GamesListPage.tsx` that navigates to `/games/[name]`.
4. Add a sidebar link in `src/components/Layout.tsx`.
5. Add a focused test file beside the game when its logic has meaningful edge cases.
6. See `.github/agents/GameMaker.agent.md` for the detailed checklist.

## Game Component Patterns

- Define constants at the top of the file for board size, speed, mine counts, or physics values.
- Use `setInterval` for grid, timer, or turn-based games. Use `requestAnimationFrame` for continuous animation or physics-heavy games.
- Sync mutable values to refs when game loops need the latest state inside callbacks.
- Clean up intervals, animation frames, and event listeners on unmount.
- Reset functions must reset all relevant game state.
- Preserve accessibility patterns such as `role="application"`, `aria-label`, and `tabIndex={0}` on game containers when appropriate.

## Naming

- Game components: `[Name]Game.tsx`
- Tests: `[Name]Game.test.tsx`
- Constants: `UPPER_SNAKE_CASE`
- Types and interfaces: `PascalCase`

## Existing Customizations

- `.github/agents/GameMaker.agent.md` - helps add a new game in a consistent way.
- `.github/agents/janitor.agent.md` - helps clean up unused code and keep things simple.
- `.github/agents/StackUpgrader.agent.md` - upgrades dependencies to the latest stable versions.
- `.github/agents/E2ETester.agent.md` - writes and runs Playwright end-to-end browser tests.
- `.github/skills/debug/SKILL.md` - guides debugging common game bugs.
- `.github/prompts/code-review.prompt.md` - simple code review prompt for this app.

## Testing

- Component tests: Vitest + React Testing Library, in `src/**/*.test.tsx` (run with `npm run test:run`).
- End-to-end tests: Playwright, in the top-level `e2e/` folder as `*.spec.ts` (run with `npm run test:e2e`). Config is `playwright.config.ts`; it starts the Vite dev server automatically and tests against `http://localhost:5173`. Prefer accessible selectors (`getByRole`, `getByLabel`) over CSS classes.

## Automation Notes

Hooks and GitHub workflows are intentionally not included in this first version. Add them later as separate, focused automation work. Playwright end-to-end testing is now set up (see the Testing section and the E2E Tester agent).

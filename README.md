# Mini Games

A focused browser game collection built with React, TypeScript, Vite, and Tailwind CSS. This first version includes Snake and Minesweeper, with AI guidance kept in the repo so new games can be added consistently later.

## Games

- Snake - Guide the snake, eat food, and avoid walls or your own tail.
- Minesweeper - Reveal safe cells, flag mines, and clear the board.

## Features

- Feature-based project structure with a shared app shell and sidebar navigation
- Client-side routing with React Router (`/` games list, `/games/:gameId` arena)
- Fixed dark green theme (green primary, fuchsia complementary accent)
- Responsive layouts for desktop and smaller screens
- Keyboard, mouse, and touch-friendly gameplay depending on the game
- Vitest and React Testing Library setup for component tests
- Playwright setup for end-to-end browser tests

## Tech Stack

- React 19
- React Router 7
- TypeScript
- Vite
- Tailwind CSS 4
- Vitest
- React Testing Library
- Playwright (end-to-end tests)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Run tests:
   ```bash
   npm run test:run
   ```

5. Run end-to-end tests (Playwright starts the dev server automatically):
   ```bash
   npm run test:e2e
   ```

## Project Structure

```text
src/
├── components/
│   └── Layout.tsx                 # App shell: sidebar navigation + <Outlet/>
├── features/
│   └── minigames/                 # Mini Games feature domain
│       ├── components/
│       │   └── GameCard.tsx       # Reusable arcade cabinet card
│       ├── games/                 # Individual game folders
│       │   ├── snake/             # SnakeGame.tsx + SnakeGame.test.tsx
│       │   └── minesweeper/       # MinesweeperGame.tsx + MinesweeperGame.test.tsx
│       └── pages/
│           ├── GamesListPage.tsx  # Arcade game selection screen
│           └── GameArenaPage.tsx  # Renders the active game by :gameId
├── routes/
│   └── index.tsx                  # createBrowserRouter configuration
├── App.tsx                        # RouterProvider entry
├── main.tsx                       # React entry point
├── setupTests.ts                  # Test environment setup
└── index.css                      # Tailwind import, theme tokens, global styles
```

## AI Guidance

This repo includes GitHub Copilot customizations in the `.github/` folder. They guide both human contributors and the AI agent so work stays consistent.

| Type | Name | What it does | How to use |
|------|------|--------------|------------|
| Agent | Game Maker | Add a new game in a consistent way | Agent picker in chat |
| Agent | Cleanup Helper | Remove unused/dead code and simplify | Agent picker in chat |
| Agent | Stack Upgrader | Upgrade dependencies to latest stable | Agent picker in chat |
| Agent | E2E Tester | Write and run Playwright end-to-end tests | Agent picker in chat |
| Skill | debug | Find and fix common game bugs | Loaded automatically, or `/debug` |
| Prompt | code-review | Review the current local changes | `/code-review` in chat |

Project-wide rules live in `.github/copilot-instructions.md` and are always applied automatically. Local hooks and GitHub workflows are intentionally left out of this first version and can be added later as automation needs become clearer.

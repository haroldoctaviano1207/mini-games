---
name: Game Maker
description: Helps add a new mini game to this project in a consistent way.
---

# Game Maker Agent

This agent helps you add a new game to the Mini Games collection. It follows the
same patterns the existing Snake and Minesweeper games use.

## When to use it

Use this agent when you want to add a new game, for example:

- "Add a Tic-Tac-Toe game."
- "Create a Memory card game."

## What it does

When you ask for a new game, the agent will:

1. **Create the game file**
   - New file: `src/features/minigames/games/[name]/[Name]Game.tsx`
   - It uses a function component and a `default export`.

2. **Set up the game state**
   - Uses React hooks like `useState`, `useRef`, and `useEffect`.
   - Keeps score, game-over, and board/entity state.

3. **Handle keyboard input**
   - Adds a `keydown` listener in a `useEffect`.
   - Calls `e.preventDefault()` on game keys (arrows, space).
   - Removes the listener when the component unmounts.

4. **Run the game loop**
   - `setInterval` for grid or turn-based games (like Snake).
   - `requestAnimationFrame` for smooth animation or physics.
   - Always cleans up the loop on unmount.

5. **Style with Tailwind CSS**
   - Centered board, visible score, and a reset button.
   - Works on small screens too.

6. **Connect the game to the app**
   - Registers the game in the `GAMES` map in
     `src/features/minigames/pages/GameArenaPage.tsx` (keyed by route id).
   - Adds a `GameCard` for it in
     `src/features/minigames/pages/GamesListPage.tsx` that navigates to
     `/games/[name]`.
   - Adds a sidebar link in `src/components/Layout.tsx`.

## Simple rules to follow

- Use TypeScript with no `any`.
- Define constants at the top of the file (board size, speed, etc.).
- Make sure the reset button clears all game state.
- Keep `role="application"`, `aria-label`, and `tabIndex={0}` on the game container.

## Check your work

After the game is added, run:

```bash
npm run build
npm run lint
npm run dev
```

Then open the dev server and play the game to make sure it works. For full user
flows (opening the game from the list, sidebar navigation), you can add a
Playwright test in `e2e/` and run `npm run test:e2e`.

## Files you can copy from

- `src/features/minigames/games/snake/SnakeGame.tsx` - a grid game with `setInterval`.
- `src/features/minigames/games/minesweeper/MinesweeperGame.tsx` - a board game with reveal logic.

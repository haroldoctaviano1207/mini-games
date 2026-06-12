---
name: debug
description: Helps find and fix common bugs in the mini games, such as collision, input, state, rendering, and timing problems.
---

# Debugging Mini Games

Use this skill when a game is not working right. It walks through the most common
bug types and where to look.

## Step 1: Pick the bug type

| Type | What you see | Where to look |
|------|--------------|---------------|
| Collision | Things pass through walls or each other | Boundary checks, position comparisons |
| Input | Keys do nothing or feel laggy | `useEffect` keyboard listeners, `preventDefault` |
| State | Score wrong, reset broken, old values | `useState`, `useRef` |
| Rendering | Flicker, wrong position, missing items | JSX, conditional rendering, `key` props |
| Timing | Too fast or too slow | `setInterval` / `requestAnimationFrame`, speed values |

## Step 2: Read the game file

Open `src/features/minigames/games/[name]/[GameName]Game.tsx` and find:

- The state: what `useState` and `useRef` hooks exist.
- The game loop: is it `setInterval` or `requestAnimationFrame`?
- The input: which `useEffect` adds the keyboard listener, and does it clean up?
- The update logic: how positions, score, and game-over change.

## Step 3: Look for common mistakes

### Collision

```tsx
// Wrong: off-by-one
if (head[0] > size) { /* wall hit */ }

// Right
if (head[0] < 0 || head[0] >= size) { /* wall hit */ }
```

```tsx
// Wrong: compares arrays by reference (always false)
if (head === food) { /* eat */ }

// Right: compare values
if (head[0] === food[0] && head[1] === food[1]) { /* eat */ }
```

### Input

```tsx
// Wrong: page scrolls while playing
if (e.key === 'ArrowUp') { setDirection([-1, 0]); }

// Right: stop default for game keys
if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
  e.preventDefault();
}
```

### Reset

```tsx
// Wrong: forgot to reset score
const reset = () => {
  setSnake(initialSnake());
  setGameOver(false);
};

// Right: reset everything
const reset = () => {
  setSnake(initialSnake());
  setDirection([0, 1]);
  setScore(0);
  setGameOver(false);
};
```

### Timing

```tsx
// Wrong: interval is never cleared, so they pile up
useEffect(() => {
  setInterval(tick, speed);
}, [speed]);

// Right: clear it on cleanup
useEffect(() => {
  const id = setInterval(tick, speed);
  return () => clearInterval(id);
}, [speed]);
```

## Step 4: Fix and check

Make the smallest change that fixes the bug, then run:

```bash
npm run build
npm run lint
npm run dev
```

Play-test checklist:

- [ ] The bug is gone
- [ ] The game starts correctly
- [ ] Score updates
- [ ] Reset works
- [ ] No errors in the console

## Game notes

### Snake (`src/features/minigames/games/snake/SnakeGame.tsx`)
State: `snake`, `direction`, `food`, `score`, `gameOver`.
Common bugs: self-collision missing the tail, food spawns on the snake, turning 180°.

### Minesweeper (`src/features/minigames/games/minesweeper/MinesweeperGame.tsx`)
State: `board`, `gameStatus`, `flagCount`, `timer`.
Common bugs: first click not safe, reveal misses blank areas, flag count drifts, wrong win detection.

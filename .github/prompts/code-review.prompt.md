---
name: code-review
description: Review the current changes in this React mini-games project and give simple, clear feedback.
---

# Code Review

Review the code changes in this project. It is a React + TypeScript + Vite + Tailwind
app with small games (currently Snake and Minesweeper).

If a scope is given (a file or a set of changes), review only that. Otherwise, review
the current local changes.

## What to check

- **Game logic**: collisions, boundaries, and scoring work correctly.
- **Game loops**: `setInterval` or `requestAnimationFrame` is cleaned up when the
  component unmounts.
- **Stale values**: values read inside a loop use a `useRef` when needed.
- **Keyboard input**: listeners call `preventDefault` on game keys and are removed on unmount.
- **Reset**: the reset/new-game function clears all state (board, score, game-over, etc.).
- **Types**: no `any`, no unused variables or parameters.
- **Styling**: Tailwind classes are used, and the layout works on small screens.
- **Accessibility**: game containers keep `role="application"`, `aria-label`, and `tabIndex={0}`.

## How to report

For each issue, write:

- **What**: a short title.
- **Where**: the file and line.
- **Why it matters**: one sentence.
- **Suggested fix**: how to fix it.

Sort issues from most important to least important. If there are no issues, say so.

## Before finishing

Suggest running these to confirm the change is healthy:

```bash
npm run build
npm run lint
npm run test:run
```

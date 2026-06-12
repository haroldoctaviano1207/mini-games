import { Link, useParams } from "react-router-dom";
import type { ReactElement } from "react";
import SnakeGame from "../games/snake/SnakeGame";
import MinesweeperGame from "../games/minesweeper/MinesweeperGame";

interface GameEntry {
  title: string;
  element: ReactElement;
}

const GAMES: Record<string, GameEntry> = {
  snake: { title: "Snake", element: <SnakeGame /> },
  minesweeper: { title: "MINESWEEPER", element: <MinesweeperGame /> },
};

function GameArenaPage() {
  const { gameId } = useParams();
  const game = gameId ? GAMES[gameId] : undefined;

  if (!game) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-4 py-8">
        <p className="text-fg font-mono">Game not found.</p>
        <Link to="/" className="text-primary hover:text-primary-bright underline">
          &larr; Back to games
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-6">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-sm text-primary hover:text-primary-bright underline"
            >
              &larr; Back
            </Link>
            <h1 className="text-4xl font-bold text-fg mb-2">{game.title}</h1>
            <span aria-hidden="true" className="w-16" />
          </div>
        </header>
        <main className="max-w-2xl mx-auto">
          <div className="bg-surface rounded-lg shadow-lg p-6 mb-6 border border-edge">
            {game.element}
          </div>
        </main>
      </div>
    </div>
  );
}

export default GameArenaPage;

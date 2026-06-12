import { useNavigate } from "react-router-dom";
import GameCard, { type GameCardTheme } from "../components/GameCard";

const SNAKE_THEME: GameCardTheme = {
  borderClass: "border-green-400",
  screenBorderClass: "border-green-500",
  titleClass: "text-green-400",
  subtitleClass: "text-green-300",
  outerGlow: "0 0 20px rgba(34,197,94,0.6), inset 0 0 20px rgba(34,197,94,0.2)",
  screenGlow: "inset 0 0 20px rgba(34,197,94,0.4)",
  titleShadow: "0 0 10px #00ff00, 0 0 20px #00aa00",
  tilt: -5,
};

const MINESWEEPER_THEME: GameCardTheme = {
  borderClass: "border-fuchsia-400",
  screenBorderClass: "border-fuchsia-400",
  titleClass: "text-fuchsia-400",
  subtitleClass: "text-fuchsia-300",
  outerGlow: "0 0 20px rgba(232,121,249,0.6), inset 0 0 20px rgba(192,38,211,0.2)",
  screenGlow: "inset 0 0 20px rgba(232,121,249,0.4)",
  titleShadow: "0 0 10px #e879f9, 0 0 20px #a21caf",
  tilt: 5,
};

function GamesListPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center py-12 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full mix-blend-screen blur-3xl" style={{ backgroundColor: "var(--color-primary)" }}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full mix-blend-screen blur-3xl" style={{ backgroundColor: "var(--color-accent)" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          <div className="mb-8 relative">
            <div className="inline-block">
              <h1
                className="text-6xl sm:text-7xl md:text-8xl font-black mb-0 tracking-wider mini-games-title"
                style={{
                  background:
                    "linear-gradient(90deg, #4ade80, #bbf7d0, #f0abfc, #86efac)",
                  backgroundSize: "300% 100%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 24px rgba(74,222,128,0.85))",
                  animation: "rainbow 3s linear infinite",
                }}
              >
                MINI GAMES
              </h1>
              <p
                className="text-2xl md:text-3xl font-bold neon-text mt-2"
                style={{
                  color: "var(--color-primary)",
                  textShadow:
                    "0 0 10px var(--color-primary), 0 0 20px var(--color-primary), 0 0 30px var(--color-accent)",
                }}
              >
                CHOOSE YOUR GAME
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mt-16">
            <GameCard
              title="SNAKE"
              subtitle="CLASSIC CHASE"
              emoji="🐍"
              theme={SNAKE_THEME}
              onClick={() => navigate("/games/snake")}
            />
            <GameCard
              title="MINESWEEPER"
              subtitle="MINE HUNTER"
              emoji="💣"
              theme={MINESWEEPER_THEME}
              onClick={() => navigate("/games/minesweeper")}
            />
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted font-mono text-sm tracking-wider">
              MINI GAMES COLLECTION
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes rainbow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .mini-games-title {
          font-family: 'Orbitron', monospace;
          letter-spacing: 4px;
        }

        .neon-text {
          font-family: 'Orbitron', monospace;
          letter-spacing: 2px;
        }

        .game-cabinet-button {
          all: unset;
          cursor: pointer;
          display: block;
          width: 100%;
        }

        .game-cabinet-button:active div {
          transform: translateY(2px);
          box-shadow: 0 0 15px rgba(34,197,94,0.4), inset 0 0 20px rgba(34,197,94,0.1) !important;
        }
      `}</style>
    </main>
  );
}

export default GamesListPage;

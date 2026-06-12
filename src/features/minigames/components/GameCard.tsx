export interface GameCardTheme {
  /** Tailwind border class for the cabinet frame, e.g. "border-green-400". */
  borderClass: string;
  /** Tailwind border class for the inner screen, e.g. "border-green-500". */
  screenBorderClass: string;
  /** Tailwind text color class for the title, e.g. "text-green-400". */
  titleClass: string;
  /** Tailwind text color class for the subtitle, e.g. "text-green-300". */
  subtitleClass: string;
  /** Outer cabinet box-shadow value. */
  outerGlow: string;
  /** Inner screen inset box-shadow value. */
  screenGlow: string;
  /** Title text-shadow value. */
  titleShadow: string;
  /** Hover tilt in degrees (negative tilts left, positive tilts right). */
  tilt: number;
}

interface GameCardProps {
  title: string;
  subtitle: string;
  emoji: string;
  onClick: () => void;
  theme: GameCardTheme;
}

function GameCard({ title, subtitle, emoji, onClick, theme }: GameCardProps) {
  return (
    <button
      onClick={onClick}
      className="game-cabinet-button"
      style={{
        perspective: "1000px",
        transform: "rotateY(0deg)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = `scale(1.05) rotateY(${theme.tilt}deg)`;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "scale(1) rotateY(0deg)";
      }}
    >
      <div
        className={`bg-surface-2 border-4 ${theme.borderClass} rounded-lg p-6 relative shadow-2xl`}
        style={{ boxShadow: theme.outerGlow }}
      >
        <div
          className={`bg-black rounded p-4 mb-4 border-2 ${theme.screenBorderClass}`}
          style={{ boxShadow: theme.screenGlow }}
        >
          <p className="text-6xl" aria-hidden="true">
            {emoji}
          </p>
        </div>
        <h2
          className={`text-2xl font-black ${theme.titleClass} mb-2 neon-text`}
          style={{ textShadow: theme.titleShadow }}
        >
          {title}
        </h2>
        <p className={`${theme.subtitleClass} font-bold text-sm`}>{subtitle}</p>
      </div>
    </button>
  );
}

export default GameCard;

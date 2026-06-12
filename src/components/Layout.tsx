import { NavLink, Outlet } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded px-3 py-2 text-sm font-mono font-bold transition-colors ${
    isActive
      ? "bg-primary text-bg"
      : "text-muted hover:bg-surface-2 hover:text-fg"
  }`;

function Layout() {
  return (
    <div className="min-h-screen bg-bg text-fg flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-surface text-fg px-3 py-2 rounded shadow"
      >
        Skip to main content
      </a>

      <aside className="hidden sm:block w-56 shrink-0 border-r border-edge bg-surface p-4">
        <NavLink to="/" className="block text-xl font-black text-primary mb-6 font-mono">
          MINI GAMES
        </NavLink>
        <nav className="space-y-1" aria-label="Games">
          <NavLink to="/games/snake" className={navLinkClass}>
            🐍 Snake
          </NavLink>
          <NavLink to="/games/minesweeper" className={navLinkClass}>
            💣 Minesweeper
          </NavLink>
        </nav>
      </aside>

      <main id="main" className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

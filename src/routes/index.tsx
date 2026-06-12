import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import GamesListPage from "../features/minigames/pages/GamesListPage";
import GameArenaPage from "../features/minigames/pages/GameArenaPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <GamesListPage /> },
      { path: "/games/:gameId", element: <GameArenaPage /> },
    ],
  },
]);

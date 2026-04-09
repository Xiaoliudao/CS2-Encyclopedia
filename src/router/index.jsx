import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { Economy } from "../pages/Economy";
import { Esports } from "../pages/Esports";
import { Home } from "../pages/Home";
import { MapDetail } from "../pages/MapDetail";
import { Maps } from "../pages/Maps";
import { Mechanics } from "../pages/Mechanics";
import { Strategy } from "../pages/Strategy";
import { Utility } from "../pages/Utility";
import { Weapons } from "../pages/Weapons";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "maps", element: <Maps /> },
      { path: "maps/:slug", element: <MapDetail /> },
      { path: "weapons", element: <Weapons /> },
      { path: "utility", element: <Utility /> },
      { path: "economy", element: <Economy /> },
      { path: "mechanics", element: <Mechanics /> },
      { path: "strategy", element: <Strategy /> },
      { path: "esports", element: <Esports /> },
    ],
  },
]);

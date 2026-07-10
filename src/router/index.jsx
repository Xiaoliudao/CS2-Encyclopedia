import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { Console } from "../pages/Console";
import { Economy } from "../pages/Economy";
import { Home } from "../pages/Home";
import { MapDetail } from "../pages/MapDetail";
import { Maps } from "../pages/Maps";
import { Mechanics } from "../pages/Mechanics";
import { WeaponDetail } from "../pages/WeaponDetail";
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
      { path: "weapons/:slug", element: <WeaponDetail /> },
      { path: "economy", element: <Economy /> },
      { path: "mechanics", element: <Mechanics /> },
      { path: "console", element: <Console /> },
    ],
  },
]);

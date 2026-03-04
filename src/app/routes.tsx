import type { RouteObject } from "react-router-dom";
import Layout from "../components/Layout";
import Dashboard from "../pages/Dashboard";
import Trends from "../pages/Trends";
import Alerts from "../pages/Alerts";
import History from "../pages/History";
import Profile from "../pages/Profile";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "trends", element: <Trends /> },
      { path: "alerts", element: <Alerts /> },
      { path: "history", element: <History /> },
      { path: "profile", element: <Profile /> },
    ],
  },
];
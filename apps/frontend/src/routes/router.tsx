import { createBrowserRouter } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/Dashboard";
import LogExplorer from "../pages/LogExplorer";
import Analytics from "../pages/Analytics";
import LiveLogs from "../pages/LiveLogs";
import Settings from "../pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "logs",
        element: <LogExplorer />,
      },
      {
        path: "analytics",
        element: <Analytics />,
      },
      {
        path: "live",
        element: <LiveLogs />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
]);
import DashboardIcon from "@mui/icons-material/Dashboard";
import SearchIcon from "@mui/icons-material/Search";
import BarChartIcon from "@mui/icons-material/BarChart";
import WifiTetheringIcon from "@mui/icons-material/WifiTethering";
import SettingsIcon from "@mui/icons-material/Settings";

export interface NavigationItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    path: "/",
    icon: <DashboardIcon />,
  },
  {
    label: "Log Explorer",
    path: "/logs",
    icon: <SearchIcon />,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: <BarChartIcon />,
  },
  {
    label: "Live Logs",
    path: "/live",
    icon: <WifiTetheringIcon />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <SettingsIcon />,
  },
];
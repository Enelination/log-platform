import { Box, Drawer, List, Toolbar } from "@mui/material";

import Logo from "./Logo";
import NavItem from "./NavItem";
import { navigationItems } from "../../config/navigation";

const drawerWidth = 260;

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "1px solid rgba(255,255,255,0.08)",
        },
      }}
    >
      <Toolbar />

      <Box p={2}>
        <Logo />
      </Box>

      <List sx={{ px: 2 }}>
        {navigationItems.map((item) => (
          <NavItem
            key={item.path}
            to={item.path}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </List>
    </Drawer>
  );
}
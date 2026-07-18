import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

interface NavItemProps {
  to: string;
  icon: ReactNode;
  label: string;
}

export default function NavItem({
  to,
  icon,
  label,
}: NavItemProps) {
  return (
    <ListItemButton
      component={NavLink}
      to={to}
      sx={{
        borderRadius: 2,
        mb: 1,
        "&.active": {
          bgcolor: "primary.main",
          color: "white",
        },
      }}
    >
      <ListItemIcon
        sx={{
          color: "inherit",
          minWidth: 40,
        }}
      >
        {icon}
      </ListItemIcon>

      <ListItemText primary={label} />
    </ListItemButton>
  );
}
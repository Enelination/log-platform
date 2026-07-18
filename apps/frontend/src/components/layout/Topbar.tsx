import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";

import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import SearchIcon from "@mui/icons-material/Search";

export default function Topbar() {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={1}
      sx={{
        zIndex: 1201,
      }}
    >
      <Toolbar>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mr: 4,
          }}
        >
          Cloud Logging Platform
        </Typography>

        <TextField
          size="small"
          placeholder="Search logs..."
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1 }} />,
          }}
          sx={{
            width: 320,
          }}
        />

        <Box sx={{ flexGrow: 1 }} />

        <IconButton>

          <Badge
            badgeContent={4}
            color="error"
          >
            <NotificationsNoneIcon />
          </Badge>

        </IconButton>

        <Avatar
          sx={{
            ml: 3,
            bgcolor: "primary.main",
          }}
        >
          EA
        </Avatar>

      </Toolbar>
    </AppBar>
  );
}
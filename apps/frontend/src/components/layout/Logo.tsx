import { Box, Typography } from "@mui/material";
import StorageIcon from "@mui/icons-material/Storage";

export default function Logo() {
  return (
    <Box
      display="flex"
      alignItems="center"
      gap={1.5}
      mb={2}
    >
      <StorageIcon
        color="primary"
        sx={{
          fontSize: 36,
        }}
      />

      <Box>
        <Typography
          variant="h6"
          fontWeight={700}
          lineHeight={1}
        >
          Log Platform
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          Cloud Native Logging
        </Typography>
      </Box>
    </Box>
  );
}
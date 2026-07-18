import { Card, CardContent, Typography, Box } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import type { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color?: string;
}

export default function StatsCard({
  title,
  value,
  icon,
  color = "#4F46E5",
}: StatsCardProps) {
  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
              mt={1}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              background: color,
              color: "white",
              borderRadius: 2,
              p: 1.5,
            }}
          >
            {icon}
          </Box>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          mt={3}
        >
          <TrendingUpIcon
            fontSize="small"
            color="success"
          />

          <Typography
            variant="caption"
            color="success.main"
            ml={0.5}
          >
            +12% today
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
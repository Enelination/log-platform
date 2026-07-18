import Grid from "@mui/material/Grid";
import DescriptionIcon from "@mui/icons-material/Description";
import ErrorIcon from "@mui/icons-material/Error";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloudDoneIcon from "@mui/icons-material/CloudDone";

import StatsCard from "./StatsCard";
import type { DashboardMetrics } from "../../services/dashboardService";

interface StatsGridProps {
  metrics: DashboardMetrics;
}

export default function StatsGrid({ metrics }: StatsGridProps) {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6, lg: 3 }}>
        <StatsCard
          title="Total Logs"
          value={metrics.totalLogs.toLocaleString()}
          icon={<DescriptionIcon />}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6, lg: 3 }}>
        <StatsCard
          title="Errors"
          value={metrics.errors}
          icon={<ErrorIcon />}
          color="#DC2626"
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6, lg: 3 }}>
        <StatsCard
          title="Warnings"
          value={metrics.warnings}
          icon={<WarningAmberIcon />}
          color="#F59E0B"
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6, lg: 3 }}>
        <StatsCard
          title="Active Services"
          value={metrics.activeServices}
          icon={<CloudDoneIcon />}
          color="#10B981"
        />
      </Grid>
    </Grid>
  );
}
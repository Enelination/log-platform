import { Box, CircularProgress, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import LogsChart from "../components/dashboard/LogsChart";

import StatsGrid from "../components/dashboard/StatsGrid";
import { getDashboardMetrics } from "../services/dashboardService";
import type { DashboardMetrics } from "../services/dashboardService";
import RecentLogsTable from "../components/dashboard/RecentLogsTable";

export default function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      const data = await getDashboardMetrics();
      setMetrics(data);
    }

    loadDashboard();
  }, []);

  if (!metrics) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        mt={10}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Dashboard
      </Typography>

      <StatsGrid metrics={metrics} />
      <LogsChart />
      <RecentLogsTable />
    </Box>
  );
}
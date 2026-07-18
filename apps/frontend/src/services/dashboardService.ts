export interface DashboardMetrics {
  totalLogs: number;
  errors: number;
  warnings: number;
  activeServices: number;
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  return Promise.resolve({
    totalLogs: 1203489,
    errors: 231,
    warnings: 489,
    activeServices: 12,
  });
}

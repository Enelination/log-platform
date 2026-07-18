import {
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

const logs = [
  {
    time: "20:45:10",
    service: "auth-service",
    level: "ERROR",
    message: "JWT validation failed",
  },
  {
    time: "20:45:08",
    service: "api-gateway",
    level: "INFO",
    message: "GET /api/dashboard 200",
  },
  {
    time: "20:45:05",
    service: "payment-ms",
    level: "WARN",
    message: "Retrying connection",
  },
  {
    time: "20:44:59",
    service: "kafka-worker",
    level: "INFO",
    message: "Message processed",
  },
];

function levelColor(level: string) {
  switch (level) {
    case "ERROR":
      return "error";
    case "WARN":
      return "warning";
    default:
      return "success";
  }
}

export default function RecentLogsTable() {
  return (
    <Card sx={{ mt: 4, borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Recent Logs
        </Typography>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Time</TableCell>
              <TableCell>Service</TableCell>
              <TableCell>Level</TableCell>
              <TableCell>Message</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {logs.map((log, index) => (
              <TableRow key={index}>
                <TableCell>{log.time}</TableCell>

                <TableCell>{log.service}</TableCell>

                <TableCell>
                  <Chip
                    label={log.level}
                    color={levelColor(log.level)}
                    size="small"
                  />
                </TableCell>

                <TableCell>{log.message}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

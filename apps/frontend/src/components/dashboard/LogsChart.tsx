import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "00:00", logs: 120 },
  { time: "04:00", logs: 320 },
  { time: "08:00", logs: 640 },
  { time: "12:00", logs: 880 },
  { time: "16:00", logs: 710 },
  { time: "20:00", logs: 980 },
  { time: "24:00", logs: 650 },
];

export default function LogsChart() {
  return (
    <Card sx={{ mt: 4, borderRadius: 3 }}>
      <CardContent>

        <Typography
          variant="h6"
          gutterBottom
        >
          Logs Over Time
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="time" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="logs"
              stroke="#4F46E5"
              strokeWidth={3}
            />

          </LineChart>
        </ResponsiveContainer>

      </CardContent>
    </Card>
  );
}
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { mockLogs } from "../data/mock";
import type { BiomarkerKey } from "../types/health";

const metricLabel: Record<BiomarkerKey, string> = {
  heartRate: "Heart Rate (bpm)",
  steps: "Steps",
  temperature: "Temperature (°C)",
  bpOrGlucose: "Blood Pressure / Glucose",
};

export default function Trends() {
  const [params] = useSearchParams();
  const metric = (params.get("metric") as BiomarkerKey) || "heartRate";

  const data = useMemo(() => {
    return mockLogs.slice(-14).map((d) => ({
      date: d.date.slice(5), // MM-DD
      value: d[metric],
    }));
  }, [metric]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ fontSize: 28, fontWeight: 900 }}>Trends</div>
      <div style={{ opacity: 0.8, fontWeight: 800 }}>{metricLabel[metric]}</div>

      <div style={{ height: 340, border: "1px solid #eee", borderRadius: 16, padding: 12, background: "white" }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
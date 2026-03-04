import { useMemo, useState } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { mockLogs, mockUser } from "../data/mock";

type MetricKey = "heartRate" | "steps" | "temperature" | "bpOrGlucose";

const metricOptions: { key: MetricKey; label: string }[] = [
  { key: "heartRate", label: "Heart Rate (bpm)" },
  { key: "steps", label: "Steps" },
  { key: "temperature", label: "Temperature (°C)" },
  { key: "bpOrGlucose", label: "Blood Pressure / Glucose" },
];

function formatValue(metric: MetricKey, v: number) {
  if (metric === "heartRate") return `${Math.round(v)} bpm`;
  if (metric === "steps") return `${Math.round(v)}`;
  if (metric === "temperature") return `${Number(v.toFixed(1))} °C`;
  return `${Math.round(v)}`;
}

export default function Trends() {
  const [metric, setMetric] = useState<MetricKey>("heartRate");

  const last14 = useMemo(() => mockLogs.slice(-14), []);
  const today = last14[last14.length - 1];

  const chartData = useMemo(() => {
    return last14.map((d) => ({
      date: d.date.slice(5), // MM-DD
      value: d[metric],
    }));
  }, [last14, metric]);

  const avg = useMemo(() => {
    const sum = last14.reduce((s, d) => s + (d[metric] as number), 0);
    const value = sum / last14.length;
    return value;
  }, [last14, metric]);

  const minMax = useMemo(() => {
    const values = last14.map((d) => d[metric] as number);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  }, [last14, metric]);

  const headlineRight = useMemo(() => {
    if (metric === "steps") return `Goal: ${mockUser.goalSteps}`;
    if (metric === "heartRate") return "Daily";
    if (metric === "temperature") return "Daily";
    return "Daily";
  }, [metric]);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-black">Trends</h1>
        <p className="text-slate-600">
          Explore your recent health data and identify changes over time.
        </p>
      </header>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-slate-700">Metric</div>
            <div className="text-xs text-slate-500 mt-1">
              Select a metric to update the chart and summary.
            </div>
          </div>

          <select
            value={metric}
            onChange={(e) => setMetric(e.target.value as MetricKey)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold outline-none focus:border-slate-400"
          >
            {metricOptions.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs text-slate-500 font-semibold">Today</div>
            <div className="text-2xl font-black mt-1">{formatValue(metric, today[metric])}</div>
            <div className="text-xs text-slate-500 mt-2">{headlineRight}</div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs text-slate-500 font-semibold">14-day average</div>
            <div className="text-2xl font-black mt-1">{formatValue(metric, avg)}</div>
            <div className="text-xs text-slate-500 mt-2">Calculated from last 14 days</div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs text-slate-500 font-semibold">Range (14 days)</div>
            <div className="text-2xl font-black mt-1">
              {formatValue(metric, minMax.min)} – {formatValue(metric, minMax.max)}
            </div>
            <div className="text-xs text-slate-500 mt-2">Min to max values</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-sm font-bold text-slate-700 mb-3">Last 14 days</div>

          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip
                  formatter={(v) => formatValue(metric, Number(v))}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Line type="monotone" dataKey="value" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 text-xs text-slate-500">
            Tip: Use Alerts to set thresholds and track important changes.
          </div>
        </div>
      </section>
    </div>
  );
}
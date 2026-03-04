import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Toast from "../components/Toast";
import { addNotification } from "../data/notifications";
import type { MetricKey, Thresholds } from "../data/thresholds";
import { loadThresholds, saveThresholds } from "../data/thresholds";

const metricNames: Record<MetricKey, string> = {
  heartRate: "Heart Rate (bpm)",
  steps: "Steps (min/day)",
  temperature: "Temperature (°C)",
  bpOrGlucose: "Blood Pressure / Glucose",
};

export default function Alerts() {
  const [params] = useSearchParams();
  const metric = (params.get("metric") as MetricKey) || "heartRate";

  const [thresholds, setThresholds] = useState<Thresholds>(() => loadThresholds());
  const [value, setValue] = useState<number>(thresholds[metric]);

  const [toast, setToast] = useState(false);

  const currentName = useMemo(() => metricNames[metric], [metric]);

  function save() {
    const next = { ...thresholds, [metric]: value };
    setThresholds(next);
    saveThresholds(next);

    addNotification({
      title: "Alert settings updated",
      message: `${currentName} threshold set to ${value}.`,
      severity: "info",
    });

    setToast(true);
    setTimeout(() => setToast(false), 1800);
  }

  return (
    <div className="flex flex-col gap-6">
      <Toast title="Saved successfully" message="Alert threshold updated." show={toast} />

      <header>
        <h1 className="text-3xl font-black">Alerts</h1>
        <p className="text-slate-600 mt-1">
          Configure threshold alerts for your health metrics.
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-bold text-slate-700">Selected metric</div>
        <div className="mt-1 text-xl font-black">{currentName}</div>

        <div className="mt-6 grid gap-2">
          <label className="text-sm font-semibold text-slate-700">Threshold value</label>

          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-slate-400"
            placeholder="Enter value"
          />

          <div className="text-xs text-slate-500">
            Current saved value: <span className="font-semibold">{thresholds[metric]}</span>
          </div>

          <button
            onClick={save}
            className="mt-4 rounded-xl bg-blue-600 text-white font-bold py-3 hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-extrabold">Quick tips</div>
        <ul className="mt-2 list-disc pl-5 text-sm text-slate-600 space-y-1">
          <li>Set realistic thresholds to avoid too many alerts.</li>
          <li>Review your trends to adjust thresholds over time.</li>
          <li>Use history to understand what triggered alerts.</li>
        </ul>
      </div>
    </div>
  );
}
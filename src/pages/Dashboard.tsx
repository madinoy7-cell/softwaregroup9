import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { mockLogs, mockUser } from "../data/mock";
import { HeartPulse, Footprints, Thermometer, Activity } from "lucide-react";
import { addNotification } from "../data/notifications";
import type { MetricKey, Thresholds } from "../data/thresholds";
import { loadThresholds } from "../data/thresholds";
import InsightCard from "../components/InsightCard";

type BadgeTone = "ok" | "warn" | "danger";
type Badge = { label: string; tone: BadgeTone };

function MetricCard(props: {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle?: string;
  onTrend: () => void;
  onAlert: () => void;
  children?: React.ReactNode;
  badge?: Badge;
}) {
  const badgeClass =
    props.badge?.tone === "danger"
      ? "bg-red-50 text-red-700 border-red-200"
      : props.badge?.tone === "warn"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : props.badge?.tone === "ok"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "";

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-3 transition transform hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
            {props.icon}
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="text-sm font-bold text-slate-700">{props.title}</div>
              {props.badge ? (
                <span
                  className={`text-[11px] font-extrabold border rounded-full px-2 py-1 ${badgeClass}`}
                >
                  {props.badge.label}
                </span>
              ) : null}
            </div>

            {props.subtitle ? <div className="text-xs text-slate-500">{props.subtitle}</div> : null}
          </div>
        </div>

        <button
          onClick={props.onAlert}
          className="text-xs border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-100 font-semibold transition"
        >
          Set Alert
        </button>
      </div>

      <div className="text-3xl font-black">{props.value}</div>

      {props.children}

      <button
        onClick={props.onTrend}
        className="text-sm font-semibold border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-100 w-fit transition"
      >
        View trend →
      </button>
    </div>
  );
}

function fmt(metric: MetricKey, v: number) {
  if (metric === "heartRate") return `${Math.round(v)} bpm`;
  if (metric === "steps") return `${Math.round(v)}`;
  if (metric === "temperature") return `${Number(v.toFixed(1))} °C`;
  return `${Math.round(v)}`;
}

function badgeFromComparison(
  isBad: boolean,
  isDanger: boolean,
  okLabel: string,
  badLabel: string
): Badge {
  if (!isBad) return { label: okLabel, tone: "ok" };
  return { label: badLabel, tone: isDanger ? "danger" : "warn" };
}

export default function Dashboard() {
  const nav = useNavigate();
  const today = mockLogs[mockLogs.length - 1];

  const [thresholds, setThresholds] = useState<Thresholds>(() => loadThresholds());

  useEffect(() => {
    setThresholds(loadThresholds());
  }, []);

  // auto-log breaches once per session per date
  useEffect(() => {
    const key = "vhc_last_breach_check";
    const last = sessionStorage.getItem(key);
    if (last === today.date) return;

    const breaches: Array<{ title: string; message: string; severity: "warning" | "danger" }> = [];

    if (today.heartRate > thresholds.heartRate) {
      breaches.push({
        title: "High heart rate detected",
        message: `Heart rate is ${today.heartRate} bpm (threshold: ${thresholds.heartRate}).`,
        severity: today.heartRate >= thresholds.heartRate + 20 ? "danger" : "warning",
      });
    }

    if (today.steps < thresholds.steps) {
      breaches.push({
        title: "Low activity detected",
        message: `Steps are ${today.steps} (threshold: ${thresholds.steps}).`,
        severity: today.steps <= thresholds.steps - 2000 ? "danger" : "warning",
      });
    }

    if (today.temperature > thresholds.temperature) {
      breaches.push({
        title: "High temperature detected",
        message: `Temperature is ${Number(today.temperature.toFixed(1))} °C (threshold: ${thresholds.temperature}).`,
        severity: today.temperature >= thresholds.temperature + 0.7 ? "danger" : "warning",
      });
    }

    if (today.bpOrGlucose > thresholds.bpOrGlucose) {
      breaches.push({
        title: `${mockUser.selectedBpOrGlucoseLabel} threshold exceeded`,
        message: `Value is ${today.bpOrGlucose} (threshold: ${thresholds.bpOrGlucose}).`,
        severity: today.bpOrGlucose >= thresholds.bpOrGlucose + 25 ? "danger" : "warning",
      });
    }

    breaches.forEach((b) => {
      addNotification({
        title: b.title,
        message: b.message,
        severity: b.severity,
      });
    });

    sessionStorage.setItem(key, today.date);
  }, [today, thresholds]);

  const temperature = Number(today.temperature.toFixed(1));
  const stepsProgress = Math.min(100, Math.round((today.steps / mockUser.goalSteps) * 100));

  const weekLogs = useMemo(() => mockLogs.slice(-7), []);
  const prevWeekLogs = useMemo(() => mockLogs.slice(-14, -7), []);

  const avg = (arr: number[]) => arr.reduce((s, x) => s + x, 0) / Math.max(1, arr.length);

  const avgHeart = Math.round(avg(weekLogs.map((d) => d.heartRate)));
  const avgSteps = Math.round(avg(weekLogs.map((d) => d.steps)));

  const prevAvgHeart = Math.round(avg(prevWeekLogs.map((d) => d.heartRate)));
  const prevAvgSteps = Math.round(avg(prevWeekLogs.map((d) => d.steps)));

  const heartDelta = avgHeart - prevAvgHeart;
  const stepsDelta = avgSteps - prevAvgSteps;

  const heartBadge = badgeFromComparison(
    today.heartRate > thresholds.heartRate,
    today.heartRate >= thresholds.heartRate + 20,
    "Normal",
    "Above threshold"
  );

  const stepsBadge = badgeFromComparison(
    today.steps < thresholds.steps,
    today.steps <= thresholds.steps - 2000,
    "On track",
    "Below threshold"
  );

  const tempBadge = badgeFromComparison(
    today.temperature > thresholds.temperature,
    today.temperature >= thresholds.temperature + 0.7,
    "Normal",
    "Above threshold"
  );

  const bpBadge = badgeFromComparison(
    today.bpOrGlucose > thresholds.bpOrGlucose,
    today.bpOrGlucose >= thresholds.bpOrGlucose + 25,
    "Normal",
    "Above threshold"
  );

  // Insights
  const insights = useMemo(() => {
    const items: Array<{ title: string; message: string; tone: "neutral" | "positive" | "negative" | "warning" }> = [];

    // heart trend insight
    if (Number.isFinite(prevAvgHeart) && prevAvgHeart > 0) {
      if (heartDelta >= 5) {
        items.push({
          title: "Heart rate increased",
          message: `Your 7-day average heart rate is up by ${heartDelta} bpm compared to the previous week.`,
          tone: "warning",
        });
      } else if (heartDelta <= -5) {
        items.push({
          title: "Heart rate improved",
          message: `Your 7-day average heart rate is down by ${Math.abs(heartDelta)} bpm compared to the previous week.`,
          tone: "positive",
        });
      } else {
        items.push({
          title: "Heart rate is stable",
          message: "Your average heart rate is similar to last week.",
          tone: "neutral",
        });
      }
    }

    // steps trend insight
    if (Number.isFinite(prevAvgSteps) && prevAvgSteps > 0) {
      if (stepsDelta >= 800) {
        items.push({
          title: "Great activity week",
          message: `You walked about ${stepsDelta} more steps per day on average than last week.`,
          tone: "positive",
        });
      } else if (stepsDelta <= -800) {
        items.push({
          title: "Activity decreased",
          message: `You walked about ${Math.abs(stepsDelta)} fewer steps per day on average than last week.`,
          tone: "negative",
        });
      } else {
        items.push({
          title: "Steps are steady",
          message: "Your average steps are close to last week.",
          tone: "neutral",
        });
      }
    }

    // temperature / bp quick warnings if above thresholds
    if (today.temperature > thresholds.temperature) {
      items.push({
        title: "Temperature above threshold",
        message: `Today's temperature is ${Number(today.temperature.toFixed(1))} °C. Consider rest and hydration.`,
        tone: "warning",
      });
    }

    if (today.bpOrGlucose > thresholds.bpOrGlucose) {
      items.push({
        title: `${mockUser.selectedBpOrGlucoseLabel} elevated`,
        message: `Today's value is ${today.bpOrGlucose}. Review your trends and consider adjusting your alert threshold.`,
        tone: "warning",
      });
    }

    return items.slice(0, 3);
  }, [heartDelta, stepsDelta, prevAvgHeart, prevAvgSteps, today.temperature, today.bpOrGlucose, thresholds, today]);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-black">Dashboard</h1>
        <p className="text-slate-600">
          Welcome, {mockUser.name}. <span className="font-semibold">Date:</span> {today.date}
        </p>
        <p className="text-xs text-slate-500">
          Thresholds are loaded from Alerts. Breaches are logged in Notification History.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {insights.map((i, idx) => (
          <InsightCard key={idx} title={i.title} message={i.message} tone={i.tone} />
        ))}
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 className="font-bold text-lg">Weekly Health Summary</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Average Heart Rate</div>
            <div className="text-2xl font-black mt-1">{avgHeart} bpm</div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Average Daily Steps</div>
            <div className="text-2xl font-black mt-1">{avgSteps}</div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={<HeartPulse className="w-6 h-6" />}
          title="Heart Rate"
          value={fmt("heartRate", today.heartRate)}
          subtitle={`Threshold: ${thresholds.heartRate} bpm`}
          badge={heartBadge}
          onTrend={() => nav("/trends?metric=heartRate")}
          onAlert={() => nav("/alerts?metric=heartRate")}
        />

        <MetricCard
          icon={<Footprints className="w-6 h-6" />}
          title="Steps"
          value={fmt("steps", today.steps)}
          subtitle={`Threshold: ${thresholds.steps} | Goal: ${mockUser.goalSteps}`}
          badge={stepsBadge}
          onTrend={() => nav("/trends?metric=steps")}
          onAlert={() => nav("/alerts?metric=steps")}
        >
          <div className="mt-1">
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-green-500" style={{ width: `${stepsProgress}%` }} />
            </div>
            <div className="text-xs text-slate-500 mt-1">{stepsProgress}% of daily goal</div>
          </div>
        </MetricCard>

        <MetricCard
          icon={<Thermometer className="w-6 h-6" />}
          title="Temperature"
          value={fmt("temperature", temperature)}
          subtitle={`Threshold: ${thresholds.temperature} °C`}
          badge={tempBadge}
          onTrend={() => nav("/trends?metric=temperature")}
          onAlert={() => nav("/alerts?metric=temperature")}
        />

        <MetricCard
          icon={<Activity className="w-6 h-6" />}
          title={mockUser.selectedBpOrGlucoseLabel}
          value={fmt("bpOrGlucose", today.bpOrGlucose)}
          subtitle={`Threshold: ${thresholds.bpOrGlucose}`}
          badge={bpBadge}
          onTrend={() => nav("/trends?metric=bpOrGlucose")}
          onAlert={() => nav("/alerts?metric=bpOrGlucose")}
        />
      </section>
    </div>
  );
}
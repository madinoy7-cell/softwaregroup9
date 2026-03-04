import { useNavigate } from "react-router-dom"
import { mockLogs, mockUser } from "../data/mock"

function MetricCard(props: {
  title: string
  value: string
  subtitle?: string
  onTrend: () => void
  onAlert: () => void
  children?: React.ReactNode
}) {
  const { title, value, subtitle, onTrend, onAlert, children } = props

  return (
    <div
      style={{
        border: "1px solid #e6e6e6",
        borderRadius: 16,
        padding: 16,
        display: "grid",
        gap: 10,
        background: "white",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>{title}</div>
          {subtitle && (
            <div style={{ fontSize: 12, opacity: 0.7 }}>{subtitle}</div>
          )}
        </div>

        <button
          onClick={onAlert}
          style={{
            borderRadius: 10,
            border: "1px solid #ddd",
            padding: "6px 10px",
            cursor: "pointer",
            background: "white",
            fontWeight: 700,
          }}
        >
          Set Alert
        </button>
      </div>

      <div style={{ fontSize: 28, fontWeight: 900 }}>{value}</div>

      {children}

      <button
        onClick={onTrend}
        style={{
          borderRadius: 10,
          border: "1px solid #ddd",
          padding: "8px 10px",
          cursor: "pointer",
          width: "fit-content",
          background: "white",
          fontWeight: 700,
        }}
      >
        View trend →
      </button>
    </div>
  )
}

export default function Dashboard() {
  const nav = useNavigate()

  const today = mockLogs[mockLogs.length - 1]

  const stepsProgress = Math.min(
    100,
    Math.round((today.steps / mockUser.goalSteps) * 100)
  )

  const weekLogs = mockLogs.slice(-7)

  const avgHeart = Math.round(
    weekLogs.reduce((sum, d) => sum + d.heartRate, 0) / weekLogs.length
  )

  const avgSteps = Math.round(
    weekLogs.reduce((sum, d) => sum + d.steps, 0) / weekLogs.length
  )

  // FIX TEMPERATURE DISPLAY
  const temperature = Number(today.temperature.toFixed(1))

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <div>
        <div style={{ fontSize: 30, fontWeight: 900 }}>Dashboard</div>
        <div style={{ opacity: 0.7 }}>
          Welcome, {mockUser.name}. Date: {today.date}
        </div>
      </div>

      <div
        style={{
          border: "1px solid #eee",
          padding: 16,
          borderRadius: 14,
          background: "white",
        }}
      >
        <h2>Weekly Health Summary</h2>

        <div>Average Heart Rate: {avgHeart} bpm</div>
        <div>Average Daily Steps: {avgSteps}</div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 14,
        }}
      >
        <MetricCard
          title="Heart Rate"
          value={`${today.heartRate} bpm`}
          subtitle="Daily"
          onTrend={() => nav("/trends?metric=heartRate")}
          onAlert={() => nav("/alerts?metric=heartRate")}
        />

        <MetricCard
          title="Steps"
          value={`${today.steps}`}
          subtitle={`Goal: ${mockUser.goalSteps}`}
          onTrend={() => nav("/trends?metric=steps")}
          onAlert={() => nav("/alerts?metric=steps")}
        >
          <div
            style={{
              height: 10,
              background: "#eee",
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${stepsProgress}%`,
                background: "#4CAF50",
                height: "100%",
              }}
            />
          </div>

          <div style={{ fontSize: 12 }}>
            {stepsProgress}% of daily goal
          </div>
        </MetricCard>

        <MetricCard
          title="Temperature"
          value={`${temperature} °C`}
          subtitle="Daily"
          onTrend={() => nav("/trends?metric=temperature")}
          onAlert={() => nav("/alerts?metric=temperature")}
        />

        <MetricCard
          title={mockUser.selectedBpOrGlucoseLabel}
          value={`${today.bpOrGlucose}`}
          subtitle="Daily"
          onTrend={() => nav("/trends?metric=bpOrGlucose")}
          onAlert={() => nav("/alerts?metric=bpOrGlucose")}
        />
      </div>
    </div>
  )
}
import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { thresholds } from "../data/store"

export default function Alerts() {
  const [params] = useSearchParams()
  const metric = params.get("metric") || "heartRate"

  const [value, setValue] = useState(thresholds[metric as keyof typeof thresholds])
  const [saved, setSaved] = useState(false)

  function saveThreshold() {
    thresholds[metric as keyof typeof thresholds] = Number(value)
    setSaved(true)

    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      <h1>Alert Settings</h1>

      <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 12 }}>

        <div style={{ fontWeight: 700 }}>
          Metric: {metric}
        </div>

        <input
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          style={{
            padding: 10,
            borderRadius: 10,
            border: "1px solid #ccc",
            marginTop: 10,
            width: "100%"
          }}
        />

        <button
          onClick={saveThreshold}
          style={{
            marginTop: 12,
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #ccc",
            cursor: "pointer"
          }}
        >
          Save
        </button>

        {saved && (
          <div style={{ marginTop: 10, color: "green", fontWeight: 600 }}>
            Saved successfully
          </div>
        )}

      </div>
    </div>
  )
}
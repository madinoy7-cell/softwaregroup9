import { notifications } from "../data/store"

export default function History() {
  return (
    <div>

      <h1>Notification History</h1>

      {notifications.length === 0 && (
        <p>No alerts yet</p>
      )}

      {notifications.map((n, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #eee",
            padding: 12,
            borderRadius: 10,
            marginTop: 10
          }}
        >
          {n}
        </div>
      ))}

    </div>
  )
}
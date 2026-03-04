import { mockUser } from "../data/mock";

export default function Profile() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 28, fontWeight: 900 }}>Profile</div>

      <div style={{ border: "1px solid #eee", borderRadius: 16, padding: 14, display: "grid", gap: 8, background: "white" }}>
        <div><b>Age:</b> {mockUser.age}</div>
        <div><b>Height:</b> {mockUser.heightCm} cm</div>
        <div><b>Weight:</b> {mockUser.weightKg} kg</div>
        <div><b>Daily steps goal:</b> {mockUser.goalSteps}</div>
      </div>
    </div>
  );
}
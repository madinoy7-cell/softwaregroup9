import type { DailyLog, UserProfile } from "../types/health";

export const mockUser: UserProfile = {
  id: "u1",
  name: "User",
  age: 21,
  heightCm: 175,
  weightKg: 72,
  goalSteps: 10000,
  selectedBpOrGlucoseLabel: "Blood Pressure",
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export const mockLogs: DailyLog[] = Array.from({ length: 30 }).map((_, i) => {
  const day = 30 - i;
  const date = `2026-03-${pad(day)}`;
  return {
    date,
    heartRate: 60 + Math.round(Math.random() * 40),
    steps: 3000 + Math.round(Math.random() * 9000),
    temperature: 36.2 + Math.round(Math.random() * 18) / 10,
    bpOrGlucose: 95 + Math.round(Math.random() * 70),
  };
});
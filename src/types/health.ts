export type BiomarkerKey = "heartRate" | "steps" | "temperature" | "bpOrGlucose";

export type DailyLog = {
  date: string; // YYYY-MM-DD
  heartRate: number;
  steps: number;
  temperature: number;
  bpOrGlucose: number;
};

export type UserProfile = {
  id: string;
  name: string;
  age: number;
  heightCm: number;
  weightKg: number;
  goalSteps: number;
  selectedBpOrGlucoseLabel: "Blood Pressure" | "Glucose";
};
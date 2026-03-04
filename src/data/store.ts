import { mockLogs } from "./mock";

export type Thresholds = {
  heartRate: number
  steps: number
  temperature: number
  bpOrGlucose: number
}

export const thresholds: Thresholds = {
  heartRate: 120,
  steps: 5000,
  temperature: 37.5,
  bpOrGlucose: 140,
}

export const notifications: string[] = []

export function checkAlerts() {
  const today = mockLogs[mockLogs.length - 1]

  if (today.heartRate > thresholds.heartRate) {
    notifications.push(`High heart rate detected: ${today.heartRate} bpm`)
  }

  if (today.steps < thresholds.steps) {
    notifications.push(`Low activity detected: ${today.steps} steps`)
  }

  if (today.temperature > thresholds.temperature) {
    notifications.push(`High temperature detected: ${today.temperature} °C`)
  }

  if (today.bpOrGlucose > thresholds.bpOrGlucose) {
    notifications.push(`Health metric exceeded threshold`)
  }
}
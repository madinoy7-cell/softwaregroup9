export type MetricKey = "heartRate" | "steps" | "temperature" | "bpOrGlucose";

export type Thresholds = Record<MetricKey, number>;

export const DEFAULT_THRESHOLDS: Thresholds = {
  heartRate: 120,
  steps: 6000,
  temperature: 37.5,
  bpOrGlucose: 140,
};

const KEY = "vhc_thresholds_v1";

export function loadThresholds(): Thresholds {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_THRESHOLDS;
    const parsed = JSON.parse(raw) as Partial<Thresholds>;
    return { ...DEFAULT_THRESHOLDS, ...parsed };
  } catch {
    return DEFAULT_THRESHOLDS;
  }
}

export function saveThresholds(th: Thresholds) {
  localStorage.setItem(KEY, JSON.stringify(th));
}
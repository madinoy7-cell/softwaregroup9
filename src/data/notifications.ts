export type Severity = "info" | "warning" | "danger";

export type NotificationItem = {
  id: string;
  createdAt: string; // ISO string
  title: string;
  message: string;
  severity: Severity;
};

const KEY = "vhc_notifications_v1";

function load(): NotificationItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as NotificationItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function save(items: NotificationItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function listNotifications(): NotificationItem[] {
  return load().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function addNotification(input: Omit<NotificationItem, "id" | "createdAt">) {
  const items = load();
  const item: NotificationItem = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };
  items.push(item);
  save(items);
}

export function clearNotifications() {
  save([]);
}
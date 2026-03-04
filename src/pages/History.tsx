import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Info, ShieldAlert, Trash2 } from "lucide-react";
import type { NotificationItem, Severity } from "../data/notifications";
import { clearNotifications, listNotifications } from "../data/notifications";

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString();
}

function severityStyles(sev: Severity) {
  if (sev === "danger") {
    return {
      badge: "bg-red-50 text-red-700 border-red-200",
      icon: <ShieldAlert className="w-5 h-5 text-red-600" />,
    };
  }
  if (sev === "warning") {
    return {
      badge: "bg-amber-50 text-amber-800 border-amber-200",
      icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
    };
  }
  return {
    badge: "bg-slate-50 text-slate-700 border-slate-200",
    icon: <Info className="w-5 h-5 text-slate-600" />,
  };
}

export default function History() {
  const [items, setItems] = useState<NotificationItem[]>([]);

  function refresh() {
    setItems(listNotifications());
  }

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 800);
    return () => clearInterval(t);
  }, []);

  const empty = useMemo(() => items.length === 0, [items]);

  function clearAll() {
    clearNotifications();
    refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black">Notification History</h1>
          <p className="text-slate-600 mt-1">
            Review saved changes and triggered alerts.
          </p>
        </div>

        <button
          onClick={clearAll}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold hover:bg-slate-50 transition"
          title="Clear notification history"
        >
          <Trash2 className="w-4 h-4" />
          Clear all
        </button>
      </header>

      {empty ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-lg font-extrabold">No notifications yet</div>
          <div className="text-slate-600 mt-1">
            When you save alert settings or the app detects a threshold breach, items will appear here.
          </div>
        </div>
      ) : (
        <div className="grid gap-3">
          {items.map((n) => {
            const s = severityStyles(n.severity);

            return (
              <div
                key={n.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex gap-4"
              >
                <div className="mt-1">{s.icon}</div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-sm font-extrabold">{n.title}</div>
                    <span className={`text-xs font-bold border rounded-full px-2 py-1 ${s.badge}`}>
                      {n.severity.toUpperCase()}
                    </span>
                  </div>

                  <div className="text-sm text-slate-600 mt-1">{n.message}</div>
                  <div className="text-xs text-slate-400 mt-2">{formatTime(n.createdAt)}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
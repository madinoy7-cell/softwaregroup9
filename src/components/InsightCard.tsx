import { Lightbulb, TrendingUp, TrendingDown, ShieldAlert } from "lucide-react";

type Tone = "neutral" | "positive" | "negative" | "warning";

function toneClasses(tone: Tone) {
  if (tone === "positive") return "bg-emerald-50 border-emerald-200 text-emerald-800";
  if (tone === "negative") return "bg-rose-50 border-rose-200 text-rose-800";
  if (tone === "warning") return "bg-amber-50 border-amber-200 text-amber-900";
  return "bg-slate-50 border-slate-200 text-slate-800";
}

function toneIcon(tone: Tone) {
  if (tone === "positive") return <TrendingUp className="w-5 h-5" />;
  if (tone === "negative") return <TrendingDown className="w-5 h-5" />;
  if (tone === "warning") return <ShieldAlert className="w-5 h-5" />;
  return <Lightbulb className="w-5 h-5" />;
}

export default function InsightCard(props: {
  title: string;
  message: string;
  tone: Tone;
}) {
  return (
    <div className={`rounded-2xl border p-5 ${toneClasses(props.tone)}`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{toneIcon(props.tone)}</div>
        <div>
          <div className="text-sm font-extrabold">{props.title}</div>
          <div className="text-sm mt-1 opacity-90">{props.message}</div>
        </div>
      </div>
    </div>
  );
}
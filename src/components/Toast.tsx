export default function Toast(props: {
  title: string;
  message?: string;
  show: boolean;
}) {
  if (!props.show) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-lg px-4 py-3 w-[340px]">
        <div className="text-sm font-extrabold text-slate-900">{props.title}</div>
        {props.message ? (
          <div className="text-sm text-slate-600 mt-1">{props.message}</div>
        ) : null}
      </div>
    </div>
  );
}
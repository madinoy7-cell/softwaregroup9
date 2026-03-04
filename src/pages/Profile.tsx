import { mockUser } from "../data/mock";

export default function Profile() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-black">Profile</h1>
        <p className="text-slate-600 mt-1">
          Manage personal information and goals.
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-bold text-slate-700">Personal</div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Name</div>
            <div className="text-lg font-black mt-1">{mockUser.name}</div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Age</div>
            <div className="text-lg font-black mt-1">{mockUser.age}</div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Height</div>
            <div className="text-lg font-black mt-1">{mockUser.heightCm} cm</div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Weight</div>
            <div className="text-lg font-black mt-1">{mockUser.weightKg} kg</div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:col-span-2">
            <div className="text-xs text-slate-500">Daily steps goal</div>
            <div className="text-lg font-black mt-1">{mockUser.goalSteps}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
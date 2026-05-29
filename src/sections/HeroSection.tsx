import { DashboardData, TrainingStatus } from "../types/dashboard";
import { StatusBadge } from "../components/StatusBadge";

interface HeroSectionProps {
  data: DashboardData;
  status: TrainingStatus;
}

export function HeroSection({ data, status }: HeroSectionProps) {
  return (
    <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-summit-800/95 via-summit-700/90 to-summit-600/85 p-6 shadow-ridge md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-ridge-300">Summit Intelligence</p>
          <h1 className="mt-2 text-3xl font-semibold text-ridge-100 md:text-4xl">{data.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-ridge-200 md:text-base">{data.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={status} />
          <button className="rounded-full bg-pulse-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-pulse-400">
            查看详细建议
          </button>
        </div>
      </div>
    </header>
  );
}

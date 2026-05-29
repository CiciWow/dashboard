import { useMemo, useState } from "react";
import { HeroSection } from "./sections/HeroSection";
import { ActivitySection } from "./sections/ActivitySection";
import { DecisionSection } from "./sections/DecisionSection";
import { PhysiologySection } from "./sections/PhysiologySection";
import { ExploreSection } from "./sections/ExploreSection";
import { TimeWindow, TrainingStatus } from "./types/dashboard";
import { getDashboardData, statusLabels } from "./utils/dataAdapter";

const timeWindowLabels: Record<TimeWindow, string> = {
  today: "今日",
  "7d": "7天",
  "28d": "28天"
};

const statuses: TrainingStatus[] = ["recovery", "ready", "overload"];
const windows: TimeWindow[] = ["today", "7d", "28d"];

function App() {
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("today");
  const [status, setStatus] = useState<TrainingStatus>("ready");
  const data = useMemo(() => getDashboardData(timeWindow, status), [timeWindow, status]);

  return (
    <div className="min-h-screen bg-terrain text-ridge-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8 lg:px-10">
        <div className="animate-fadeUp">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {windows.map((windowId) => (
                <button
                  key={windowId}
                  onClick={() => setTimeWindow(windowId)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                    timeWindow === windowId
                      ? "bg-pulse-500 text-white ring-pulse-400/60"
                      : "bg-summit-700/70 text-ridge-200 ring-white/10 hover:bg-summit-600/80"
                  }`}
                >
                  {timeWindowLabels[windowId]}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {statuses.map((statusId) => (
                <button
                  key={statusId}
                  onClick={() => setStatus(statusId)}
                  className={`rounded-full px-3 py-2 text-sm ring-1 transition ${
                    status === statusId
                      ? "bg-white/15 text-white ring-white/40"
                      : "bg-summit-700/60 text-ridge-300 ring-white/10 hover:text-ridge-100"
                  }`}
                >
                  {statusLabels[statusId]}
                </button>
              ))}
            </div>
          </div>
          <HeroSection data={data} status={status} />
        </div>

        <div className="grid animate-fadeUp gap-6 [animation-delay:120ms] lg:grid-cols-2">
          <ActivitySection metrics={data.activityMetrics} />
          <DecisionSection decision={data.recoveryDecision} />
        </div>

        <div className="animate-fadeUp [animation-delay:180ms]">
          <PhysiologySection signals={data.physiologySignals} />
        </div>

        <div className="animate-fadeUp [animation-delay:240ms]">
          <ExploreSection notes={data.environmentNotes} />
        </div>
      </div>
    </div>
  );
}

export default App;

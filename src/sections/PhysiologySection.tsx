import { Panel } from "../components/Panel";
import { MetricCard } from "../components/MetricCard";
import { PhysiologySignals } from "../types/dashboard";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface PhysiologySectionProps {
  signals: PhysiologySignals;
}

export function PhysiologySection({ signals }: PhysiologySectionProps) {
  return (
    <Panel title="生理数据洞察" subtitle="恢复能力与压力平衡">
      <div className="grid gap-4 lg:grid-cols-[1fr,1.1fr]">
        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="静息心率" value={String(signals.restingHeartRate)} unit="bpm" />
          <MetricCard label="HRV" value={String(signals.hrvMs)} unit="ms" />
          <MetricCard label="睡眠恢复" value={String(signals.sleepRecoveryScore)} unit="/100" />
          <MetricCard label="能量/压力" value={`${signals.energyIndex}/${signals.stressIndex}`} />
        </div>
        <div className="h-60 rounded-2xl bg-summit-700/70 p-3 ring-1 ring-white/10">
          <p className="mb-2 text-xs uppercase tracking-[0.14em] text-ridge-300">心率与HRV趋势</p>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={signals.hrTrend}>
              <XAxis dataKey="day" stroke="#A4B5BB" />
              <YAxis stroke="#A4B5BB" />
              <Tooltip
                contentStyle={{ background: "#10181B", border: "1px solid rgba(255,255,255,0.15)", color: "#D5DFE2" }}
              />
              <Line type="monotone" dataKey="bpm" stroke="#70D7FF" strokeWidth={2.2} dot={false} />
              <Line type="monotone" dataKey="hrv" stroke="#57D4A6" strokeWidth={2.2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Panel>
  );
}

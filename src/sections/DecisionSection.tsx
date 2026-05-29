import { Panel } from "../components/Panel";
import { RecoveryDecision } from "../types/dashboard";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface DecisionSectionProps {
  decision: RecoveryDecision;
}

export function DecisionSection({ decision }: DecisionSectionProps) {
  return (
    <Panel title="运动决策辅助" subtitle="训练强度与恢复建议">
      <div className="grid gap-4 lg:grid-cols-[1fr,1.1fr]">
        <div className="space-y-3 rounded-2xl bg-summit-700/80 p-4 ring-1 ring-white/10">
          <p className="text-xs uppercase tracking-[0.14em] text-ridge-300">下一次训练建议</p>
          <p className="text-lg font-semibold text-ridge-100">{decision.suggestedSession}</p>
          <ul className="space-y-2 text-sm text-ridge-200">
            <li>恢复剩余: {decision.recoveryHoursLeft} 小时</li>
            <li>过载风险: {decision.overloadRisk}%</li>
            <li>建议训练窗口: {decision.nextTrainingWindow}</li>
          </ul>
        </div>
        <div className="h-56 rounded-2xl bg-summit-700/70 p-3 ring-1 ring-white/10">
          <p className="mb-2 text-xs uppercase tracking-[0.14em] text-ridge-300">强度区间分布</p>
          <ResponsiveContainer width="100%" height="88%">
            <BarChart data={decision.intensityZones}>
              <CartesianGrid stroke="rgba(255,255,255,0.12)" strokeDasharray="2 4" />
              <XAxis dataKey="zone" stroke="#A4B5BB" />
              <YAxis stroke="#A4B5BB" />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.06)" }}
                contentStyle={{ background: "#10181B", border: "1px solid rgba(255,255,255,0.15)", color: "#D5DFE2" }}
              />
              <Bar dataKey="minutes" fill="#F26A2C" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Panel>
  );
}

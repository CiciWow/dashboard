import { MetricCard } from "../components/MetricCard";
import { Panel } from "../components/Panel";
import { ActivityMetrics } from "../types/dashboard";

interface ActivitySectionProps {
  metrics: ActivityMetrics;
}

export function ActivitySection({ metrics }: ActivitySectionProps) {
  return (
    <Panel title="基础运动数据" subtitle="高可信训练摘要">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <MetricCard label="距离" value={metrics.distanceKm.toFixed(1)} unit="km" />
        <MetricCard label="时长" value={metrics.durationHours.toFixed(1)} unit="h" />
        <MetricCard label="爬升" value={String(metrics.ascentM)} unit="m" />
        <MetricCard label="平均配速" value={metrics.avgPace} />
        <MetricCard label="步频" value={String(metrics.cadenceSpm)} unit="spm" />
        <MetricCard label="训练负荷" value={String(metrics.loadScore)} />
      </div>
    </Panel>
  );
}

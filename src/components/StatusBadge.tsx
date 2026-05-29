import { TrainingStatus } from "../types/dashboard";
import { statusLabels } from "../utils/dataAdapter";

const palette: Record<TrainingStatus, string> = {
  recovery: "bg-state-recovery/20 text-state-recovery ring-state-recovery/40",
  ready: "bg-state-ready/20 text-state-ready ring-state-ready/40",
  overload: "bg-state-overload/20 text-state-overload ring-state-overload/40"
};

interface StatusBadgeProps {
  status: TrainingStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${palette[status]}`}>
      {statusLabels[status]}
    </span>
  );
}

import { mockDashboardSet } from "../data/mockData";
import { DashboardData, TimeWindow, TrainingStatus } from "../types/dashboard";

export function getDashboardData(
  timeWindow: TimeWindow,
  status: TrainingStatus
): DashboardData {
  return mockDashboardSet[timeWindow][status];
}

export const statusLabels: Record<TrainingStatus, string> = {
  recovery: "恢复中",
  ready: "可训练",
  overload: "高负荷预警"
};

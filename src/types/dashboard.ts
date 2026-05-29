export type TimeWindow = "today" | "7d" | "28d";
export type TrainingStatus = "recovery" | "ready" | "overload";

export interface ActivityMetrics {
  distanceKm: number;
  durationHours: number;
  ascentM: number;
  avgPace: string;
  cadenceSpm: number;
  loadScore: number;
}

export interface RecoveryDecision {
  status: TrainingStatus;
  recoveryHoursLeft: number;
  overloadRisk: number;
  suggestedSession: string;
  nextTrainingWindow: string;
  intensityZones: Array<{ zone: string; minutes: number }>;
}

export interface PhysiologySignals {
  restingHeartRate: number;
  hrvMs: number;
  sleepRecoveryScore: number;
  energyIndex: number;
  stressIndex: number;
  hrTrend: Array<{ day: string; bpm: number; hrv: number }>;
}

export interface DashboardData {
  title: string;
  subtitle: string;
  activityMetrics: ActivityMetrics;
  recoveryDecision: RecoveryDecision;
  physiologySignals: PhysiologySignals;
  environmentNotes: string[];
}

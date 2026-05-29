import { DashboardData, TimeWindow, TrainingStatus } from "../types/dashboard";

type StateMap = Record<TrainingStatus, DashboardData>;
export type MockDashboardSet = Record<TimeWindow, StateMap>;

export const mockDashboardSet: MockDashboardSet = {
  today: {
    recovery: {
      title: "高海拔徒步恢复日",
      subtitle: "恢复中 | 关注睡眠质量和低强度活动",
      activityMetrics: {
        distanceKm: 8.4,
        durationHours: 1.6,
        ascentM: 412,
        avgPace: "11'20\"/km",
        cadenceSpm: 148,
        loadScore: 56
      },
      recoveryDecision: {
        status: "recovery",
        recoveryHoursLeft: 18,
        overloadRisk: 28,
        suggestedSession: "40分钟低心率徒步 + 15分钟灵活性训练",
        nextTrainingWindow: "明日 07:00 - 09:00",
        intensityZones: [
          { zone: "Z1", minutes: 46 },
          { zone: "Z2", minutes: 18 },
          { zone: "Z3", minutes: 6 },
          { zone: "Z4", minutes: 0 }
        ]
      },
      physiologySignals: {
        restingHeartRate: 51,
        hrvMs: 69,
        sleepRecoveryScore: 81,
        energyIndex: 74,
        stressIndex: 29,
        hrTrend: [
          { day: "Mon", bpm: 53, hrv: 64 },
          { day: "Tue", bpm: 52, hrv: 66 },
          { day: "Wed", bpm: 50, hrv: 70 },
          { day: "Thu", bpm: 51, hrv: 68 },
          { day: "Fri", bpm: 51, hrv: 69 }
        ]
      },
      environmentNotes: [
        "风速偏大，建议降低暴露脊线时间",
        "补水目标 600-800ml/小时",
        "可优先选择林线以下低强度路线"
      ]
    },
    ready: {
      title: "越野耐力训练窗口",
      subtitle: "可训练 | 身体状态稳定，可安排中长距离",
      activityMetrics: {
        distanceKm: 14.7,
        durationHours: 2.1,
        ascentM: 732,
        avgPace: "8'46\"/km",
        cadenceSpm: 162,
        loadScore: 88
      },
      recoveryDecision: {
        status: "ready",
        recoveryHoursLeft: 7,
        overloadRisk: 18,
        suggestedSession: "90分钟起伏越野跑，Z2为主，末段10分钟Z3",
        nextTrainingWindow: "今日 17:30 - 19:30",
        intensityZones: [
          { zone: "Z1", minutes: 20 },
          { zone: "Z2", minutes: 62 },
          { zone: "Z3", minutes: 24 },
          { zone: "Z4", minutes: 7 }
        ]
      },
      physiologySignals: {
        restingHeartRate: 49,
        hrvMs: 74,
        sleepRecoveryScore: 87,
        energyIndex: 83,
        stressIndex: 22,
        hrTrend: [
          { day: "Mon", bpm: 50, hrv: 72 },
          { day: "Tue", bpm: 49, hrv: 73 },
          { day: "Wed", bpm: 49, hrv: 75 },
          { day: "Thu", bpm: 48, hrv: 76 },
          { day: "Fri", bpm: 49, hrv: 74 }
        ]
      },
      environmentNotes: [
        "气温适中，适合安排长时间有氧",
        "海拔爬升可控在 700-900m 区间",
        "建议补给节奏每 35 分钟一次"
      ]
    },
    overload: {
      title: "高负荷预警日",
      subtitle: "高负荷预警 | 建议主动降载并延长恢复",
      activityMetrics: {
        distanceKm: 18.2,
        durationHours: 2.8,
        ascentM: 1010,
        avgPace: "8'10\"/km",
        cadenceSpm: 166,
        loadScore: 123
      },
      recoveryDecision: {
        status: "overload",
        recoveryHoursLeft: 30,
        overloadRisk: 74,
        suggestedSession: "仅安排30分钟恢复步行，避免阈值强度",
        nextTrainingWindow: "后天 08:00 以后",
        intensityZones: [
          { zone: "Z1", minutes: 16 },
          { zone: "Z2", minutes: 36 },
          { zone: "Z3", minutes: 27 },
          { zone: "Z4", minutes: 19 }
        ]
      },
      physiologySignals: {
        restingHeartRate: 57,
        hrvMs: 51,
        sleepRecoveryScore: 58,
        energyIndex: 41,
        stressIndex: 67,
        hrTrend: [
          { day: "Mon", bpm: 52, hrv: 61 },
          { day: "Tue", bpm: 54, hrv: 58 },
          { day: "Wed", bpm: 56, hrv: 54 },
          { day: "Thu", bpm: 57, hrv: 52 },
          { day: "Fri", bpm: 57, hrv: 51 }
        ]
      },
      environmentNotes: [
        "晨间静息心率抬升，建议减少训练刺激",
        "夜间恢复不足，优先保证睡眠时长",
        "若48小时内指标未回升，继续降低训练量"
      ]
    }
  },
  "7d": {} as StateMap,
  "28d": {} as StateMap
};

mockDashboardSet["7d"] = {
  recovery: { ...mockDashboardSet.today.recovery, activityMetrics: { ...mockDashboardSet.today.recovery.activityMetrics, distanceKm: 58.3, durationHours: 9.7, ascentM: 2840, loadScore: 344 } },
  ready: { ...mockDashboardSet.today.ready, activityMetrics: { ...mockDashboardSet.today.ready.activityMetrics, distanceKm: 76.8, durationHours: 11.9, ascentM: 3920, loadScore: 511 } },
  overload: { ...mockDashboardSet.today.overload, activityMetrics: { ...mockDashboardSet.today.overload.activityMetrics, distanceKm: 91.2, durationHours: 14.6, ascentM: 4750, loadScore: 623 } }
};

mockDashboardSet["28d"] = {
  recovery: { ...mockDashboardSet.today.recovery, activityMetrics: { ...mockDashboardSet.today.recovery.activityMetrics, distanceKm: 212.6, durationHours: 36.4, ascentM: 10120, loadScore: 1208 } },
  ready: { ...mockDashboardSet.today.ready, activityMetrics: { ...mockDashboardSet.today.ready.activityMetrics, distanceKm: 246.3, durationHours: 40.1, ascentM: 12280, loadScore: 1380 } },
  overload: { ...mockDashboardSet.today.overload, activityMetrics: { ...mockDashboardSet.today.overload.activityMetrics, distanceKm: 278.7, durationHours: 45.7, ascentM: 13890, loadScore: 1573 } }
};

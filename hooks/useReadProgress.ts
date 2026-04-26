import { useUserStore } from '../store/userStore';

export function useReadProgress() {
  const dailyRead = useUserStore((s) => s.dailyRead);
  const dailyGoal = useUserStore((s) => s.dailyGoal);
  const streakDays = useUserStore((s) => s.streakDays);
  const totalRead = useUserStore((s) => s.totalRead);
  const markRead = useUserStore((s) => s.markRead);
  const setDailyGoal = useUserStore((s) => s.setDailyGoal);

  const progress = dailyGoal > 0 ? Math.min(dailyRead / dailyGoal, 1) : 0;
  const goalReached = dailyRead >= dailyGoal;

  return {
    dailyRead,
    dailyGoal,
    streakDays,
    totalRead,
    progress,
    goalReached,
    markRead,
    setDailyGoal,
  };
}

// 날짜별 공부 기록(KST)으로 계산하는 것들: 잔디 그래프와 연속 기록이 같이 써요
import { kstDate } from './store';

/** KST 기준 날짜 문자열에 날짜를 더하거나 빼요 */
export function addDaysKst(dateStr: string, delta: number): string {
  const d = new Date(`${dateStr}T00:00:00+09:00`);
  d.setUTCDate(d.getUTCDate() + delta);
  return kstDate(d);
}

/** 오늘(아직 기록이 없으면 어제)부터 거슬러 올라가며 끊기지 않고 공부한 날 수 */
export function currentStreak(history: Record<string, number>, today: string): number {
  let d = (history[today] ?? 0) > 0 ? today : addDaysKst(today, -1);
  let streak = 0;
  while ((history[d] ?? 0) > 0) {
    streak++;
    d = addDaysKst(d, -1);
  }
  return streak;
}

/** 지금까지 쌓인 공부 시간 전체(ms) */
export function totalStudyMs(history: Record<string, number>): number {
  return Object.values(history).reduce((sum, ms) => sum + ms, 0);
}

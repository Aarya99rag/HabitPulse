import { differenceInWeeks } from 'date-fns';

function daysBetween(a: Date, b: Date): number {
  return Math.floor((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24));
}

export function getPeriodDate(frequency: 'daily' | 'weekly', date = new Date()): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

  if (frequency === 'daily') {
    return d;
  } else {
    // Monday of current week
    const day = d.getUTCDay();
    const diffToMonday = (day + 6) % 7;
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - diffToMonday));
  }
}

export function calculateStreak(
  completions: { periodDate: Date }[],
  frequency: 'daily' | 'weekly'
): number {
  if (completions.length === 0) return 0;

  const sorted = completions
    .map(c => new Date(c.periodDate))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const diff = frequency === 'daily'
      ? daysBetween(sorted[i - 1], sorted[i])
      : differenceInWeeks(sorted[i - 1], sorted[i]);

    if (diff === 1) streak++;
    else break;
  }

  return streak;
}

export function calculateProgress(totalCompletions: number, frequency: 'daily' | 'weekly'): number {
  const target = frequency === 'daily' ? 21 : 12;
  return Math.min(Math.round((totalCompletions / target) * 100), 100);
}

export function isCompletedToday(
  completions: { checkedAt: Date }[],
  frequency: 'daily' | 'weekly'
): boolean {
  const currentPeriod = getPeriodDate(frequency);
  return completions.some(c => {
    const completionPeriod = getPeriodDate(frequency, new Date(c.checkedAt));
    return completionPeriod.getTime() === currentPeriod.getTime();
  });
}

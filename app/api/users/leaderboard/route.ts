import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';
import { calculateStreak } from '@/lib/habits/utils';

export async function GET(request: NextRequest) {
  try {
    await requireAuth(request);
    const users = await prisma.user.findMany({
      include: {
        habits: { include: { completions: { orderBy: { periodDate: 'desc' } } } },
        completions: true
      }
    });

    const leaderboardData = users.map(user => {
      let maxStreak = 0;
      for (const habit of user.habits) {
        const streak = calculateStreak(habit.completions, habit.frequency);
        if (streak > maxStreak) maxStreak = streak;
      }

      return {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        maxStreak,
        totalCompletions: user.completions.length
      };
    });

    const leaderboard = leaderboardData
      .filter(user => user.maxStreak > 0)
      .sort((a, b) => {
        if (b.maxStreak !== a.maxStreak) return b.maxStreak - a.maxStreak;
        if (b.totalCompletions !== a.totalCompletions) return b.totalCompletions - a.totalCompletions;
        return a.username.localeCompare(b.username);
      })
      .slice(0, 50);

    return Response.json({ leaderboard });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Get leaderboard error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

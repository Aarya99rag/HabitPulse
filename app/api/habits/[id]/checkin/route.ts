import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';
import { getPeriodDate } from '@/lib/habits/utils';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;
    const habit = await prisma.habit.findUnique({ where: { id } });

    if (!habit) {
      return Response.json({ error: 'Habit not found' }, { status: 404 });
    }

    if (habit.userId !== user.id) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const now = new Date();
    const periodDate = getPeriodDate(habit.frequency, now);

    try {
      const completion = await prisma.completion.create({
        data: { habitId: habit.id, userId: user.id, checkedAt: now, periodDate }
      });

      return Response.json({
        completion: {
          id: completion.id,
          habitId: completion.habitId,
          userId: completion.userId,
          checkedAt: completion.checkedAt.toISOString(),
          periodDate: completion.periodDate.toISOString()
        }
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        return Response.json({ error: 'Already checked-in for current period' }, { status: 400 });
      }
      throw error;
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Check-in error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

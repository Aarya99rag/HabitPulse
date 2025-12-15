import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';
import { calculateStreak, calculateProgress, isCompletedToday } from '@/lib/habits/utils';

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const habits = await prisma.habit.findMany({
      where: { userId: user.id },
      include: { completions: { orderBy: { periodDate: 'desc' } } }
    });

    const habitsWithStats = habits.map(habit => ({
      id: habit.id,
      userId: habit.userId,
      name: habit.name,
      frequency: habit.frequency,
      category: habit.category,
      createdAt: habit.createdAt.toISOString(),
      completed: isCompletedToday(habit.completions, habit.frequency),
      streak: calculateStreak(habit.completions, habit.frequency),
      progress: calculateProgress(habit.completions.length, habit.frequency)
    }));

    return Response.json({ habits: habitsWithStats });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('List habits error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const { name, frequency, category } = await request.json();

    if (!name || !frequency) {
      return Response.json({ error: 'Name and frequency are required' }, { status: 400 });
    }

    if (frequency !== 'daily' && frequency !== 'weekly') {
      return Response.json({ error: 'Frequency must be daily or weekly' }, { status: 400 });
    }

    const existing = await prisma.habit.findFirst({
      where: { userId: user.id, name }
    });

    if (existing) {
      return Response.json({ error: 'Habit with the same name already exists' }, { status: 400 });
    }

    const habit = await prisma.habit.create({
      data: { name, frequency, category: category || null, user: { connect: { id: user.id } } }
    });

    return Response.json({
      habit: {
        ...habit,
        createdAt: habit.createdAt.toISOString(),
        completed: false,
        streak: 0,
        progress: 0
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Create habit error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

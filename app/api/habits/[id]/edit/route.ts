import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { name, frequency, category } = await request.json();
    const { id } = await params;
    const habit = await prisma.habit.findUnique({ where: { id } });

    if (!habit) {
      return Response.json({ error: 'Habit not found' }, { status: 404 });
    }

    if (habit.userId !== user.id) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (name && name !== habit.name) {
      const existing = await prisma.habit.findFirst({
        where: { userId: user.id, name, id: { not: id } }
      });

      if (existing) {
        return Response.json({ error: 'Habit with the same name already exists' }, { status: 400 });
      }
    }

    const updatedHabit = await prisma.habit.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(frequency && { frequency }),
        ...(category !== undefined && { category: category || null })
      }
    });

    return Response.json({
      habit: {
        ...updatedHabit,
        createdAt: updatedHabit.createdAt.toISOString(),
        completed: false,
        streak: 0,
        progress: 0
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Edit habit error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

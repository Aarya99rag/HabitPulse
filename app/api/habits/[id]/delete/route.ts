import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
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

    await prisma.habit.delete({ where: { id } });

    return Response.json({ message: 'Habit deleted successfully' });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Delete habit error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

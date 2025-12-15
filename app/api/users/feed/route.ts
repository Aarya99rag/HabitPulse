import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const following = await prisma.follow.findMany({
      where: { followerId: user.id },
      select: { followingId: true }
    });

    const followingIds = following.map(f => f.followingId);

    if (followingIds.length === 0) {
      return Response.json({ feed: [] });
    }

    const feed = await prisma.completion.findMany({
      where: { userId: { in: followingIds } },
      include: {
        habit: { select: { id: true, userId: true, name: true, frequency: true, category: true, createdAt: true } },
        user: { select: { id: true, username: true, displayName: true } }
      },
      orderBy: { checkedAt: 'desc' },
      take: 100
    });

    const formattedFeed = feed.map(item => ({
      id: item.id,
      habitId: item.habitId,
      userId: item.userId,
      checkedAt: item.checkedAt.toISOString(),
      periodDate: item.periodDate.toISOString(),
      habit: { ...item.habit, createdAt: item.habit.createdAt.toISOString() },
      user: item.user
    }));

    return Response.json({ feed: formattedFeed });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Get feed error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

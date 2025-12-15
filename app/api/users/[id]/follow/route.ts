import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, unauthorizedResponse } from '@/lib/auth/middleware';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;

    if (user.id === id) {
      return Response.json({ error: 'Cannot follow yourself' }, { status: 400 });
    }

    const targetUser = await prisma.user.findUnique({ where: { id } });
    if (!targetUser) {
      return Response.json({ error: 'User not found' }, { status: 404 });
    }

    try {
      await prisma.follow.create({
        data: { followerId: user.id, followingId: id }
      });
      return Response.json({ message: 'Now following user' });
    } catch (error: any) {
      if (error.code === 'P2002') {
        return Response.json({ error: 'Already following this user' }, { status: 400 });
      }
      throw error;
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Follow user error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;
    await prisma.follow.deleteMany({
      where: { followerId: user.id, followingId: id }
    });
    return Response.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return unauthorizedResponse();
    }
    console.error('Unfollow user error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

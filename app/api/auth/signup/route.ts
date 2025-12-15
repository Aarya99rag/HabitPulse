import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, signToken } from '@/lib/auth/crypto';
import { createTokenCookie } from '@/lib/auth/cookies';

export async function POST(request: NextRequest) {
  try {
    const { username, email, password, displayName } = await request.json();

    if (!username || !email || !password) {
      return Response.json({ error: 'Username, email, and password are required' }, { status: 400 });
    }

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ username }, { email }] }
    });

    if (existingUser) {
      return Response.json({ error: 'Username or email already exists' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { username, email, passwordHash, displayName: displayName || null },
      select: { id: true, username: true, email: true, displayName: true, createdAt: true }
    });

    const token = signToken({ id: user.id, username: user.username });
    const response = Response.json({ user }, { status: 201 });
    response.headers.set('Set-Cookie', createTokenCookie(token));

    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

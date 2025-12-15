import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { comparePassword, signToken } from '@/lib/auth/crypto';
import { createTokenCookie } from '@/lib/auth/cookies';

export async function POST(request: NextRequest) {
  try {
    const { username, email, password } = await request.json();

    if (!password || (!username && !email)) {
      return Response.json({ error: 'Username or email and password are required' }, { status: 400 });
    }

    const user = await prisma.user.findFirst({
      where: username ? { username } : { email }
    });

    if (!user || !(await comparePassword(password, user.passwordHash))) {
      return Response.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = signToken({ id: user.id, username: user.username });
    const response = Response.json({
      user: { id: user.id, username: user.username, email: user.email, displayName: user.displayName }
    });
    response.headers.set('Set-Cookie', createTokenCookie(token));

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

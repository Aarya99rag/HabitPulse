import { clearTokenCookie } from '@/lib/auth/cookies';

export async function POST() {
  const response = Response.json({ ok: true });
  response.headers.set('Set-Cookie', clearTokenCookie());
  return response;
}

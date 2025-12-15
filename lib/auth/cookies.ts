export function createTokenCookie(token: string): string {
  const isProduction = process.env.NODE_ENV === 'production';
  const maxAge = 60 * 60 * 24 * 7; // 7 days

  let cookie = `token=${token}; Path=/; Max-Age=${maxAge}; SameSite=lax; HttpOnly`;
  if (isProduction) cookie += '; Secure';

  return cookie;
}

export function clearTokenCookie(): string {
  return 'token=; Path=/; Max-Age=0; HttpOnly; SameSite=lax';
}

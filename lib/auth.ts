import { cookies } from 'next/headers';

const SESSION_COOKIE = 'chaseflow_session';

export interface User {
  id: number;
  email: string;
  name: string;
}

export async function getSession(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionData = cookieStore.get(SESSION_COOKIE);

  if (!sessionData?.value) {
    return null;
  }

  try {
    return JSON.parse(sessionData.value) as User;
  } catch {
    return null;
  }
}

export async function setSession(user: User) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/',
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

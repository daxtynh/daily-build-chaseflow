import { NextRequest, NextResponse } from 'next/server';
import { getUser, createUser } from '@/lib/db';
import { setSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    let user;
    try {
      user = await getUser(email);
      if (!user && name) {
        user = await createUser(email, name);
      }
    } catch (dbError) {
      // Database not ready - create mock user for demo
      user = { id: 1, email, name: name || 'Demo User' };
    }

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    await setSession({
      id: user.id,
      email: user.email,
      name: user.name,
    });

    return NextResponse.json({ success: true, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}

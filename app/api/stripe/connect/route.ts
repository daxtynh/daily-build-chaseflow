import { NextRequest, NextResponse } from 'next/server';
import { getStripeConnectUrl } from '@/lib/stripe';
import { getSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const url = getStripeConnectUrl(session.id.toString());
  return NextResponse.json({ url });
}

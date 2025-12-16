import { NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForToken } from '@/lib/stripe';
import { updateUserStripeAccount } from '@/lib/db';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const state = searchParams.get('state'); // userId
  const error = searchParams.get('error');

  if (error) {
    return NextResponse.redirect(new URL('/dashboard?error=stripe_denied', request.url));
  }

  if (!code || !state) {
    return NextResponse.redirect(new URL('/dashboard?error=invalid_request', request.url));
  }

  try {
    const response = await exchangeCodeForToken(code);

    await updateUserStripeAccount(
      parseInt(state),
      response.stripe_user_id || '',
      response.access_token || '',
      response.refresh_token || ''
    );

    return NextResponse.redirect(new URL('/dashboard?success=stripe_connected', request.url));
  } catch (err) {
    console.error('Stripe OAuth error:', err);
    return NextResponse.redirect(new URL('/dashboard?error=stripe_error', request.url));
  }
}

import Stripe from 'stripe';

let stripeInstance: Stripe | null = null;

export function getStripe() {
  if (!stripeInstance && process.env.STRIPE_SECRET_KEY) {
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-11-17.clover',
    });
  }
  return stripeInstance;
}

export const STRIPE_CONNECT_CLIENT_ID = process.env.STRIPE_CONNECT_CLIENT_ID;

export function getStripeConnectUrl(userId: string) {
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/stripe/callback`;
  return `https://connect.stripe.com/oauth/authorize?response_type=code&client_id=${STRIPE_CONNECT_CLIENT_ID}&scope=read_write&redirect_uri=${encodeURIComponent(redirectUri)}&state=${userId}`;
}

export async function exchangeCodeForToken(code: string) {
  const stripe = getStripe();
  if (!stripe) throw new Error('Stripe not configured');

  const response = await stripe.oauth.token({
    grant_type: 'authorization_code',
    code,
  });
  return response;
}

export async function getInvoicesFromStripe(accessToken: string) {
  const connectedStripe = new Stripe(accessToken, {
    apiVersion: '2025-11-17.clover',
  });

  const invoices = await connectedStripe.invoices.list({
    status: 'open',
    limit: 100,
  });

  return invoices.data;
}

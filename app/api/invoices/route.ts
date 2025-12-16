import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getUnpaidInvoices, getUser, upsertInvoice } from '@/lib/db';
import { getInvoicesFromStripe } from '@/lib/stripe';

export async function GET(request: NextRequest) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const invoices = await getUnpaidInvoices(session.id);
    return NextResponse.json({ invoices });
  } catch (error) {
    // Database not initialized yet - return empty
    return NextResponse.json({ invoices: [] });
  }
}

export async function POST(request: NextRequest) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const user = await getUser(session.email);

    if (!user?.stripe_access_token) {
      return NextResponse.json({ error: 'Stripe not connected' }, { status: 400 });
    }

    const stripeInvoices = await getInvoicesFromStripe(user.stripe_access_token);

    for (const inv of stripeInvoices) {
      await upsertInvoice(user.id, {
        stripe_invoice_id: inv.id,
        customer_email: inv.customer_email || '',
        customer_name: inv.customer_name || '',
        amount_due: inv.amount_due,
        currency: inv.currency,
        status: inv.status || 'open',
        due_date: new Date((inv.due_date || Date.now() / 1000) * 1000),
      });
    }

    const invoices = await getUnpaidInvoices(user.id);
    return NextResponse.json({ invoices, synced: stripeInvoices.length });
  } catch (err) {
    console.error('Sync error:', err);
    return NextResponse.json({ error: 'Failed to sync invoices' }, { status: 500 });
  }
}

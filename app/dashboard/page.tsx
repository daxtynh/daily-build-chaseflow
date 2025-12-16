'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Zap,
  RefreshCw,
  Mail,
  DollarSign,
  Clock,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  LogOut,
  Settings,
  Loader2
} from 'lucide-react';

interface User {
  id: number;
  email: string;
  name: string;
}

interface Invoice {
  id: number;
  stripe_invoice_id: string;
  customer_email: string;
  customer_name: string;
  amount_due: number;
  currency: string;
  status: string;
  due_date: string;
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, setUser] = useState<User | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [stripeConnected, setStripeConnected] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    const success = searchParams.get('success');
    const error = searchParams.get('error');

    if (success === 'stripe_connected') {
      setNotification({ type: 'success', message: 'Stripe connected successfully!' });
      setStripeConnected(true);
    } else if (error) {
      setNotification({ type: 'error', message: 'Failed to connect Stripe. Please try again.' });
    }
  }, [searchParams]);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();

      if (data.user) {
        setUser(data.user);
        fetchInvoices();
      } else {
        router.push('/login');
      }
    } catch (err) {
      router.push('/login');
    }
  };

  const fetchInvoices = async () => {
    try {
      const res = await fetch('/api/invoices');
      const data = await res.json();
      setInvoices(data.invoices || []);
      setStripeConnected(data.invoices !== undefined);
    } catch (err) {
      console.error('Failed to fetch invoices:', err);
    } finally {
      setLoading(false);
    }
  };

  const syncInvoices = async () => {
    setSyncing(true);
    try {
      const res = await fetch('/api/invoices', { method: 'POST' });
      const data = await res.json();
      if (data.invoices) {
        setInvoices(data.invoices);
        setNotification({ type: 'success', message: 'Synced ' + data.synced + ' invoices from Stripe' });
      }
    } catch (err) {
      setNotification({ type: 'error', message: 'Failed to sync invoices' });
    } finally {
      setSyncing(false);
    }
  };

  const connectStripe = async () => {
    try {
      const res = await fetch('/api/stripe/connect');
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setNotification({ type: 'error', message: 'Failed to connect Stripe' });
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(amount / 100);
  };

  const getDaysOverdue = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diff = Math.floor((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  const totalOverdue = invoices.reduce((sum, inv) => sum + inv.amount_due, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">ChaseFlow</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{user?.email}</span>
            <Link href="/settings" className="text-slate-600 hover:text-slate-900">
              <Settings className="w-5 h-5" />
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {notification && (
          <div className={'mb-6 p-4 rounded-lg flex items-center gap-3 ' + (notification.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800')}>
            {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {notification.message}
            <button onClick={() => setNotification(null)} className="ml-auto text-current opacity-60 hover:opacity-100">&times;</button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Total Overdue</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">{formatCurrency(totalOverdue, 'usd')}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Unpaid Invoices</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">{invoices.length}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Reminders Sent</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">0</div>
          </div>
        </div>

        {!stripeConnected ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Connect Your Stripe Account</h2>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              Connect your Stripe account to automatically sync your unpaid invoices and start sending payment reminders.
            </p>
            <button
              onClick={connectStripe}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition inline-flex items-center gap-2"
            >
              <ExternalLink className="w-5 h-5" />
              Connect Stripe
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">Unpaid Invoices</h2>
              <button
                onClick={syncInvoices}
                disabled={syncing}
                className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium disabled:opacity-50"
              >
                <RefreshCw className={'w-4 h-4 ' + (syncing ? 'animate-spin' : '')} />
                {syncing ? 'Syncing...' : 'Sync from Stripe'}
              </button>
            </div>

            {invoices.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                No unpaid invoices found. Click &quot;Sync from Stripe&quot; to fetch your invoices.
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {invoices.map((invoice) => {
                  const daysOverdue = getDaysOverdue(invoice.due_date);
                  return (
                    <div key={invoice.id} className="px-6 py-4 flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-900">{invoice.customer_name || invoice.customer_email}</div>
                        <div className="text-sm text-slate-500">Invoice #{invoice.stripe_invoice_id.slice(-8)}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-slate-900">{formatCurrency(invoice.amount_due, invoice.currency)}</div>
                        <div className={'text-sm ' + (daysOverdue > 0 ? 'text-red-600' : 'text-slate-500')}>
                          {daysOverdue > 0 ? daysOverdue + ' days overdue' : 'Due ' + new Date(invoice.due_date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>}>
      <DashboardContent />
    </Suspense>
  );
}

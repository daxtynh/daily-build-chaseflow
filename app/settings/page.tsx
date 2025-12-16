'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Zap, ArrowLeft, Save, Loader2 } from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [schedule, setSchedule] = useState({
    day_7_enabled: true,
    day_14_enabled: true,
    day_21_enabled: true,
    day_30_enabled: true,
    day_7_tone: 'friendly',
    day_14_tone: 'professional',
    day_21_tone: 'firm',
    day_30_tone: 'final',
  });

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();

      if (!data.user) {
        router.push('/login');
      } else {
        setLoading(false);
      }
    } catch (err) {
      router.push('/login');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSaved(true);
    setSaving(false);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  const days = [
    { day: 7, label: 'Day 7', desc: 'First gentle reminder' },
    { day: 14, label: 'Day 14', desc: 'Follow-up reminder' },
    { day: 21, label: 'Day 21', desc: 'Firmer reminder' },
    { day: 30, label: 'Day 30', desc: 'Final notice' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="text-slate-600 hover:text-slate-900">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">Settings</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Reminder Schedule</h2>
          <p className="text-slate-600 mb-6">
            Configure when and how your payment reminders are sent.
          </p>

          <div className="space-y-6">
            {days.map(({ day, label, desc }) => {
              const enabledKey = 'day_' + day + '_enabled';
              const toneKey = 'day_' + day + '_tone';
              return (
                <div key={day} className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      checked={schedule[enabledKey as keyof typeof schedule] as boolean}
                      onChange={(e) => setSchedule({ ...schedule, [enabledKey]: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                    />
                    <div>
                      <div className="font-medium text-slate-900">{label}</div>
                      <div className="text-sm text-slate-500">{desc}</div>
                    </div>
                  </div>
                  <select
                    value={schedule[toneKey as keyof typeof schedule] as string}
                    onChange={(e) => setSchedule({ ...schedule, [toneKey]: e.target.value })}
                    className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                  >
                    <option value="friendly">Friendly</option>
                    <option value="professional">Professional</option>
                    <option value="firm">Firm</option>
                    <option value="final">Final Notice</option>
                  </select>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Subscription</h2>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-900">Free Trial</div>
              <div className="text-sm text-slate-500">14 days remaining</div>
            </div>
            <Link
              href="/pricing"
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition"
            >
              Upgrade to Pro
            </Link>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Saving...
            </>
          ) : saved ? (
            <>
              <Save className="w-5 h-5" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Save Settings
            </>
          )}
        </button>
      </main>
    </div>
  );
}

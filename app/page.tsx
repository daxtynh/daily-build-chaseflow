import Link from 'next/link';
import { Clock, Mail, TrendingUp, Zap, Shield, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">ChaseFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-slate-600 hover:text-slate-900">
              Log in
            </Link>
            <Link
              href="/signup"
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-20 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Clock className="w-4 h-4" />
            Stop wasting hours chasing payments
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Get paid faster with
            <span className="text-emerald-600"> automatic payment reminders</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Connect your Stripe account. ChaseFlow sends professional, escalating
            payment reminders automatically. No more awkward &quot;where is my money?&quot; emails.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-emerald-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/25"
            >
              Start 14-Day Free Trial
            </Link>
            <Link
              href="#how-it-works"
              className="bg-white text-slate-700 px-8 py-4 rounded-lg text-lg font-semibold border border-slate-300 hover:border-slate-400 transition"
            >
              See How It Works
            </Link>
          </div>
          <p className="text-sm text-slate-500 mt-4">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-slate-900 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">$3.1T</div>
              <div className="text-slate-400">Stuck in unpaid invoices globally</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">24%</div>
              <div className="text-slate-400">Faster payments with automated reminders</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">349</div>
              <div className="text-slate-400">Avg. reminder emails a freelancer sends in their career</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">
          How ChaseFlow Works
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Set it up once. Get paid on time, every time.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              1. Connect Stripe
            </h3>
            <p className="text-slate-600">
              One-click OAuth connection. We automatically detect your unpaid invoices.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              2. Set Your Schedule
            </h3>
            <p className="text-slate-600">
              Choose when reminders go out: Day 7, 14, 21, 30. Customize the escalation.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              3. We Handle The Rest
            </h3>
            <p className="text-slate-600">
              Professional AI-written emails sent automatically. Friendly at first, firm when needed.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Everything you need to get paid on time
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8 text-emerald-600" />}
              title="Escalating Reminders"
              description="Start friendly, get firmer. Day 7 is a gentle nudge. Day 30 is a final notice."
            />
            <FeatureCard
              icon={<Mail className="w-8 h-8 text-emerald-600" />}
              title="AI-Written Emails"
              description="Professional, human-sounding emails. Personalized with client name and invoice details."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-emerald-600" />}
              title="Stripe Integration"
              description="Secure OAuth. We never store your Stripe credentials. Read-only access to invoices."
            />
            <FeatureCard
              icon={<Clock className="w-8 h-8 text-emerald-600" />}
              title="Custom Schedules"
              description="Set your own reminder schedule. Some clients need a week, others need a month."
            />
            <FeatureCard
              icon={<DollarSign className="w-8 h-8 text-emerald-600" />}
              title="Payment Tracking"
              description="See which invoices are paid, pending, or overdue. All in one dashboard."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-emerald-600" />}
              title="Instant Setup"
              description="Connect Stripe, set your schedule, done. Start sending reminders in under 5 minutes."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">
          Simple, transparent pricing
        </h2>
        <p className="text-center text-slate-600 mb-12">
          One plan. Everything included. Cancel anytime.
        </p>
        <div className="max-w-md mx-auto">
          <div className="bg-white border-2 border-emerald-600 rounded-2xl p-8 shadow-xl shadow-emerald-600/10">
            <div className="text-center mb-6">
              <div className="text-sm font-medium text-emerald-600 mb-2">PRO</div>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-5xl font-bold text-slate-900">$19</span>
                <span className="text-slate-600">/month</span>
              </div>
              <div className="text-sm text-slate-500 mt-2">or $149/year (save 35%)</div>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                'Unlimited invoices',
                'Unlimited reminders',
                'AI-written emails',
                'Custom reminder schedule',
                'Email open tracking',
                'Payment dashboard',
                'Stripe integration',
                'Email support',
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-slate-700">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="block w-full bg-emerald-600 text-white text-center py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
            >
              Start 14-Day Free Trial
            </Link>
            <p className="text-center text-sm text-slate-500 mt-4">
              No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-600 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stop chasing. Start getting paid.
          </h2>
          <p className="text-emerald-100 mb-8 text-lg">
            Join freelancers who have recovered thousands in overdue payments.
          </p>
          <Link
            href="/signup"
            className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-slate-900">ChaseFlow</span>
            </div>
            <div className="text-slate-500 text-sm">
              Built for freelancers who are tired of chasing payments.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <div className="mb-4">{icon}</div>
      <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  );
}

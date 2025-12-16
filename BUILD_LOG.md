# ChaseFlow - Build Log

**Date**: December 15, 2025
**Build Time**: ~1 hour

## Problem Solved

Freelancers waste hours sending awkward "where's my payment?" reminder emails. Late payments (30-60+ days) are the norm, destroying cash flow and causing stress. One freelancer reported sending 349 reminder emails over their career.

ChaseFlow automates payment reminders with escalating tones - starting friendly, getting firmer as time passes. Connect Stripe, set your schedule, get paid.

## Target Customer

- Freelance developers, designers, consultants
- Small agencies and studios
- Anyone who invoices clients through Stripe
- Found on: r/freelance, Freelancer Twitter, IndieHackers

## Pricing Model

**$19/month** (or $149/year - 35% savings)

- Unlimited invoices
- Unlimited reminders
- AI-written emails with escalating tones
- Custom reminder schedule
- Payment dashboard
- Stripe integration

Why this price:
- Recovering even ONE late payment covers months of subscription
- Freelancers already lose far more to late payments
- Higher than commodity tools but positioned as premium solution

## Live URL

**Production**: https://chaseflow-q05k8tb6k-daxtynhs-projects.vercel.app

**GitHub**: https://github.com/daxtynh/daily-build-chaseflow

## What Was Built

### Core Features
1. **Landing Page** - Value proposition, how it works, pricing, social proof
2. **User Auth** - Cookie-based session management (simpler than NextAuth for MVP)
3. **Stripe Connect** - OAuth flow to link customer's Stripe account
4. **Dashboard** - View unpaid invoices, sync from Stripe, stats overview
5. **Settings** - Configure reminder schedule (Day 7, 14, 21, 30) and tone escalation
6. **Email Templates** - AI-ready templates with 4 tones: friendly, professional, firm, final

### Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Vercel Postgres (schema ready)
- Stripe API
- Vercel Analytics
- Lucide React icons

### Database Schema
- `users` - Account info, Stripe tokens, subscription status
- `invoices` - Synced from Stripe, tracks status
- `reminders` - Sent reminders, open tracking
- `reminder_schedules` - Per-user configuration

## Environment Variables Needed

To fully activate the product:

```
# Vercel Postgres
POSTGRES_URL=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_CONNECT_CLIENT_ID=

# App
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Next Steps for Growth

### Immediate (Week 1)
1. Add Vercel Postgres database connection
2. Set up Stripe Connect app in dashboard
3. Implement actual email sending via Resend
4. Add cron job for automated reminder scheduling

### Short-term (Month 1)
1. QuickBooks/FreshBooks integration (expand beyond Stripe users)
2. Email open tracking with pixel
3. Payment success webhooks to stop reminders
4. Custom email templates editor

### Medium-term
1. Client risk scoring (flag late payers)
2. Cash flow forecasting
3. Mobile app for notifications
4. Team accounts for agencies

## Marketing Ideas

1. **Reddit** - Post in r/freelance, r/smallbusiness about payment struggles
2. **Twitter** - Build in public, share stats on late payments recovered
3. **Product Hunt** - Launch with early-access pricing
4. **Freelancer communities** - Slack groups, Discord servers
5. **Content** - Blog posts on "how to handle late payments professionally"

## Key Metrics to Track

- Signups → Stripe connected (activation rate)
- Reminders sent → Payments received (effectiveness)
- MRR and churn rate
- Time to first reminder sent

## Revenue Projection

Conservative: 100 customers × $19 = $1,900 MRR
Target: 500 customers × $19 = $9,500 MRR
Stretch: 1000 customers × $19 = $19,000 MRR

The late payment problem is massive ($3.1T globally) and underserved with modern tooling. Even a tiny slice is a sustainable business.

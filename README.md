# Underserved Home Services Platform

Simple, practical platform to capture and route high-value leads for home services where demand massively exceeds supply in the US.

## Market Opportunity (Demand > Supply)

Data from Town Demand / US Home-Service Market Gap Index (Nov 2026, CC BY 4.0):

- **Garage door repair**: Opening in 374/386 towns. High CPC ~$40.
- **AC / HVAC repair**: Opening in 370 towns. CPC ~$45.
- **Roof repair**, water heater, pressure washing also strong.
- Top examples:
  - Garage door repair in Fort Lauderdale, FL (score 77, 2,820 searches/mo)
  - AC repair in New Brunswick, NJ (score 82)
  - Strong in Southeast: FL, GA, SC, TX, NC (older housing + growth + labor shortages)

Skilled trades shortage is acute in FL (highest demand, near-lowest supply), AZ, TX, GA. Aging homes + immigration/labor constraints = long waits, high prices. Providers are booked solid; new capacity prints money.

**Why now**: Labor shortage won't fix itself soon. Homeowners pay premium for fast service. Google searches prove real intent.

## Profit Model (Practical, Not Complicated)

1. **Lead sales** (fastest): Sell exclusive or shared leads to local HVAC/garage door companies. Price $30-80/lead (backed by high CPC). Target 20-50 leads/day in one metro = $1k-3k/day potential.
2. **SaaS for providers**: $49-149/mo booking + dispatch + review tool. Help overloaded small shops stop losing calls.
3. **Marketplace take-rate**: 10-15% on booked jobs later.

Start with leads. Validate with 3 providers in one town (e.g. Fort Lauderdale or a high-gap mid-size town like Columbia SC).

## Action Plan (How to Start and Make Money)

1. **Day 1-2**: Deploy this app on Vercel (free). Point a domain. Customize landing for one service + one city.
2. **Day 3-5**: Call 5 local providers from Google Maps. Offer free leads for first week in exchange for feedback and reviews. Confirm they can take more work.
3. **Week 2**: Run $20-50/day Google Ads or Facebook targeting "garage door repair near me" / "AC not working" in the city. Send form submissions as leads (SMS/email/Zapier).
4. **Week 3**: Charge for leads or convert providers to monthly. Track conversion (lead → job).
5. **Month 2**: Expand to 2nd city or add service. Automate routing. Add Stripe for SaaS.
6. **Scale**: Hire virtual assistant for follow-ups. Build provider dashboard.

**Keep it simple**: No complex matching at first. Just capture intent → deliver to partners who need the work.

## Tech (Clean, Enterprise-Grade but KISS)

- Next.js App Router
- Tailwind CSS
- Server Actions / API routes for leads
- Easy Vercel deploy
- Extensible: add Supabase later for persistence, Stripe, auth

## Deploy

```bash
npm install
npm run dev
# Then push to Vercel or use Vercel CLI
```

Env: none required for basic demo. Add RESEND_API_KEY or Twilio later for notifications.

## Next Steps After Deploy

- Add real email/SMS notifications
- Provider login (simple auth)
- Stripe for paid leads
- Analytics (Vercel + PostHog free)

This solves a real problem: homeowners wait weeks for service, providers can't handle demand. You connect them and take a cut. 

Credit data: Town Demand (towndemand.com).

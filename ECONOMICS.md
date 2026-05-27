# ECONOMICS

Unit economics for SpendWise AI as a Credex lead-generation asset.

---

## What a converted lead is worth to Credex

Credex sells discounted AI credits — assume an average deal size of **$8,000/year** (conservative for a startup spending $500+/month on AI tools, buying credits at a 25% discount on $2,667+/month of AI infrastructure spend).

Gross margin on credit resale: assume **30%** (Credex sources credits at cost and resells with margin).

Gross profit per customer: **$2,400/year**. LTV at 2-year average retention: **$4,800**.

---

## CAC at each GTM channel

| Channel | Spend | Leads | Audits | Consultations | Purchases | CAC |
|---|---|---|---|---|---|---|
| HN Show HN | $0 | 500 sessions | 150 audits | 8 consultations | 2 purchases | $0 |
| Cold DM (X) | 3hrs labour | 30 DMs | 8 audits | 2 consultations | 0.5 purchases | ~$150 (time) |
| Rands Slack post | 30min | 50 sessions | 20 audits | 1 consultation | 0.25 purchases | ~$60 (time) |
| Blog post (SEO) | 4hrs to write | 200 sessions (month 1) | 60 audits | 3 consultations | 0.75 purchases | ~$200 (time) |

**Labour cost assumption:** $50/hour (intern rate).

Average blended CAC across these channels: **~$100–200** in time-cost only, $0 in paid spend.

At $4,800 LTV, a CAC of $200 gives **24× LTV:CAC**. This is the upper bound — not every audit completes, not every consultation converts. But even at 10× degradation, the economics are strong.

---

## Conversion funnel

| Stage | Rate | Assumption |
|---|---|---|
| Landing page → audit started | 40% | High intent traffic from HN/Slack/DM |
| Audit started → audit completed | 65% | Form friction; some drop off adding tools |
| Audit completed → email captured | 10% | Only for high-savings cases, post-value |
| Email captured → consultation booked | 20% | Credex advisor outreach for `isHighSavings` cases |
| Consultation booked → credit purchase | 30% | Qualified leads, real savings identified |

**Resulting funnel for 1,000 sessions:**
1,000 → 400 start audit → 260 complete → 26 email captures → 5 consultations → 1.5 purchases

Per 1,000 sessions: **1.5 paying customers**, **$12,000 LTV added** (at $8k/year × 2yr).
Revenue per session: **$12**.

---

## What makes this profitable

The tool is free to run at low volume. Marginal cost per audit:
- Anthropic API (summary): ~$0.002 per audit (Haiku, ~500 tokens)
- Supabase: free tier handles ~50k rows
- Vercel: free tier handles ~100GB bandwidth
- Email (Resend): free tier for first 3,000/month

Effective marginal cost per audit: **< $0.01**. Profitable from audit #1.

---

## Path to $1M ARR in 18 months

**What would have to be true:**

$1M ARR = 125 customers at $8,000/year ACV.

Working backwards from the funnel above: 125 customers requires ~83,000 sessions.
At HN-level traffic (500 sessions/post), that's ~166 successful distribution events over 18 months — roughly 2-3 per week.

That's achievable if:
1. **SEO compounds** — the blog post + tool get backlinks from developer content sites. Target: 5,000 organic monthly sessions by month 6.
2. **Benchmark mode ships** — shareable "your team's AI spend vs industry" data makes the tool inherently viral. Each shared result = free distribution.
3. **Referral loop** — audited users share results with their VC or board, who forward to portfolio companies. This is Credex's unfair channel.
4. **Credex sales team uses SpendWise** — every prospect who doesn't buy immediately gets a free audit. Converts a cold "no" into a warm pipeline. If Credex has 200 prospect conversations in 18 months, even 10% becoming customers via SpendWise = 20 customers ($160k ARR) from zero additional distribution effort.

**The single most important input:** getting to 1,000 audits in the first 30 days. That provides real data for the benchmark feature, validates the funnel math, and creates a word-of-mouth base. If audits don't reach 1,000 in month 1 (from HN + DMs + Slack), the thesis needs revisiting before investing in distribution.

---

## Rough inputs (approximate but not vague)

```
ACV:                        $8,000/year
Gross margin:               30%
Gross profit/customer:      $2,400/year
LTV (2yr retention):        $4,800
Blended CAC (time only):    $150
LTV:CAC:                    32×

Target (18mo):              125 customers
Required sessions:          83,000
Required audits:            27,000
Required email captures:    2,700
Required consultations:     540
Required purchases:         162
(note: numbers above are cumulative across 18mo, not monthly steady-state)

Marginal cost per audit:    <$0.01
Monthly infrastructure:     ~$50 at scale (Supabase Pro, Vercel Pro, Resend Growth)
```

# METRICS

## North Star Metric

**Audits completed per week**

Why: An "audit completed" means a user reached the results page with real data — they inputted their tools, saw their savings, and got value. This is the moment SpendWise AI delivers on its promise. Everything else (email captures, consultations, purchases) is downstream of completed audits.

"Sessions" would be vanity — people land and bounce. "Email captures" would be the business metric but it's downstream. "Audits started" is close but drops users who start and don't finish. Completed audits is the unit of value delivery.

This is a tool people use once a quarter (when reviewing budgets), not daily — so DAU would be wrong. Weekly completed audits is the right cadence.

---

## 3 Input Metrics That Drive the North Star

**1. Traffic from high-intent sources (sessions from HN / Slack / direct)**
If this drops, audit completions drop within the same week. Leading indicator. Target: 500 sessions/week by week 4.

**2. Audit start rate (sessions → form started)**
Measures landing page quality and headline resonance. Target: 35%+. If below 25%, the hero copy or credibility signals need work.

**3. Audit completion rate (started → completed)**
Measures form usability and user trust that the tool is worth filling out. Target: 60%+. If below 50%, the form has too much friction or people aren't sure why they should answer accurately.

---

## What I'd instrument first

1. **Funnel events:** `page_viewed`, `audit_started`, `tool_added`, `audit_completed`, `results_viewed`, `email_captured`, `consultation_cta_clicked`
2. **Audit depth:** how many tools per audit (correlated with savings found — more tools = more savings surface area)
3. **Drop-off point in form:** which tool entry or field causes people to stop
4. **Savings distribution:** histogram of `totalMonthlySavings` across all audits — tells us if the tool is finding real savings or mostly returning "already optimal"
5. **Referral source:** UTM tags for HN, Twitter, Slack, email — to know which channels are actually driving completions (not just sessions)

Tools: Posthog (self-hosted or cloud) for event tracking. Simple, privacy-respecting, free tier covers early volume.

---

## What number triggers a pivot decision

If after 30 days:
- **< 200 audits completed** — distribution isn't working. Pivot: try a different launch channel before assuming the product is wrong.
- **Audit completion rate < 40%** — form has a specific friction point. Instrument drop-off, run 3 user tests, fix the top drop-off stage before anything else.
- **Email capture rate > 30%** — (surprisingly good) means the tool is finding significant savings for most users. Accelerate the Credex consultation follow-up.
- **0 consultation bookings from 100 high-savings audits** — the Credex CTA on the results page isn't working. Test different copy, timing, or format before assuming the market doesn't want this.
- **Savings distribution is bimodal** (mostly $0 or >$500, nothing in between) — suggests the audit rules are either too conservative or too aggressive. Recalibrate the middle-range rules.

The pivot decision threshold: **if week 4 completions are below 50/week with genuine distribution attempts**, the product needs rethinking before more distribution investment. Below 50 completions/week means the viral loop isn't starting.

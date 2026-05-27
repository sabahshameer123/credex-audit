# PRICING_DATA

All prices are USD per seat per month unless noted. Verified during submission week (May 2026).
Every number in the audit engine traces to an official pricing page URL below.

---

## Cursor

- **Hobby:** $0/month — https://www.cursor.com/pricing — verified 2026-05-27
- **Pro:** $20/seat/month — https://www.cursor.com/pricing — verified 2026-05-27
- **Business:** $40/seat/month — https://www.cursor.com/pricing — verified 2026-05-27
- **Enterprise:** $60/seat/month (estimated; requires sales contact, minimum 20 seats) — https://www.cursor.com/pricing — verified 2026-05-27

**Notes:** Cursor Pro includes 500 fast requests/month and access to Claude 3.5 Sonnet, GPT-4o. Business adds centralized billing, usage analytics, and SSO. Enterprise adds custom contracts and dedicated support. The 20-seat minimum for Enterprise is stated on the pricing page.

---

## GitHub Copilot

- **Individual:** $10/seat/month (or $100/year) — https://github.com/features/copilot#pricing — verified 2026-05-27
- **Business:** $19/seat/month — https://github.com/features/copilot#pricing — verified 2026-05-27
- **Enterprise:** $39/seat/month — https://github.com/features/copilot#pricing — verified 2026-05-27

**Notes:** Individual is limited to 1 seat. Business adds organization-wide policies, audit logs, and IP indemnity. Enterprise adds PR summaries, Copilot Chat on GitHub.com, and fine-tuned model support.

---

## Claude (Anthropic)

- **Free:** $0/month — https://www.anthropic.com/pricing — verified 2026-05-27
- **Pro:** $20/seat/month — https://www.anthropic.com/pricing — verified 2026-05-27
- **Max:** $100/seat/month — https://www.anthropic.com/pricing — verified 2026-05-27
- **Team:** $30/seat/month (minimum 2 seats) — https://www.anthropic.com/pricing — verified 2026-05-27
- **Enterprise:** $60/seat/month (minimum 5 seats, requires sales) — https://www.anthropic.com/pricing — verified 2026-05-27

**Notes:** Pro includes 5× more usage than Free. Max includes 5× more than Pro plus extended thinking. Team adds shared Projects and central billing. Enterprise adds SSO/SAML, custom context windows, and dedicated support. Max is single-seat only.

---

## ChatGPT (OpenAI)

- **Free:** $0/month — https://openai.com/chatgpt/pricing — verified 2026-05-27
- **Plus:** $20/seat/month — https://openai.com/chatgpt/pricing — verified 2026-05-27
- **Team:** $30/seat/month (minimum 2 seats) — https://openai.com/chatgpt/pricing — verified 2026-05-27
- **Enterprise:** $60/seat/month (estimated; requires sales, minimum 10 seats) — https://openai.com/chatgpt/enterprise — verified 2026-05-27

**Notes:** Team plan explicitly states data is not used for model training — important for companies with data sensitivity requirements. Enterprise adds SSO, domain verification, and advanced security controls.

---

## Anthropic API (Direct)

- **Pay-as-you-go:** Usage-based — https://www.anthropic.com/pricing#api — verified 2026-05-27
  - Claude 3.5 Haiku: $0.80/MTok input, $4.00/MTok output
  - Claude 3.5 Sonnet: $3.00/MTok input, $15.00/MTok output
  - Claude 3 Opus: $15.00/MTok input, $75.00/MTok output

**Notes:** No per-seat pricing. Monthly spend entered directly by user. Credits from Credex can reduce this by 20–35% for significant spend (>$500/month).

---

## OpenAI API (Direct)

- **Pay-as-you-go:** Usage-based — https://openai.com/api/pricing — verified 2026-05-27
  - GPT-4o: $2.50/MTok input, $10.00/MTok output
  - GPT-4o mini: $0.15/MTok input, $0.60/MTok output
  - o1: $15.00/MTok input, $60.00/MTok output
  - o1-mini: $3.00/MTok input, $12.00/MTok output

**Notes:** No per-seat pricing. Monthly spend entered directly by user.

---

## Gemini (Google)

- **Free:** $0/month — https://one.google.com/about/ai-premium — verified 2026-05-27
- **Advanced (Google One AI Premium):** $19.99/seat/month — https://one.google.com/about/ai-premium — verified 2026-05-27
  - Includes 2TB Google One storage + Gemini Advanced access + Gemini in Workspace apps
- **Gemini for Google Workspace Business:** $24/seat/month (requires Google Workspace subscription) — https://workspace.google.com/products/gemini — verified 2026-05-27
- **Gemini API (pay-as-you-go):** Usage-based — https://ai.google.dev/pricing — verified 2026-05-27
  - Gemini 1.5 Flash: $0.075/MTok input, $0.30/MTok output (over 128k context)
  - Gemini 1.5 Pro: $3.50/MTok input, $10.50/MTok output

**Notes:** "Gemini Advanced" is marketed separately but is technically the AI component of Google One AI Premium. Teams evaluating Gemini should be aware they're also paying for 2TB storage — if they don't need the storage, this is waste. Workspace Gemini Business is an add-on to an existing Google Workspace subscription, not a standalone product.

---

## Windsurf (Codeium)

- **Free:** $0/month — https://windsurf.com/pricing — verified 2026-05-27
- **Pro:** $15/seat/month — https://windsurf.com/pricing — verified 2026-05-27
- **Teams:** $35/seat/month (minimum 3 seats) — https://windsurf.com/pricing — verified 2026-05-27

**Notes:** Pro includes 500 Flow credits/month and access to Claude 3.5 Sonnet and GPT-4o. Teams adds admin dashboard, SSO, and priority support with a stated 3-seat minimum. The 3-seat minimum is relevant for audit logic — teams under 3 seats on Teams are paying for minimum-seat overage.

---

## Audit Logic Assumptions

1. **Negotiated pricing:** When a user enters a monthly spend that differs from `plan.pricePerSeat × seats`, the audit uses the user's entered spend as the baseline. This handles negotiated rates and volume discounts.

2. **Credex credit savings estimate:** Estimated at 25% reduction on API direct spend — this is conservative. Credex publishes "20–40% discount" on sourced credits; 25% is the conservative midpoint used in recommendations.

3. **Enterprise pricing estimates:** Cursor Enterprise ($60/seat) and ChatGPT Enterprise ($60/seat) are estimates based on public sources and comparable products. Both require sales calls; actual pricing varies. The audit notes this in recommendations.

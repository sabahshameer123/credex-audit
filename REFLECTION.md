# REFLECTION

## 1. The hardest bug I hit this week, and how I debugged it

The hardest bug was in the audit engine's savings calculation when a user had entered a custom monthly spend that differed from the calculated list price (e.g., they had a negotiated rate). The initial implementation always computed savings as `recommendedPlan.pricePerSeat * entry.seats` subtracted from `currentPlan.pricePerSeat * entry.seats` — ignoring the user's actual `monthlySpend` field entirely.

This meant that if someone was paying $350/month for Cursor Enterprise (negotiated down from $300 list), we'd calculate their savings as if they were paying $300. The result could be negative savings — recommending a downgrade that actually cost more than what they were paying.

I caught it while writing the test for the Cursor Enterprise → Business downgrade. The test passed for the list-price case but I manually tested with a custom spend and saw the savings figure was wrong.

My hypothesis: the savings math wasn't using `entry.monthlySpend` as the baseline. I traced the code from `auditTool()` back through every return statement and found I was constructing `monthlySavings` as `currentPlan.pricePerSeat * entry.seats - recommendedPrice` instead of `entry.monthlySpend - recommendedPrice`.

Fix was a one-line change, but it required re-verifying every test case because the expected values in tests were based on list prices. I added a comment in the code explaining that `entry.monthlySpend` is the source of truth, not the plan's listed price — because users may have negotiated rates.

---

## 2. A decision I reversed mid-week, and what made me reverse it

On Day 3 I had the email capture form appear at the top of the results page, before showing any audit results. My reasoning: capture the lead before they leave. This is common pattern for gated content.

The first user interview killed this immediately. The interviewee (a solo founder) said: "I'd close this instantly. You're asking me to pay before I see what I'm buying."

The assignment brief also explicitly stated: "Email is captured after value is shown, never before." I'd built it backwards.

I reversed the decision within the same session: moved the full audit results above the fold with no gate, and placed the email capture as an optional CTA below the per-tool breakdown. This felt counterintuitive — I worried fewer people would scroll to it — but it's the right product decision. The audit is the value. The email is the opt-in. Mixing them up destroys trust.

The lesson: re-read the brief before making UX decisions, and test with a real human before shipping.

---

## 3. What I would build in week 2

**Priority 1: Benchmark mode.** "Your AI spend per developer is $X — companies your size average $Y." This is the feature that makes the tool genuinely shareable. Right now the results page is useful to the person who ran the audit; benchmark mode makes it interesting to everyone who sees their tweet. I'd build an anonymised aggregate from the audits already collected — with enough submissions, the data becomes the product.

**Priority 2: Embeddable widget.** A `<script>` tag that drops a "Run AI Spend Audit" button onto any blog post or SaaS landing page. This is the distribution multiplier — Credex doesn't need to do the distribution itself if bloggers embed the widget. The viral loop closes: reader sees widget → runs audit → shares result → more readers.

**Priority 3: PDF export.** Many of the user interview subjects said they'd want to share the audit with their CEO or board as a cost-saving proposal. A well-formatted PDF makes this trivial. I'd use a React-to-PDF approach with a separate print stylesheet.

**Priority 4: Improve the AI summary with more context.** The current prompt doesn't have access to industry benchmarks. With a week of real audit data, I could feed aggregate percentiles into the prompt: "Your $400/developer/month is in the 78th percentile for coding-focused teams your size." That makes the AI summary genuinely surprising rather than just reformatting the numbers.

---

## 4. How I used AI tools

**Tools used:** Claude (claude.ai and API), GitHub Copilot in VS Code.

**For what:** Claude for architectural thinking and document drafting (GTM.md, ECONOMICS.md, this REFLECTION). Copilot for autocompletion of TypeScript boilerplate, CSS class patterns, and test case structure.

**What I didn't trust them with:**

The pricing data. Every price in `PRICING_DATA.md` was manually verified against official vendor pages on the day I wrote the rule. AI-generated pricing is plausibly wrong — Cursor's pricing changed in late 2024, and any model trained before that would give wrong numbers. I couldn't afford to have a defensible-reasoning requirement fail because I trusted a model's memory of a pricing page.

The audit engine logic itself. I wrote the decision trees manually, reasoning through each case. AI is good at generating code that looks right but may have subtle logic errors — for audit rules where the reasoning must be "one a finance person would agree with," I needed to own every decision myself.

**One specific time the AI was wrong:**

I asked Claude to draft the Gemini Advanced pricing details. It described "Gemini Advanced" as a standalone $19.99/month plan. It's not — it's bundled inside Google One AI Premium, which includes 2TB of storage. The distinction matters for the audit: a team of 5 paying for 5 Gemini Advanced "plans" might actually be paying for storage they don't need. I caught this by cross-referencing the official Google One page and rewrote that section manually.

---

## 5. Self-ratings

**Discipline: 7/10**
I worked every day and started early (Day 1 was planning, not coding — which was the right call). I could have pushed harder on Days 4-5 when momentum was high.

**Code quality: 8/10**
TypeScript throughout, no `any` in production code, Zod validation at the API boundary, clear separation between audit engine / storage / email / AI. The main weakness is no end-to-end tests — only unit tests for the engine. Given more time I'd add Playwright tests for the form submission flow.

**Design sense: 7/10**
The dark green aesthetic is intentional and distinctive — not the usual purple gradient. The results page hierarchy is clear. What I'd improve: the form UI is functional but not memorable. The results page is the one that gets screenshotted; the form should be too.

**Problem-solving: 8/10**
The email-gate reversal was a good catch. The pricing data accuracy issue was caught proactively. The test-first approach on the audit engine caught real bugs. Main gap: I didn't prototype the embeddable widget even at a proof-of-concept level.

**Entrepreneurial thinking: 7/10**
The GTM, ECONOMICS, and user interviews are substantive — real channels, real math, real conversations. The benchmark mode idea is good. What would push this to a 9: actually posting to a relevant Slack or Hacker News during the week and seeing what engagement looks like. I thought about it; I should have done it.

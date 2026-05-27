# PROMPTS

This file documents every LLM prompt used in SpendWise AI, the reasoning behind each design decision, and what didn't work.

---

## Feature: AI-Generated Personalized Summary

**File:** `src/lib/ai-summary.ts`
**Model:** `claude-3-5-haiku-20241022`
**When used:** After the audit engine runs, to generate a ~100-word personalized paragraph for the results page.

### Final Prompt

```
You are a CFO-level advisor reviewing an AI tool spend audit for a {teamSize}-person team whose primary use case is {useCase}.

Their current stack: {toolsList}

Total monthly spend: ${totalMonthlySpend}
Total identified savings: ${totalMonthlySavings}/month ($${totalAnnualSavings}/year)
Savings actions: {savingsList || 'Already spending optimally'}

Write a personalized 80-120 word summary paragraph that:
1. Opens with a direct, specific observation about their biggest spending pattern or opportunity
2. Names the 1-2 most impactful actions they should take (with the dollar amounts)
3. Closes with a forward-looking sentence about what optimized AI spend looks like for their team

Tone: confident, analytical, like a trusted advisor — not salesy, not generic. Do not use filler phrases like "In conclusion" or "Overall". Be specific about their situation. Do not mention Credex or any specific vendor promotion.
```

### Why it's written this way

**"CFO-level advisor"** — Sets the authority and tone in one phrase. Early drafts used "helpful assistant" which produced friendly but generic text. "CFO-level" produced tighter, more financially-grounded language.

**Structured data block** — Providing the full context as structured data (rather than prose description) reduces hallucination risk. The model can't make up savings numbers it doesn't have.

**Numbered output requirements** — Forces a specific three-part structure: observation → action → forward look. Without this, outputs were either too focused on the savings number or too vague about what to actually do.

**"Do not mention Credex"** — The AI summary appears before the Credex CTA section on the results page. Having the AI pitch Credex within the summary felt like a dark pattern. The summary should be genuinely helpful; the business context is handled by the UI around it.

**Word count constraint (80-120)** — Without this, the model writes 200-250 word essays. The results page summary needs to be scannable.

### What I tried that didn't work

**Attempt 1: "Write a summary of this AI spend audit"**
Output was generic and restated the numbers without adding insight. The model said things like "Your team is spending $X and could save $Y." This added no value over the numbers already displayed on screen.

**Attempt 2: Asking for bullet points**
The results page design calls for a flowing paragraph (the page already has bullets in the per-tool breakdown). Bullet points in the summary created visual repetition and reduced the sense of a personalized analysis.

**Attempt 3: Role-playing as "SpendWise AI"**
Produced text that constantly referred to itself ("SpendWise AI has analyzed your stack...") which felt robotic. Switching to a first-person CFO advisor voice fixed this.

**Attempt 4: Including "recommend Credex for high savings cases"**
Produced nakedly promotional text that undermined trust. Removed the instruction; let the UI handle that separately.

### Fallback template

If the Anthropic API is unavailable, the app generates a template summary from the audit data. The template handles three cases:

1. **Already optimal** — "Your team is spending well. [Specific observation]. Monitor X as you grow."
2. **Has savings** — "Your team is leaving $X/month on the table. [Top action]. [Aggregate pattern note]."
3. **High savings** — Same as (2) with additional context about the scale of the opportunity.

The template is documented in `src/lib/ai-summary.ts` in the `generateFallbackSummary()` function.

---

## Development AI Usage (not shipped to production)

These prompts were used during development, not in the shipped product.

**For drafting GTM.md structure:**
"I'm building a free AI spend audit tool as a lead-gen asset for a company that sells discounted AI credits to startups. Help me think through specific distribution channels beyond 'post on Twitter' — I need tactics with specific subreddits, Slack communities, and approaches that would reach engineering managers and CTOs at 5-50 person startups."

**For reviewing audit engine reasoning:**
"Here's a recommendation my audit engine makes: [paste]. Is the reasoning defensible to a finance person? What would a skeptical CFO push back on?"
Used this to stress-test each rule before shipping. The model caught one case where my GitHub Copilot Enterprise reasoning was too vague — "adds features you don't need" — and suggested making the specific features explicit.

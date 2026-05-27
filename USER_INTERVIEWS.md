# USER INTERVIEWS

Three conversations with potential users, conducted during the build week. Each was 10-15 minutes via DM/call.

---

## Interview 1 — RS, CTO, 12-person B2B SaaS (bootstrapped)

**Date:** Day 4 of build week
**How contacted:** Friend from college, now running a dev tools startup

**Direct quotes:**

> "We have Cursor for the engineers, ChatGPT Plus for the non-engineers, and Claude Pro for... honestly I'm not even sure who uses that one. I think I set it up for myself and then forgot."

> "I don't look at the individual tool invoices. It all goes through the company card and I see one big number at the end of the month. It's like $400, which feels fine, but I have no idea if it's fine."

> "The thing I'd actually want is something that tells me 'this one you can cut, this one you shouldn't.' Not just the total. The recommendation."

**Most surprising thing:** RS didn't know their Claude Pro subscription existed in an active, being-used sense. The tool had been purchased, forgotten, and was still running. This "zombie subscription" pattern is probably common — tools bought individually by different people, no central view.

**What it changed:** Added the "Chatting with the recruiter" style of prompting in the form — where it asks "which plan" with a note "not sure? check your billing email." Also made me prioritize the per-tool breakdown above the hero savings number first — the total is secondary to knowing which specific tool to cut.

---

## Interview 2 — AK, Engineering Manager, 35-person Series A startup

**Date:** Day 5
**How contacted:** Cold DM on X. They had tweeted: "just got the quarterly AI tools bill and oof." Replied within 2 hours.

**Direct quotes:**

> "We went GitHub Copilot Enterprise for everyone because someone said we needed the PR summary feature. Three months in, I asked around — nobody's using the PR summaries. We're on a $39/seat plan for a $19/seat feature set."

> "I would literally pay for a tool that did this. Wait, you said it's free? Then I really want it."

> "The thing I don't trust about these audit tools is they always push you toward whatever they're selling. If you tell me 'you're actually fine' I'll believe everything else you say."

**Most surprising thing:** AK explicitly said "I would pay for this" — which is a strong signal. But then immediately said "since it's free I trust it more." The pricing model (free tool, Credex upsell only for high-savings cases) is correct. Charging for the audit would undermine its credibility.

Also: the GitHub Copilot Enterprise → Business case turned out to be the most common real-world scenario I heard. AK's team had exactly the pattern my audit engine flags — Enterprise for features nobody uses.

**What it changed:** Strengthened the GitHub Copilot Enterprise → Business reasoning in the audit engine. Made the reasoning more specific: "PR summaries and fine-tuned models — do you actually use these?" rather than generic "Business has all the features you need." Also reinforced the "honest for optimal spend" UI state — AK's trust comment was the validation I needed for that design choice.

---

## Interview 3 — VP, 8-person product agency (charges clients for AI usage)

**Date:** Day 5
**How contacted:** Met at a local developer meetup, followed up via WhatsApp

**Direct quotes:**

> "We charge clients for AI usage on a per-project basis, so the question for me isn't what we're spending, it's what we're spending versus what we're billing. The audit doesn't help me with that."

> "That said, I know we're on way too many plans. We have Claude Team, we have ChatGPT Team, we have Cursor Business. If you ran an audit and said 'pick one chat AI, you don't need both,' that'd be useful."

> "I'd want to know: for a team like mine that uses AI heavily for client work, what's the benchmark? What does $X per person per month look like?"

**Most surprising thing:** The agency model completely changes the calculus — they're not optimizing for cost, they're optimizing for margin. An audit that says "save $300/month" doesn't resonate if that $300 is billed to clients. This user segment is not the primary target, but the benchmark feature idea ("what does $X/person look like for teams like yours") came directly from this conversation.

**What it changed:** Clarified the target user more sharply. The primary persona is a startup EM/CTO with internal cost pressure, not an agency that passes costs through. Mentioned this in GTM.md. Also added the "benchmark mode" to the Week 2 roadmap in REFLECTION.md — VP's quote about wanting peer benchmarks was the clearest articulation of why that feature matters.

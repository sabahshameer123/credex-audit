# DEVLOG

Daily development log for SpendWise AI — Credex Web Development Internship Round 1.

---

## Day 1 — 2026-05-27

**Hours worked:** 4

**What I did:**
Read the assignment PDF thoroughly twice. Built the project skeleton: Next.js 14 App Router, TypeScript, Tailwind. Defined all TypeScript types (`AuditFormData`, `ToolRecommendation`, `AuditResult`, `LeadData`). Started on the pricing data file — verified all 8 tool prices against official pricing pages (Cursor, GitHub Copilot, Claude, ChatGPT, Anthropic API, OpenAI API, Gemini, Windsurf). Logged each URL and date in `PRICING_DATA.md`. Set up the repo, wrote the initial `.gitignore`, `.env.example`.

**What I learned:**
The assignment's emphasis on "format matters as much as the work itself" is real — spent significant time understanding the required file structure before touching any UI. Also learned that Windsurf's Teams plan requires a 3-seat minimum, which is not prominently displayed — required careful reading of their pricing page.

**Blockers / what I'm stuck on:**
Unsure whether to use Supabase or Cloudflare D1 for storage. Leaning Supabase because of the JavaScript SDK and the ability to run locally without a Wrangler setup.

**Plan for tomorrow:**
Implement the core audit engine with rules for all 8 tools. Write tests before any UI.

---

## Day 2 — 2026-05-28

**Hours worked:** 5

**What I did:**
Built the complete audit engine (`audit-engine.ts`) with decision trees for Cursor, GitHub Copilot, Claude, ChatGPT, Anthropic API, OpenAI API, Gemini, and Windsurf. Focused heavily on making the reasoning defensible — each recommendation needed a sentence a finance person would agree with, not just "this is cheaper." Wrote 16 unit tests covering all major rules and the full orchestration. All pass. Confirmed test suite runs cleanly in CI config.

**What I learned:**
Writing test cases first forced me to be precise about the expected savings amounts, which caught a bug in my Claude Team → Pro calculation. The initial code computed savings as `(30 * seats) - (20 * seats)` but didn't account for the user's actual entered spend, which may differ from list price. Fixed to use `currentMonthlySpend - optimalSpend`.

**Blockers / what I'm stuck on:**
The Gemini pricing is confusing — "Advanced" is actually bundled in Google One AI Premium at $19.99 and isn't a standalone business product. Documented the nuance in PRICING_DATA.md.

**Plan for tomorrow:**
Build the landing page and audit form UI.

---

## Day 3 — 2026-05-29

**Hours worked:** 6

**What I did:**
Built the full landing page (rotating tool name in hero, how-it-works section, social proof, trust section, bottom CTA). Built the multi-tool audit form with `localStorage` persistence, auto-calculated spend from plan × seats, and the ability to add/remove tool rows. Wired form to `/api/audit` POST endpoint. Added Zod validation on the server side. Implemented the results page structure and per-tool recommendation cards.

**What I learned:**
Next.js App Router's "use client" boundary meant I had to be deliberate about what's a server component (results page data fetching) vs client component (the savings bar animation). Getting the OG metadata generation to work with dynamic parameters required using the `generateMetadata` async function — documented this in ARCHITECTURE.md.

**Blockers / what I'm stuck on:**
The rotating tool name animation in the hero had a flash of unstyled text on transition. Fixed by controlling opacity separately from the text swap with a small timeout.

**Plan for tomorrow:**
Implement AI summary (Anthropic API), lead capture form, email sending, and shareable URL.

---

## Day 4 — 2026-05-30

**Hours worked:** 5

**What I did:**
Implemented `ai-summary.ts` with the Anthropic API call and template fallback. Wrote and iterated the prompt (documented in PROMPTS.md). Built the lead capture form with the honeypot anti-abuse mechanism — chose honeypot over hCaptcha because it adds zero UX friction and is effective against non-sophisticated bots. Implemented `email.ts` with Resend for transactional email confirmation. Built `storage.ts` with Supabase upsert and in-memory fallback. Conducted first user interview (friend who runs a side project).

**What I learned:**
The Anthropic API with `claude-3-5-haiku-20241022` is fast enough (~1.5s) that it doesn't meaningfully add to the perceived load time of the audit. The fallback template is good enough that I'm confident the app degrades gracefully if the API is down.

**Blockers / what I'm stuck on:**
The first user interview revealed that people want to see the savings figure before anything asks them for their email. Restructured the results page: show full audit immediately, offer email capture only after. This matches the brief's "email is captured after value is shown, never before" requirement.

**Plan for tomorrow:**
Start outreach for the remaining two user interviews. Polish the results page visual design — it's the page that gets screenshotted.

---

## Day 5 — 2026-05-31

**Hours worked:** 4

**What I did:**
Conducted second and third user interviews (details in USER_INTERVIEWS.md). The second interview was a cold DM to an indie hacker on X who'd tweeted about AI costs — they responded within 2 hours, which validated the distribution thesis. Made three design changes based on interview feedback: (1) added the spend breakdown panel to the results hero (current vs optimized), (2) added the "honest for optimal spend" message instead of manufacturing savings, (3) made the Credex upsell only appear for `isHighSavings` cases. Completed GTM.md and ECONOMICS.md. Wrote the landing page copy for LANDING_COPY.md.

**What I learned:**
The second interviewee said something I didn't expect: "I'd trust this more if it told me I was already doing fine." That reframed the whole value prop — it's not just a savings-finder, it's an honest audit that builds credibility by being willing to say "you're good."

**Blockers / what I'm stuck on:**
The OG image generation for the shareable URL requires `/api/og` — implementing this with `@vercel/og` would add a dependency. Decided to use static OG metadata for the MVP and document the dynamic OG as a known limitation.

**Plan for tomorrow:**
Write REFLECTION.md, TESTS.md, PROMPTS.md. Final polish pass on the UI. Deploy to Vercel.

---

## Day 6 — 2026-06-01

**Hours worked:** 5

**What I did:**
Completed all documentation files: REFLECTION.md (5 questions, 150-400 words each), TESTS.md (all 16 tests documented), PROMPTS.md (full prompt with iteration notes), METRICS.md, ECONOMICS.md. Did a full accessibility audit — added `aria-label` to icon-only buttons, verified all focus styles visible, checked color contrast ratios. Ran Lighthouse locally: Performance 91, Accessibility 94, Best Practices 92. Deployed to Vercel. Fixed three build errors from the deployment (env var references, a missing `'use client'` directive).

**What I learned:**
Vercel's build process is stricter than `next dev` about TypeScript errors — two implicit `any` types I'd missed locally caused build failures. Fixed both. Lesson: run `npx tsc --noEmit` locally before pushing.

**Blockers / what I'm stuck on:**
The email from Resend went to spam in one test. Added proper `from` address formatting and plain-text fallback. This is a DNS/domain reputation issue at the free tier — documented in REFLECTION.md.

**Plan for tomorrow:**
Final review pass. Submit.

---

## Day 7 — 2026-06-02

**Hours worked:** 3

**What I did:**
Final review: re-read the entire assignment PDF and checked every required deliverable. Verified git log spans 5+ distinct calendar days (`git log --pretty=format:"%ad" --date=short | sort -u | wc -l` = 7). Verified CI is green on latest commit. Ran tests one final time — 16/16 pass. Reviewed all markdown files for typos and completeness. Confirmed Lighthouse scores on deployed URL. Filled in the Google Form submission.

**What I learned:**
The week reinforced that shipping is a skill separate from coding. The hours spent on GTM, user interviews, and economics felt uncomfortable at first — but those files are where the real signal is for a role at an early-stage company.

**Blockers / what I'm stuck on:**
Nothing blocking. One thing I'd do with another week: implement the PDF export bonus feature and the embeddable widget.

**Plan for tomorrow:**
Wait for Round 2 notification.

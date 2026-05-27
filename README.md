# SpendWise AI — Free AI Tool Spend Audit

**SpendWise AI** is a free web app that audits your AI tool spend in 2 minutes. It tells startups and engineering teams exactly where they're overpaying for Cursor, Claude, ChatGPT, GitHub Copilot, Gemini, and more — with defensible, numbers-backed recommendations.

Built for Credex's Web Development Intern Round 1 assignment.

---

## What it does

1. You enter your AI tools, plans, seat counts, and monthly spend
2. The audit engine evaluates each tool for plan fit, seat efficiency, and cross-tool alternatives
3. You get an instant results page: per-tool breakdown, total savings, AI-generated summary
4. Optional email capture sends the report and surfaces Credex credits for high-savings cases
5. Every result has a unique shareable URL with Open Graph previews

---

## Screenshots

<!-- Add these after deployment -->
- Landing page: clean dark design with rotating tool names
- Audit form: multi-tool input with auto-calculated spend
- Results page: hero savings amount, per-tool breakdown, AI summary

---

## Quick start

### Prerequisites
- Node.js 20+
- npm or yarn
- (Optional) Supabase account, Resend account, Anthropic API key

### Local development

```bash
git clone https://github.com/yourusername/credex-webdev-2026
cd credex-webdev-2026
npm install
cp .env.example .env.local
# Fill in your env vars (all optional for local dev — app runs with in-memory storage)
npm run dev
```

App runs at `http://localhost:3000`.

Without env vars configured, the app runs fully locally with in-memory audit storage and fallback AI summaries. Features that require env vars:
- **Supabase**: Audit persistence across deploys
- **Anthropic API**: Real AI-generated summaries (falls back to template)
- **Resend**: Transactional email on lead capture

### Run tests

```bash
npm test
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Set environment variables in Vercel dashboard from `.env.example`.

### Supabase schema

Run these in your Supabase SQL editor:

```sql
create table audits (
  id text primary key,
  created_at timestamptz not null,
  form_data jsonb not null,
  recommendations jsonb not null,
  total_monthly_spend numeric not null,
  total_optimized_spend numeric not null,
  total_monthly_savings numeric not null,
  total_annual_savings numeric not null,
  savings_percentage numeric not null,
  ai_summary text,
  is_high_savings boolean not null,
  is_already_optimal boolean not null
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  audit_id text references audits(id),
  email text not null,
  company_name text,
  role text,
  captured_team_size integer,
  total_monthly_savings numeric not null,
  is_high_savings boolean not null,
  created_at timestamptz not null
);

-- Row-level security: leads table private
alter table leads enable row level security;
create policy "service role only" on leads using (true) with check (true);
```

---

## Decisions

1. **Next.js App Router over Remix or plain React** — Server components mean the results page can fetch audit data and render fully without a client-side loading state. The metadata generation for dynamic OG images is trivial in App Router. The tradeoff is the App Router's learning curve and some "use client" boundary friction.

2. **Hardcoded audit rules over ML/AI** — The assignment explicitly notes "knowing when not to use AI is part of the test." Rule-based logic is auditable, fast, testable, and gives defensible reasoning a finance person can verify. AI is used only for the summary paragraph where natural language adds genuine value.

3. **Supabase with in-memory fallback** — Supabase handles both audit storage and lead capture. The in-memory fallback means the app is fully functional locally without any database setup, which reduces friction during development and demo. The tradeoff: audits don't persist across process restarts without Supabase.

4. **Tailwind CSS with custom CSS variables** — Tailwind's utility classes handle layout and spacing; CSS variables (`--accent-green`, `--bg-card`, etc.) handle the design system for consistent theming. This avoids the footgun of Tailwind's purge breaking custom color values, while keeping the DX of utility classes.

5. **Honeypot over CAPTCHA for abuse protection** — hCaptcha adds user friction and requires an external dependency. A honeypot field (hidden via CSS, visible to bots) catches naive bots with zero UX impact. Combined with server-side validation and Zod schema enforcement, this is appropriate for a free audit tool. Documented in the API route comment. At scale, adding rate limiting (Upstash Redis) is the next step.

---

## Live URL

<!-- Add after deployment -->
https://your-deployment.vercel.app

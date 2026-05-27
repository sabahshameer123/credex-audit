# Architecture

## System Diagram

```mermaid
graph TD
    A[User browser] -->|POST /api/audit| B[Next.js API Route]
    B --> C[Zod validation]
    C --> D[Audit Engine\nrules-based, no AI]
    D --> E[AI Summary\nAnthropic API]
    E -->|fallback| F[Template summary]
    D --> G[Supabase\naudit storage]
    G -->|in-memory fallback| H[Process memory]
    B -->|AuditResult + id| A

    A -->|GET /results/:id| I[Next.js RSC]
    I --> G
    I -->|generateMetadata| J[Dynamic OG image\n/api/og?id=]
    
    A -->|POST /api/lead| K[Lead API]
    K --> L[Honeypot check]
    L --> M[Supabase leads table]
    M --> N[Resend email]

    style D fill:#0a0f0d,color:#00ff87,stroke:#1e2e24
    style E fill:#0a0f0d,color:#00e5cc,stroke:#1e2e24
    style G fill:#0a0f0d,color:#b5ff4b,stroke:#1e2e24
```

## Data Flow: Input → Audit Result

1. **Form input** — User fills `AuditFormData`: `teamSize`, `useCase`, array of `ToolEntry` (toolId, planId, seats, monthlySpend). Form state persists to `localStorage` across reloads.

2. **Validation** — Zod schema (`auditFormSchema`) validates all fields server-side before any processing.

3. **Audit engine** — `auditTool()` evaluates each `ToolEntry` independently against a decision tree of pricing rules. Rules check: (a) is the plan right-sized for the seat count? (b) is there a cheaper plan from the same vendor with identical capability? (c) is there a substantially cheaper alternative tool for the use case? (d) is the spend high enough to route through Credex credits? Returns `ToolRecommendation[]` with deterministic savings math.

4. **Aggregation** — `runAudit()` sums savings across all tools, computes `savingsPercentage`, sets `isHighSavings` (>$500/mo) and `isAlreadyOptimal` (<$100/mo savings), assigns a `nanoid` identifier.

5. **AI summary** — Anthropic Claude 3.5 Haiku generates a ~100-word personalized paragraph. Fails gracefully to a template summary if the API is unavailable or returns an error.

6. **Storage** — Audit is upserted to Supabase `audits` table (JSONB) and cached in process memory. If Supabase isn't configured, memory is the only store.

7. **Response** — API returns the full `AuditResult` with `id`. Client redirects to `/results/:id`.

8. **Results page** — Next.js Server Component fetches audit by ID from Supabase/memory. Generates dynamic `<meta>` tags for OG/Twitter cards. Renders `ResultsDashboard` client component with progressive savings bar animation.

## Stack choice

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 App Router | RSC for results page SEO + OG metadata; API routes co-located |
| Language | TypeScript | Type safety for pricing logic + recommendation types |
| Styling | Tailwind + CSS variables | Utility classes for layout, CSS vars for consistent design tokens |
| Database | Supabase (PostgreSQL) | Free tier, instant setup, real-time if needed later |
| Email | Resend | Modern API, 3k free/month, excellent deliverability |
| AI | Anthropic Claude 3.5 Haiku | Fast, cheap, good for structured paragraph generation |
| Testing | Jest + ts-jest | Straightforward for unit testing the audit engine |
| Deploy | Vercel | Zero-config Next.js, global edge, free tier |
| Animation | CSS transitions | No JS animation library needed for the savings bar; Framer Motion available for more complex interactions |

## What I'd change at 10k audits/day

1. **Move audit results to Redis** with a 7-day TTL for fast retrieval — Supabase becomes write-only for analytics
2. **Add Upstash rate limiting** per IP (already scaffolded) — 10 audits/IP/hour
3. **Queue AI summary generation** with a background job (Trigger.dev) — decouple from request latency
4. **CDN-cache results pages** at the edge — audit results are immutable after creation
5. **Split leads into a separate service** with dedicated write path and webhook for Credex CRM integration
6. **Add a benchmarking API** — at volume, aggregate anonymized spend data to power the "companies your size spend X" benchmark feature

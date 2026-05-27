# TESTS

All tests are in `__tests__/audit-engine.test.ts`. Run with:

```bash
npm test
```

All 16 tests pass. The suite covers the audit engine exclusively (as required) — this is the most critical business logic in the app.

---

## Test list

### File: `__tests__/audit-engine.test.ts`

| # | Test name | What it covers | Run command |
|---|---|---|---|
| 1 | `recommends downgrading Enterprise to Business for teams under 20 seats` | Cursor Enterprise → Business downgrade rule; savings math ($100/mo for 5 seats) | `npm test` |
| 2 | `recommends downgrading Business to Pro for solo/duo coding teams` | Cursor Business → Pro for ≤2 users; checks SSO reasoning in output | `npm test` |
| 3 | `suggests Windsurf as cheaper alternative for 3+ seat Pro teams` | Cross-tool switch recommendation (Cursor → Windsurf); savings per seat | `npm test` |
| 4 | `recommends 2x individual Pro over Team for 2-seat deployments` | Claude Team → 2× Pro calculation; checks $20 savings | `npm test` |
| 5 | `recommends downgrading Max to Pro for writing/coding use cases` | Claude Max → Pro for non-research use cases; $80/mo savings | `npm test` |
| 6 | `marks Claude Enterprise as optimal for teams of 5+ with data use case` | Ensures Enterprise is NOT flagged at justified team sizes | `npm test` |
| 7 | `recommends Credex credits for heavy Anthropic API spend (>$500/mo)` | Credits recommendation triggers at >$500 API spend; 25% savings estimate | `npm test` |
| 8 | `does NOT recommend credits for API spend under $500/mo` | Negative case: ensures credits recommendation doesn't fire for light usage | `npm test` |
| 9 | `recommends downgrading Enterprise to Business for small teams` | GitHub Copilot Enterprise → Business for <10 seats; $80/mo savings for 4 seats | `npm test` |
| 10 | `correctly aggregates savings across multiple tools` | Full `runAudit()` orchestration with 3 tools; checks total spend, savings, percentage | `npm test` |
| 11 | `correctly identifies already-optimal spend` | `isAlreadyOptimal: true` when savings < $100/mo | `npm test` |
| 12 | `flags isHighSavings for audits above $500/mo in savings` | `isHighSavings: true` triggers correctly at $750/mo savings | `npm test` |
| 13 | `returns a unique ID for each audit` | `nanoid` generates different IDs for identical inputs | `npm test` |
| 14 | `handles zero spend (free plans) without dividing by zero` | Edge case: `savingsPercentage` is 0 (not NaN) when totalMonthlySpend is 0 | `npm test` |
| 15 | `flags Teams plan for under-minimum seat count` | Windsurf Teams → Pro for <3 seats; checks correct savings | `npm test` |
| 16 | `recommends downgrading ChatGPT Enterprise to Team for <10 seats` | ChatGPT Enterprise → Team downgrade; $150/mo savings for 5 seats | `npm test` |

---

## Coverage

The audit engine (`src/lib/audit-engine.ts`) is the core logic layer. All major branches are covered:

- **Cursor:** Enterprise, Business, Pro (all three distinct rule branches)
- **GitHub Copilot:** Enterprise downgrade
- **Claude:** Team, Max, Enterprise rules
- **ChatGPT:** Enterprise downgrade
- **Anthropic API:** Credits recommendation (positive and negative cases)
- **Windsurf:** Teams minimum seat enforcement
- **`runAudit()` orchestration:** Multi-tool aggregation, already-optimal detection, high-savings detection, unique ID generation, zero-spend edge case

## What tests do NOT cover (known gaps)

- API route input/output (would require integration test setup)
- AI summary generation (tested by fallback in unit context; API call is behind feature flag)
- Email sending (side effect, tested manually during deployment)
- Supabase storage (requires real credentials; mocking adds complexity beyond scope)
- UI interactions (no Playwright/Cypress tests in this version)

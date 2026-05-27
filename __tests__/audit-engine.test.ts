import { auditTool, runAudit } from '../src/lib/audit-engine';
import type { ToolEntry, AuditFormData } from '../src/types';

// ─── Test 1: Cursor Enterprise downgrade ─────────────────────────────────────
describe('auditTool — Cursor', () => {
  it('recommends downgrading Enterprise to Business for teams under 20 seats', () => {
    const entry: ToolEntry = {
      toolId: 'cursor',
      planId: 'enterprise',
      seats: 5,
      monthlySpend: 300, // 5 * $60
    };
    const rec = auditTool(entry, 10, 'coding');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.recommendedPlanId).toBe('business');
    expect(rec.monthlySavings).toBe(100); // 5 * (60 - 40)
    expect(rec.annualSavings).toBe(1200);
    expect(rec.reasoning).toContain('Business');
    expect(rec.monthlySavings).toBeGreaterThan(0);
  });

  it('recommends downgrading Business to Pro for solo/duo coding teams', () => {
    const entry: ToolEntry = {
      toolId: 'cursor',
      planId: 'business',
      seats: 2,
      monthlySpend: 80, // 2 * $40
    };
    const rec = auditTool(entry, 2, 'coding');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.recommendedPlanId).toBe('pro');
    expect(rec.monthlySavings).toBe(40); // 2 * (40 - 20)
    expect(rec.reasoning).toContain('SSO');
  });

  it('suggests Windsurf as cheaper alternative for 3+ seat Pro teams', () => {
    const entry: ToolEntry = {
      toolId: 'cursor',
      planId: 'pro',
      seats: 5,
      monthlySpend: 100, // 5 * $20
    };
    const rec = auditTool(entry, 10, 'coding');

    expect(rec.recommendationType).toBe('switch_tool');
    expect(rec.recommendedToolId).toBe('windsurf');
    expect(rec.monthlySavings).toBe(25); // 5 * (20 - 15)
  });
});

// ─── Test 2: Claude plan logic ────────────────────────────────────────────────
describe('auditTool — Claude', () => {
  it('recommends 2x individual Pro over Team for 2-seat deployments', () => {
    const entry: ToolEntry = {
      toolId: 'claude',
      planId: 'team',
      seats: 2,
      monthlySpend: 60, // 2 * $30
    };
    const rec = auditTool(entry, 2, 'writing');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.monthlySavings).toBe(20); // $60 - $40
    expect(rec.reasoning).toContain('$40');
  });

  it('recommends downgrading Max to Pro for writing/coding use cases', () => {
    const entry: ToolEntry = {
      toolId: 'claude',
      planId: 'max',
      seats: 1,
      monthlySpend: 100,
    };
    const rec = auditTool(entry, 3, 'writing');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.recommendedPlanId).toBe('pro');
    expect(rec.monthlySavings).toBe(80); // $100 - $20
  });

  it('marks Claude Enterprise as optimal for teams of 5+ with data use case', () => {
    const entry: ToolEntry = {
      toolId: 'claude',
      planId: 'enterprise',
      seats: 10,
      monthlySpend: 600,
    };
    const rec = auditTool(entry, 10, 'data');

    // 10 seats: enterprise not triggering downgrade (requires < 5)
    expect(rec.recommendationType).toBe('already_optimal');
    expect(rec.monthlySavings).toBe(0);
  });
});

// ─── Test 3: API spend — Credex credit recommendation ────────────────────────
describe('auditTool — API tools', () => {
  it('recommends Credex credits for heavy Anthropic API spend (>$500/mo)', () => {
    const entry: ToolEntry = {
      toolId: 'anthropic_api',
      planId: 'payg',
      seats: 1,
      monthlySpend: 1200,
    };
    const rec = auditTool(entry, 10, 'mixed');

    expect(rec.recommendationType).toBe('use_credits');
    expect(rec.credexApplicable).toBe(true);
    expect(rec.monthlySavings).toBeGreaterThan(0);
    expect(rec.monthlySavings).toBe(300); // 25% of $1200
    expect(rec.reasoning).toContain('Credex');
  });

  it('does NOT recommend credits for API spend under $500/mo', () => {
    const entry: ToolEntry = {
      toolId: 'openai_api',
      planId: 'payg',
      seats: 1,
      monthlySpend: 200,
    };
    const rec = auditTool(entry, 5, 'coding');

    expect(rec.recommendationType).toBe('already_optimal');
    expect(rec.monthlySavings).toBe(0);
  });
});

// ─── Test 4: GitHub Copilot ───────────────────────────────────────────────────
describe('auditTool — GitHub Copilot', () => {
  it('recommends downgrading Enterprise to Business for small teams', () => {
    const entry: ToolEntry = {
      toolId: 'github_copilot',
      planId: 'enterprise',
      seats: 4,
      monthlySpend: 156, // 4 * $39
    };
    const rec = auditTool(entry, 10, 'coding');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.recommendedPlanId).toBe('business');
    expect(rec.monthlySavings).toBe(80); // 4 * (39 - 19)
    expect(rec.annualSavings).toBe(960);
  });
});

// ─── Test 5: runAudit orchestration ──────────────────────────────────────────
describe('runAudit — full audit orchestration', () => {
  it('correctly aggregates savings across multiple tools', () => {
    const formData: AuditFormData = {
      teamSize: 8,
      useCase: 'coding',
      tools: [
        // Cursor Enterprise for 5 users → should flag to Business (-$100/mo)
        { toolId: 'cursor', planId: 'enterprise', seats: 5, monthlySpend: 300 },
        // Anthropic API $800/mo → 25% savings ($200)
        { toolId: 'anthropic_api', planId: 'payg', seats: 1, monthlySpend: 800 },
        // Claude Pro (optimal for coding)
        { toolId: 'claude', planId: 'pro', seats: 1, monthlySpend: 20 },
      ],
    };

    const audit = runAudit(formData, '');

    expect(audit.totalMonthlySpend).toBe(1120);
    expect(audit.totalMonthlySavings).toBeGreaterThan(0);
    expect(audit.totalMonthlySavings).toBe(300); // $100 Cursor + $200 API
    expect(audit.totalAnnualSavings).toBe(3600);
    expect(audit.savingsPercentage).toBeCloseTo(26.79, 1);
    expect(audit.isHighSavings).toBe(false); // $300 < $500
    expect(audit.recommendations).toHaveLength(3);
    expect(audit.id).toBeTruthy();
    expect(audit.createdAt).toBeTruthy();
  });

  it('correctly identifies already-optimal spend', () => {
    const formData: AuditFormData = {
      teamSize: 1,
      useCase: 'writing',
      tools: [
        { toolId: 'claude', planId: 'pro', seats: 1, monthlySpend: 20 },
      ],
    };

    const audit = runAudit(formData, '');

    expect(audit.isAlreadyOptimal).toBe(true);
    expect(audit.totalMonthlySavings).toBe(0);
    expect(audit.savingsPercentage).toBe(0);
  });

  it('flags isHighSavings for audits above $500/mo in savings', () => {
    const formData: AuditFormData = {
      teamSize: 20,
      useCase: 'mixed',
      tools: [
        // Very heavy API spend → $2000 * 25% = $500 savings (exactly, so not high)
        { toolId: 'anthropic_api', planId: 'payg', seats: 1, monthlySpend: 3000 },
      ],
    };

    const audit = runAudit(formData, '');

    expect(audit.isHighSavings).toBe(true); // $750 > $500
    expect(audit.totalMonthlySavings).toBe(750);
  });

  it('returns a unique ID for each audit', () => {
    const formData: AuditFormData = {
      teamSize: 5,
      useCase: 'coding',
      tools: [{ toolId: 'cursor', planId: 'pro', seats: 2, monthlySpend: 40 }],
    };

    const audit1 = runAudit(formData);
    const audit2 = runAudit(formData);

    expect(audit1.id).not.toBe(audit2.id);
  });

  it('handles zero spend (free plans) without dividing by zero', () => {
    const formData: AuditFormData = {
      teamSize: 1,
      useCase: 'writing',
      tools: [{ toolId: 'claude', planId: 'free', seats: 1, monthlySpend: 0 }],
    };

    const audit = runAudit(formData);

    expect(audit.savingsPercentage).toBe(0);
    expect(audit.totalMonthlySpend).toBe(0);
    expect(audit.isNaN).toBeUndefined(); // no NaN
  });
});

// ─── Test 6: Windsurf plan logic ─────────────────────────────────────────────
describe('auditTool — Windsurf', () => {
  it('flags Teams plan for under-minimum seat count', () => {
    const entry: ToolEntry = {
      toolId: 'windsurf',
      planId: 'teams',
      seats: 2,
      monthlySpend: 70, // 2 * $35
    };
    const rec = auditTool(entry, 2, 'coding');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.recommendedPlanId).toBe('pro');
    expect(rec.monthlySavings).toBe(40); // $70 - (2 * $15)
  });
});

// ─── Test 7: ChatGPT enterprise for small team ───────────────────────────────
describe('auditTool — ChatGPT', () => {
  it('recommends downgrading ChatGPT Enterprise to Team for <10 seats', () => {
    const entry: ToolEntry = {
      toolId: 'chatgpt',
      planId: 'enterprise',
      seats: 5,
      monthlySpend: 300, // 5 * $60
    };
    const rec = auditTool(entry, 5, 'writing');

    expect(rec.recommendationType).toBe('downgrade_plan');
    expect(rec.recommendedPlanId).toBe('team');
    expect(rec.monthlySavings).toBe(150); // 5 * (60 - 30)
  });
});

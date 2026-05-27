import { nanoid } from 'nanoid';
import type {
  AuditFormData,
  AuditResult,
  ToolEntry,
  ToolRecommendation,
  RecommendationType,
  ToolId,
  UseCase,
} from '@/types';
import { TOOL_MAP, getToolPlan } from './pricing-data';

// ─── Core Audit Logic ─────────────────────────────────────────────────────────

/**
 * Evaluate a single tool entry and return a recommendation.
 * Logic must be defensible — a finance person should read it and agree.
 */
export function auditTool(entry: ToolEntry, teamSize: number, useCase: UseCase): ToolRecommendation {
  const tool = TOOL_MAP[entry.toolId];
  const currentPlan = getToolPlan(entry.toolId, entry.planId);

  if (!tool || !currentPlan) {
    return buildOptimalRec(entry, 'Already optimal — tool not found in database', false);
  }

  const currentMonthlySpend = entry.monthlySpend;
  const pricePerSeat = currentPlan.pricePerSeat;

  // ─── 1. Cursor-specific rules ───────────────────────────────────────────
  if (entry.toolId === 'cursor') {
    // Enterprise for <20 users is overkill — Business has identical features at 33% less
    if (entry.planId === 'enterprise' && entry.seats < 20) {
      const businessPrice = 40 * entry.seats;
      const savings = currentMonthlySpend - businessPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'business',
          recommendedPlanName: 'Business',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `Cursor Enterprise requires a minimum of 20 seats and adds custom contracts — at ${entry.seats} seats, Business ($40/seat) includes all the same IDE features, SSO, and usage analytics you need for $${savings}/month less.`,
          credexApplicable: true,
        };
      }
    }

    // Business for 1-2 users who don't need SSO/analytics → Pro is sufficient
    if (entry.planId === 'business' && entry.seats <= 2 && useCase === 'coding') {
      const proPrice = 20 * entry.seats;
      const savings = currentMonthlySpend - proPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'pro',
          recommendedPlanName: 'Pro',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `At ${entry.seats} seats, Cursor Business costs $${currentMonthlySpend}/month. Cursor Pro ($20/seat) provides identical model access and completion limits — the Business tier adds centralized billing and SSO, which has no value at this team size. Downgrading saves $${savings}/month with no capability loss.`,
          credexApplicable: true,
        };
      }
    }

    // Pro for a coding use case team: suggest Windsurf as cheaper alternative
    if (entry.planId === 'pro' && entry.seats >= 3 && useCase === 'coding') {
      const windsurfPrice = 15 * entry.seats;
      const savings = currentMonthlySpend - windsurfPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'switch_tool',
          recommendedToolId: 'windsurf',
          recommendedToolName: 'Windsurf Pro',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `Windsurf Pro ($15/seat) offers comparable AI-assisted coding with Claude 3.5 and GPT-4o access — at ${entry.seats} seats versus Cursor Pro ($20/seat), the feature parity for standard completion workflows makes Windsurf $${savings}/month cheaper. Cursor maintains a UI/UX edge for power users; teams prioritising cost should evaluate Windsurf first.`,
          credexApplicable: false,
        };
      }
    }
  }

  // ─── 2. GitHub Copilot rules ─────────────────────────────────────────────
  if (entry.toolId === 'github_copilot') {
    // Enterprise for teams without PR summaries/fine-tuning → Business is sufficient
    if (entry.planId === 'enterprise' && entry.seats < 10) {
      const businessPrice = 19 * entry.seats;
      const savings = currentMonthlySpend - businessPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'business',
          recommendedPlanName: 'Business',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `GitHub Copilot Enterprise adds PR summaries and fine-tuned models — at ${entry.seats} seats, these features rarely deliver ROI compared to their $20/seat premium over Business. Copilot Business ($19/seat) includes IP indemnity, audit logs, and all core completion features.`,
          credexApplicable: true,
        };
      }
    }

    // Individual vs Business pricing — business is actually cheaper at 2+ users vs two individuals
    if (entry.planId === 'individual' && entry.seats >= 2) {
      // At 2+ seats, Business ($19) is slightly more but adds org features
      return buildOptimalRec(entry, `GitHub Copilot Individual at ${entry.seats} seats — note: Business ($19/seat) adds org policies and IP indemnity for $9/seat more. If you lack an org billing setup, this upgrade is worth evaluating.`, false);
    }
  }

  // ─── 3. Claude (Anthropic chat) rules ────────────────────────────────────
  if (entry.toolId === 'claude') {
    // Team plan for 2 people — use Pro x2 instead (cheaper: $40 vs $60)
    if (entry.planId === 'team' && entry.seats === 2) {
      const proPrice = 20 * 2; // two Pro accounts
      const savings = currentMonthlySpend - proPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'pro',
          recommendedPlanName: 'Pro (×2 individual)',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `Claude Team costs $30/seat with a 2-seat minimum ($60/month). Two individual Pro accounts at $20/seat = $40/month — same model access and usage limits, $20/month cheaper. The Team plan adds shared Projects and centralised billing; if those aren't used, the individual plan is strictly better value at this seat count.`,
          credexApplicable: true,
        };
      }
    }

    // Max plan for non-research use cases — Pro is usually sufficient
    if (entry.planId === 'max' && (useCase === 'writing' || useCase === 'coding')) {
      const savings = currentMonthlySpend - 20;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'pro',
          recommendedPlanName: 'Pro',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `Claude Max ($100/month) provides 5× more usage than Pro — beneficial for heavy research and data workflows. For ${useCase} use cases, Pro ($20/month) provides sufficient message volume for typical workloads. Monitor your Pro usage for 2 weeks; upgrade only if you consistently hit limits.`,
          credexApplicable: true,
        };
      }
    }

    // Enterprise for <5 users — Team is sufficient
    if (entry.planId === 'enterprise' && entry.seats < 5) {
      const teamPrice = 30 * entry.seats;
      const savings = currentMonthlySpend - teamPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'team',
          recommendedPlanName: 'Team',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `Claude Enterprise adds SSO/SAML, custom context windows, and dedicated support — at ${entry.seats} seats, these controls are typically only needed at 10+ seat organizations. Team ($30/seat) includes shared Projects, centralized billing, and equivalent model access for $30/seat less.`,
          credexApplicable: true,
        };
      }
    }
  }

  // ─── 4. ChatGPT rules ────────────────────────────────────────────────────
  if (entry.toolId === 'chatgpt') {
    // Plus for team of 2+ (Team is only $10/seat more but adds data-not-trained protection)
    if (entry.planId === 'plus' && entry.seats >= 2) {
      return buildOptimalRec(
        entry,
        `Multiple ChatGPT Plus accounts ($20/seat) — ChatGPT Team ($30/seat, min 2) adds data privacy protection (conversations not used for training) and an admin console. At ${entry.seats} seats, the data protection alone may justify the $10/seat premium depending on your data sensitivity.`,
        false
      );
    }

    // Enterprise for small teams
    if (entry.planId === 'enterprise' && entry.seats < 10) {
      const teamPrice = 30 * entry.seats;
      const savings = currentMonthlySpend - teamPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'team',
          recommendedPlanName: 'Team',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `ChatGPT Enterprise adds SSO, domain verification, and advanced security — features that require dedicated IT administration to configure and maintain. At ${entry.seats} seats, Team ($30/seat) provides all core capabilities including data privacy and GPT-4o access.`,
          credexApplicable: true,
        };
      }
    }

    // Paying for ChatGPT Plus primarily for coding — Cursor/Copilot is more fit for purpose
    if (entry.planId === 'plus' && useCase === 'coding' && entry.seats === 1) {
      return buildOptimalRec(
        entry,
        `ChatGPT Plus ($20/seat) for coding use: consider a dedicated IDE assistant like Cursor Pro ($20/seat) or Windsurf Pro ($15/seat) instead — they integrate with your editor and offer inline completions and codebase-aware context that ChatGPT's interface can't match for day-to-day coding.`,
        false
      );
    }
  }

  // ─── 5. API Direct rules (Anthropic & OpenAI) ────────────────────────────
  if (entry.toolId === 'anthropic_api' || entry.toolId === 'openai_api') {
    const apiSpend = entry.monthlySpend;

    // Heavy API spend → credits route could save 20-40%
    if (apiSpend > 500) {
      const estimatedSavings = Math.round(apiSpend * 0.25); // 25% is conservative for Credex credits
      return {
        ...baseRec(entry, tool.name, 'Pay-as-you-go', currentMonthlySpend),
        recommendationType: 'use_credits',
        monthlySavings: estimatedSavings,
        annualSavings: estimatedSavings * 12,
        reasoning: `At $${apiSpend}/month in ${tool.name} API costs, sourced AI infrastructure credits from Credex can reduce this by 20–35% — credits are sourced from companies that overforecast compute budgets and are resold at a discount. At $${apiSpend}/month, a 25% reduction saves ~$${estimatedSavings}/month ($${estimatedSavings * 12}/year).`,
        credexApplicable: true,
      };
    }

    // Light API usage — consider switching between vendors based on use case
    if (apiSpend <= 100 && useCase === 'coding' && entry.toolId === 'openai_api') {
      return buildOptimalRec(
        entry,
        `OpenAI API at $${apiSpend}/month for coding tasks — Anthropic Claude 3.5 Haiku ($0.80/MTok) is significantly cheaper than GPT-4o mini ($0.15/MTok) for short coding completions with comparable quality. Worth benchmarking on your specific workload.`,
        false
      );
    }
  }

  // ─── 6. Gemini rules ─────────────────────────────────────────────────────
  if (entry.toolId === 'gemini') {
    // Advanced (individual) vs Workspace for a team
    if (entry.planId === 'advanced' && entry.seats >= 3) {
      const workspacePrice = 24 * entry.seats;
      const currentCalc = 19.99 * entry.seats;
      const savings = currentCalc - workspacePrice;
      if (savings < 0) {
        // Workspace is actually more expensive — stay on Advanced
        return buildOptimalRec(entry, `Multiple Gemini Advanced accounts ($19.99/seat) — Gemini Workspace Business ($24/seat) adds enterprise data protection and admin controls, but at ${entry.seats} seats the $${Math.abs(Math.round(savings))}/month premium requires justification based on your data compliance needs.`, false);
      }
    }
  }

  // ─── 7. Windsurf rules ───────────────────────────────────────────────────
  if (entry.toolId === 'windsurf') {
    // Teams for <3 users — minimum seat requirement means overpaying
    if (entry.planId === 'teams' && entry.seats < 3) {
      const proPrice = 15 * entry.seats;
      const savings = currentMonthlySpend - proPrice;
      if (savings > 0) {
        return {
          ...baseRec(entry, tool.name, currentPlan.name, currentMonthlySpend),
          recommendationType: 'downgrade_plan',
          recommendedPlanId: 'pro',
          recommendedPlanName: 'Pro',
          monthlySavings: savings,
          annualSavings: savings * 12,
          reasoning: `Windsurf Teams requires a 3-seat minimum — at ${entry.seats} seat(s), you're paying for unused capacity. Windsurf Pro ($15/seat) delivers identical model access and Flow credits for individual accounts.`,
          credexApplicable: false,
        };
      }
    }
  }

  // ─── Fallback: already optimal ───────────────────────────────────────────
  return buildOptimalRec(entry, `${tool.name} ${currentPlan.name} is appropriately sized for your ${useCase} use case at ${entry.seats} seat(s).`, currentMonthlySpend > 200);
}

// ─── Audit Orchestrator ───────────────────────────────────────────────────────

export function runAudit(formData: AuditFormData, aiSummary = ''): AuditResult {
  const recommendations: ToolRecommendation[] = formData.tools.map((entry) =>
    auditTool(entry, formData.teamSize, formData.useCase)
  );

  const totalMonthlySpend = formData.tools.reduce((sum, t) => sum + t.monthlySpend, 0);
  const totalMonthlySavings = recommendations.reduce((sum, r) => sum + r.monthlySavings, 0);
  const totalOptimizedSpend = totalMonthlySpend - totalMonthlySavings;
  const totalAnnualSavings = totalMonthlySavings * 12;
  const savingsPercentage = totalMonthlySpend > 0 ? (totalMonthlySavings / totalMonthlySpend) * 100 : 0;

  return {
    id: nanoid(10),
    createdAt: new Date().toISOString(),
    formData,
    recommendations,
    totalMonthlySpend,
    totalOptimizedSpend,
    totalMonthlySavings,
    totalAnnualSavings,
    savingsPercentage,
    aiSummary,
    isHighSavings: totalMonthlySavings > 500,
    isAlreadyOptimal: totalMonthlySavings < 100,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function baseRec(entry: ToolEntry, toolName: string, planName: string, spend: number) {
  return {
    toolId: entry.toolId,
    toolName,
    currentPlanName: planName,
    currentMonthlySpend: spend,
    credexApplicable: false,
  };
}

function buildOptimalRec(
  entry: ToolEntry,
  reasoning: string,
  credexApplicable: boolean
): ToolRecommendation {
  const tool = TOOL_MAP[entry.toolId];
  const plan = getToolPlan(entry.toolId, entry.planId);
  return {
    toolId: entry.toolId,
    toolName: tool?.name ?? entry.toolId,
    currentPlanName: plan?.name ?? entry.planId,
    currentMonthlySpend: entry.monthlySpend,
    recommendationType: 'already_optimal' as RecommendationType,
    monthlySavings: 0,
    annualSavings: 0,
    reasoning,
    credexApplicable,
  };
}

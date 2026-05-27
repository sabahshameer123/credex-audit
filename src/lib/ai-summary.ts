import Anthropic from '@anthropic-ai/sdk';
import type { AuditResult } from '@/types';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Generate a personalized ~100-word AI summary for the audit result.
 * Falls back to a templated summary if the API fails.
 * Full prompt documented in PROMPTS.md.
 */
export async function generateAiSummary(audit: AuditResult): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'placeholder') {
    return generateFallbackSummary(audit);
  }

  const toolsList = audit.recommendations
    .map((r) => `${r.toolName} (${r.currentPlanName}): $${r.currentMonthlySpend}/month`)
    .join(', ');

  const savingsList = audit.recommendations
    .filter((r) => r.monthlySavings > 0)
    .map((r) => `${r.toolName}: save $${r.monthlySavings}/month by ${r.recommendationType.replace(/_/g, ' ')}`)
    .join('; ');

  const prompt = `You are a CFO-level advisor reviewing an AI tool spend audit for a ${audit.formData.teamSize}-person team whose primary use case is ${audit.formData.useCase}.

Their current stack: ${toolsList}

Total monthly spend: $${audit.totalMonthlySpend}
Total identified savings: $${audit.totalMonthlySavings}/month ($${audit.totalAnnualSavings}/year)
Savings actions: ${savingsList || 'Already spending optimally'}

Write a personalized 80-120 word summary paragraph that:
1. Opens with a direct, specific observation about their biggest spending pattern or opportunity
2. Names the 1-2 most impactful actions they should take (with the dollar amounts)
3. Closes with a forward-looking sentence about what optimized AI spend looks like for their team

Tone: confident, analytical, like a trusted advisor — not salesy, not generic. Do not use filler phrases like "In conclusion" or "Overall". Be specific about their situation. Do not mention Credex or any specific vendor promotion.`;

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 256,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      return content.text.trim();
    }
    return generateFallbackSummary(audit);
  } catch (err) {
    console.error('AI summary generation failed, using fallback:', err);
    return generateFallbackSummary(audit);
  }
}

/**
 * Template-based fallback summary — no AI required.
 */
function generateFallbackSummary(audit: AuditResult): string {
  const { totalMonthlySpend, totalMonthlySavings, totalAnnualSavings, formData, recommendations } = audit;
  const highestSavingsTool = recommendations.reduce((best, r) =>
    r.monthlySavings > best.monthlySavings ? r : best, recommendations[0]);

  if (audit.isAlreadyOptimal) {
    return `Your ${formData.teamSize}-person team is spending $${totalMonthlySpend}/month across ${formData.tools.length} AI tool${formData.tools.length !== 1 ? 's' : ''} — and spending it well. Your plan selections align with your ${formData.useCase} use case and seat counts match your team size. The one area worth monitoring: as your team grows, revisit whether individual plans should consolidate to team pricing. For now, your AI spend is well-optimised.`;
  }

  const topAction = highestSavingsTool
    ? `The single biggest opportunity is your ${highestSavingsTool.toolName} subscription — switching to ${highestSavingsTool.recommendedPlanName ?? 'the recommended plan'} would save $${highestSavingsTool.monthlySavings}/month with no capability loss.`
    : '';

  return `Your ${formData.teamSize}-person team is paying $${totalMonthlySpend}/month for AI tools and leaving $${totalMonthlySavings}/month ($${totalAnnualSavings}/year) in recoverable spend on the table. ${topAction} Across your ${formData.tools.length} tool${formData.tools.length !== 1 ? 's' : ''}, the pattern is typical of teams that adopted AI tools individually rather than auditing the stack as a whole — each purchase was reasonable in isolation, but the combination has redundancies. Implementing these recommendations would reduce your monthly AI bill by ${Math.round(audit.savingsPercentage)}% while maintaining or improving capability.`;
}

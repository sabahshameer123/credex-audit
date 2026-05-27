import type { LeadData } from '@/types';

export async function sendAuditEmail(lead: LeadData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 'placeholder') {
    console.log('Email skipped (RESEND_API_KEY not configured)');
    return;
  }

  const { Resend } = await import('resend');
  const resend = new Resend(apiKey);

  const isHighSavings = lead.isHighSavings;
  const savingsText = lead.totalMonthlySavings > 0
    ? `$${lead.totalMonthlySavings.toLocaleString()}/month ($${(lead.totalMonthlySavings * 12).toLocaleString()}/year)`
    : null;

  const subject = savingsText
    ? `Your SpendWise Audit: ${savingsText} in identified savings`
    : `Your SpendWise AI Audit is ready`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${subject}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; }
    .header { background: #0a0f0d; padding: 32px; text-align: center; }
    .header h1 { color: #00ff87; font-size: 24px; margin: 0; }
    .header p { color: #8aab97; margin: 8px 0 0; font-size: 14px; }
    .body { padding: 32px; }
    .savings-box { background: #f0fdf4; border: 2px solid #22c55e; border-radius: 12px; padding: 24px; text-align: center; margin: 24px 0; }
    .savings-amount { font-size: 36px; font-weight: 800; color: #16a34a; }
    .savings-label { color: #6b7280; font-size: 14px; margin-top: 4px; }
    .cta-button { display: inline-block; background: #00ff87; color: #0a0f0d; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-weight: 700; font-size: 16px; margin: 24px 0; }
    .footer { background: #f9fafb; padding: 24px; text-align: center; font-size: 12px; color: #9ca3af; }
    p { color: #374151; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>⚡ SpendWise AI</h1>
      <p>Your AI spend audit is ready</p>
    </div>
    <div class="body">
      <p>Hi${lead.companyName ? ` from ${lead.companyName}` : ''},</p>
      <p>Your AI spend audit is complete. Here's the summary:</p>

      ${savingsText ? `
      <div class="savings-box">
        <div class="savings-amount">${savingsText}</div>
        <div class="savings-label">in identified savings</div>
      </div>
      ` : `
      <div class="savings-box">
        <div class="savings-amount" style="font-size: 24px;">✓ Already Optimized</div>
        <div class="savings-label">Your AI spend is well-managed</div>
      </div>
      `}

      <p>View your full audit report with detailed per-tool breakdowns, reasoning, and next steps:</p>

      <div style="text-align: center;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/results/${lead.auditId}" class="cta-button">
          View My Full Report →
        </a>
      </div>

      ${isHighSavings ? `
      <p style="background: #fef3c7; border-radius: 8px; padding: 16px; font-size: 14px;">
        <strong>🔥 High savings identified:</strong> Because your audit shows significant savings opportunities,
        a Credex advisor will reach out to discuss how discounted AI credits can capture even more of those savings.
        Credex sources AI infrastructure credits from companies that overforecast — at discounts of 20-40%.
      </p>
      ` : ''}

      <p style="font-size: 14px; color: #6b7280;">Questions? Reply to this email — we actually read them.</p>
    </div>
    <div class="footer">
      <p>SpendWise AI is a free tool by <a href="https://credex.rocks">Credex</a>.</p>
      <p>Credex sells discounted AI infrastructure credits to startups and engineering teams.</p>
    </div>
  </div>
</body>
</html>`;

  const { error } = await resend.emails.send({
    from: 'SpendWise AI <audit@spendwise.ai>',
    to: lead.email,
    subject,
    html,
  });

  if (error) {
    throw new Error(`Resend error: ${JSON.stringify(error)}`);
  }
}

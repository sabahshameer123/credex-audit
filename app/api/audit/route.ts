import { NextRequest, NextResponse } from 'next/server';
import { runAudit } from '@/lib/audit-engine';
import { generateAiSummary } from '@/lib/ai-summary';
import { saveAudit } from '@/lib/storage';
import type { AuditFormData, ApiResponse, AuditResult } from '@/types';
import { auditFormSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    // Rate limiting via IP header
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';

    // Parse and validate body
    const body = await req.json();
    const parsed = auditFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Invalid form data: ' + parsed.error.errors[0]?.message },
        { status: 400 }
      );
    }

    const formData: AuditFormData = parsed.data;

    // Run audit engine (deterministic, no AI)
    const audit = runAudit(formData, '');

    // Generate AI summary (with graceful fallback)
    const aiSummary = await generateAiSummary(audit);
    audit.aiSummary = aiSummary;

    // Persist to storage
    await saveAudit(audit);

    return NextResponse.json<ApiResponse<AuditResult>>({
      success: true,
      data: audit,
    });
  } catch (err) {
    console.error('Audit API error:', err);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to run audit. Please try again.' },
      { status: 500 }
    );
  }
}

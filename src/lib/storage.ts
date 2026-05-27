import type { AuditResult, LeadData } from '@/types';

// In-memory fallback store (for development and when Supabase isn't configured)
const memoryStore = new Map<string, AuditResult>();

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url === 'placeholder' || key === 'placeholder') return null;

  // Lazy import
  return import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(url, key)
  );
}

export async function saveAudit(audit: AuditResult): Promise<void> {
  // Always save to memory (for quick retrieval in same process)
  memoryStore.set(audit.id, audit);

  try {
    const supabasePromise = getSupabaseClient();
    if (!supabasePromise) return;
    const supabase = await supabasePromise;

    // Store full audit as JSONB
    const { error } = await supabase.from('audits').upsert({
      id: audit.id,
      created_at: audit.createdAt,
      form_data: audit.formData,
      recommendations: audit.recommendations,
      total_monthly_spend: audit.totalMonthlySpend,
      total_optimized_spend: audit.totalOptimizedSpend,
      total_monthly_savings: audit.totalMonthlySavings,
      total_annual_savings: audit.totalAnnualSavings,
      savings_percentage: audit.savingsPercentage,
      ai_summary: audit.aiSummary,
      is_high_savings: audit.isHighSavings,
      is_already_optimal: audit.isAlreadyOptimal,
    });

    if (error) console.error('Supabase saveAudit error:', error);
  } catch (err) {
    console.error('Storage error (non-fatal):', err);
  }
}

export async function getAudit(id: string): Promise<AuditResult | null> {
  // Try memory first
  if (memoryStore.has(id)) {
    return memoryStore.get(id)!;
  }

  // Try Supabase
  try {
    const supabasePromise = getSupabaseClient();
    if (!supabasePromise) return null;
    const supabase = await supabasePromise;

    const { data, error } = await supabase
      .from('audits')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) return null;

    const audit: AuditResult = {
      id: data.id,
      createdAt: data.created_at,
      formData: data.form_data,
      recommendations: data.recommendations,
      totalMonthlySpend: data.total_monthly_spend,
      totalOptimizedSpend: data.total_optimized_spend,
      totalMonthlySavings: data.total_monthly_savings,
      totalAnnualSavings: data.total_annual_savings,
      savingsPercentage: data.savings_percentage,
      aiSummary: data.ai_summary,
      isHighSavings: data.is_high_savings,
      isAlreadyOptimal: data.is_already_optimal,
    };

    // Cache in memory
    memoryStore.set(id, audit);
    return audit;
  } catch (err) {
    console.error('getAudit error:', err);
    return null;
  }
}

export async function saveLead(lead: LeadData): Promise<void> {
  try {
    const supabasePromise = getSupabaseClient();
    if (!supabasePromise) {
      console.log('Lead (memory only):', lead.email, lead.totalMonthlySavings);
      return;
    }
    const supabase = await supabasePromise;

    const { error } = await supabase.from('leads').insert({
      audit_id: lead.auditId,
      email: lead.email,
      company_name: lead.companyName,
      role: lead.role,
      captured_team_size: lead.capturedTeamSize,
      total_monthly_savings: lead.totalMonthlySavings,
      is_high_savings: lead.isHighSavings,
      created_at: lead.createdAt,
    });

    if (error) console.error('Supabase saveLead error:', error);
  } catch (err) {
    console.error('saveLead error (non-fatal):', err);
  }
}

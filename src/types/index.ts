// ─── Tool Definitions ───────────────────────────────────────────────────────

export type UseCase = 'coding' | 'writing' | 'data' | 'research' | 'mixed';

export type ToolId =
  | 'cursor'
  | 'github_copilot'
  | 'claude'
  | 'chatgpt'
  | 'anthropic_api'
  | 'openai_api'
  | 'gemini'
  | 'windsurf';

export interface ToolPlan {
  id: string;
  name: string;
  pricePerSeat: number; // USD/month/seat
  minSeats?: number;
  maxSeats?: number;
  features: string[];
  bestFor: UseCase[];
}

export interface Tool {
  id: ToolId;
  name: string;
  vendor: string;
  plans: ToolPlan[];
  category: 'coding_assistant' | 'chat_ai' | 'api_direct';
}

// ─── Form / Input ────────────────────────────────────────────────────────────

export interface ToolEntry {
  toolId: ToolId;
  planId: string;
  seats: number;
  monthlySpend: number; // what they're actually paying (may differ from plan * seats if negotiated)
}

export interface AuditFormData {
  teamSize: number;
  useCase: UseCase;
  tools: ToolEntry[];
}

// ─── Audit Engine Output ─────────────────────────────────────────────────────

export type RecommendationType =
  | 'downgrade_plan'    // switch to a cheaper plan from the same vendor
  | 'upgrade_plan'      // paying per-seat on a plan cheaper than higher tier would be
  | 'switch_tool'       // move to a different tool with similar capability
  | 'reduce_seats'      // team size smaller than seats purchased
  | 'use_credits'       // Credex credits available for this tool
  | 'already_optimal';  // no change recommended

export interface ToolRecommendation {
  toolId: ToolId;
  toolName: string;
  currentPlanName: string;
  currentMonthlySpend: number;
  recommendationType: RecommendationType;
  recommendedPlanId?: string;
  recommendedPlanName?: string;
  recommendedToolId?: ToolId;
  recommendedToolName?: string;
  monthlySavings: number;
  annualSavings: number;
  reasoning: string; // one defensible sentence a finance person would agree with
  credexApplicable: boolean;
}

export interface AuditResult {
  id: string;
  createdAt: string;
  formData: AuditFormData;
  recommendations: ToolRecommendation[];
  totalMonthlySpend: number;
  totalOptimizedSpend: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  savingsPercentage: number;
  aiSummary: string;
  isHighSavings: boolean; // > $500/mo
  isAlreadyOptimal: boolean; // < $100/mo savings
}

// ─── Lead / Storage ──────────────────────────────────────────────────────────

export interface LeadData {
  auditId: string;
  email: string;
  companyName?: string;
  role?: string;
  capturedTeamSize?: number;
  totalMonthlySavings: number;
  isHighSavings: boolean;
  createdAt: string;
}

// ─── API Response Types ──────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

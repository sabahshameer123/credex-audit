'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, X, ChevronDown, Loader2, AlertCircle } from 'lucide-react';
import { TOOLS } from '@/lib/pricing-data';
import type { AuditFormData, ToolEntry, UseCase, ToolId } from '@/types';

const STORAGE_KEY = 'spendwise_audit_form';

const DEFAULT_ENTRY = (): ToolEntry => ({
  toolId: 'cursor' as ToolId,
  planId: 'pro',
  seats: 1,
  monthlySpend: 20,
});

const USE_CASES: { value: UseCase; label: string; desc: string }[] = [
  { value: 'coding', label: '💻 Coding', desc: 'Writing, reviewing, debugging code' },
  { value: 'writing', label: '✍️ Writing', desc: 'Content, docs, communications' },
  { value: 'data', label: '📊 Data & Analysis', desc: 'Spreadsheets, research, reports' },
  { value: 'research', label: '🔍 Research', desc: 'Deep research, synthesis, summaries' },
  { value: 'mixed', label: '🔀 Mixed', desc: 'A combination of the above' },
];

function getDefaultPlanForTool(toolId: ToolId): string {
  const tool = TOOLS.find((t) => t.id === toolId);
  return tool?.plans[0]?.id ?? 'pro';
}

function getDefaultSpend(toolId: ToolId, planId: string, seats: number): number {
  const tool = TOOLS.find((t) => t.id === toolId);
  const plan = tool?.plans.find((p) => p.id === planId);
  if (!plan) return 0;
  if (plan.pricePerSeat === 0) return 0;
  return plan.pricePerSeat * seats;
}

export default function AuditForm() {
  const router = useRouter();
  const [teamSize, setTeamSize] = useState(5);
  const [useCase, setUseCase] = useState<UseCase>('mixed');
  const [tools, setTools] = useState<ToolEntry[]>([DEFAULT_ENTRY()]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Persist form state
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as AuditFormData;
        setTeamSize(parsed.teamSize);
        setUseCase(parsed.useCase);
        setTools(parsed.tools);
      } catch {}
    }
  }, []);

  useEffect(() => {
    const data: AuditFormData = { teamSize, useCase, tools };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [teamSize, useCase, tools]);

  const addTool = () => {
    const usedToolIds = tools.map((t) => t.toolId);
    const nextTool = TOOLS.find((t) => !usedToolIds.includes(t.id));
    if (!nextTool) return;
    const planId = getDefaultPlanForTool(nextTool.id);
    setTools([...tools, { toolId: nextTool.id, planId, seats: 1, monthlySpend: getDefaultSpend(nextTool.id, planId, 1) }]);
  };

  const removeTool = (index: number) => {
    setTools(tools.filter((_, i) => i !== index));
  };

  const updateTool = (index: number, field: keyof ToolEntry, value: string | number) => {
    setTools((prev) =>
      prev.map((entry, i) => {
        if (i !== index) return entry;
        const updated = { ...entry, [field]: value };

        // Auto-update planId when toolId changes
        if (field === 'toolId') {
          updated.planId = getDefaultPlanForTool(value as ToolId);
          updated.monthlySpend = getDefaultSpend(value as ToolId, updated.planId, updated.seats);
        }

        // Auto-update monthlySpend when plan or seats change (if price is known)
        if (field === 'planId' || field === 'seats') {
          const tool = TOOLS.find((t) => t.id === updated.toolId);
          const plan = tool?.plans.find((p) => p.id === updated.planId);
          if (plan && plan.pricePerSeat > 0) {
            updated.monthlySpend = plan.pricePerSeat * updated.seats;
          }
        }

        return updated;
      })
    );
  };

  const totalMonthlySpend = tools.reduce((sum, t) => sum + (t.monthlySpend || 0), 0);

  const handleSubmit = async () => {
    if (tools.length === 0) {
      setError('Add at least one tool to audit.');
      return;
    }
    if (tools.some((t) => !t.monthlySpend && t.monthlySpend !== 0)) {
      setError('Please fill in monthly spend for all tools.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const formData: AuditFormData = { teamSize, useCase, tools };
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Audit failed');
      }

      const { data } = await res.json();
      router.push(`/results/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Step 1: Context */}
      <div className="rounded-2xl border border-surface-border bg-surface-card p-6 glow-card">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-7 h-7 rounded-full bg-accent-green text-surface text-xs font-700 flex items-center justify-center"
            style={{ fontWeight: 700, color: 'var(--bg)' }}>1</span>
          <h2 className="font-display font-700 text-text-primary"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Your team context
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-text-muted mb-2 uppercase tracking-wider">Team size (total headcount)</label>
            <input
              type="number"
              min={1}
              max={10000}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="input-dark w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-text-muted mb-2 uppercase tracking-wider">Primary use case</label>
            <select
              value={useCase}
              onChange={(e) => setUseCase(e.target.value as UseCase)}
              className="input-dark w-full rounded-xl px-4 py-3 text-sm cursor-pointer"
            >
              {USE_CASES.map((uc) => (
                <option key={uc.value} value={uc.value}>{uc.label} — {uc.desc}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Step 2: Tool entries */}
      <div className="rounded-2xl border border-surface-border bg-surface-card p-6 glow-card">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-7 h-7 rounded-full bg-accent-green text-surface text-xs font-700 flex items-center justify-center"
            style={{ fontWeight: 700, color: 'var(--bg)' }}>2</span>
          <h2 className="font-display font-700 text-text-primary"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Your AI tools
          </h2>
          <span className="ml-auto text-xs text-text-muted">{tools.length} tool{tools.length !== 1 ? 's' : ''} added</span>
        </div>

        <div className="space-y-4">
          {tools.map((entry, index) => (
            <ToolRow
              key={index}
              index={index}
              entry={entry}
              usedToolIds={tools.map((t) => t.toolId).filter((_, i) => i !== index)}
              onUpdate={updateTool}
              onRemove={removeTool}
              canRemove={tools.length > 1}
            />
          ))}
        </div>

        {tools.length < TOOLS.length && (
          <button
            onClick={addTool}
            className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-surface-border hover:border-accent-green hover:text-accent-green text-text-muted text-sm transition-colors"
          >
            <Plus size={16} />
            Add another tool
          </button>
        )}
      </div>

      {/* Summary */}
      {tools.length > 0 && (
        <div className="rounded-xl border border-surface-border bg-surface px-5 py-4 flex items-center justify-between">
          <div className="text-sm text-text-secondary">
            Total current spend
          </div>
          <div className="font-display font-700 text-xl text-text-primary"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            ${totalMonthlySpend.toLocaleString()}
            <span className="text-text-muted font-400 text-sm ml-1">/mo</span>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-red-900/50 bg-red-950/20 text-red-400 text-sm">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitting || tools.length === 0}
        className="btn-primary w-full py-5 rounded-xl text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
      >
        {isSubmitting ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Analyzing your stack…
          </>
        ) : (
          <>
            Run my audit
            <span className="text-surface/70">→</span>
          </>
        )}
      </button>

      <p className="text-center text-xs text-text-muted">
        Form state saved locally. We don't store your data until you choose to share a report.
      </p>
    </div>
  );
}

// ─── Tool Row ─────────────────────────────────────────────────────────────────

interface ToolRowProps {
  index: number;
  entry: ToolEntry;
  usedToolIds: ToolId[];
  onUpdate: (index: number, field: keyof ToolEntry, value: string | number) => void;
  onRemove: (index: number) => void;
  canRemove: boolean;
}

function ToolRow({ index, entry, usedToolIds, onUpdate, onRemove, canRemove }: ToolRowProps) {
  const availableTools = TOOLS.filter((t) => !usedToolIds.includes(t.id) || t.id === entry.toolId);
  const selectedTool = TOOLS.find((t) => t.id === entry.toolId);
  const selectedPlan = selectedTool?.plans.find((p) => p.id === entry.planId);
  const isApiTool = selectedTool?.category === 'api_direct';

  return (
    <div className="rounded-xl border border-surface-border bg-surface p-4">
      <div className="grid grid-cols-12 gap-3 items-start">
        {/* Tool select */}
        <div className="col-span-12 sm:col-span-4">
          <label className="block text-xs text-text-muted mb-1.5">Tool</label>
          <select
            value={entry.toolId}
            onChange={(e) => onUpdate(index, 'toolId', e.target.value)}
            className="input-dark w-full rounded-lg px-3 py-2.5 text-sm cursor-pointer"
          >
            {availableTools.map((tool) => (
              <option key={tool.id} value={tool.id}>{tool.name}</option>
            ))}
          </select>
        </div>

        {/* Plan select */}
        <div className="col-span-12 sm:col-span-3">
          <label className="block text-xs text-text-muted mb-1.5">Plan</label>
          <select
            value={entry.planId}
            onChange={(e) => onUpdate(index, 'planId', e.target.value)}
            className="input-dark w-full rounded-lg px-3 py-2.5 text-sm cursor-pointer"
          >
            {selectedTool?.plans.map((plan) => (
              <option key={plan.id} value={plan.id}>{plan.name}</option>
            ))}
          </select>
        </div>

        {/* Seats */}
        <div className="col-span-4 sm:col-span-2">
          <label className="block text-xs text-text-muted mb-1.5">
            {isApiTool ? 'N/A' : 'Seats'}
          </label>
          <input
            type="number"
            min={1}
            max={10000}
            value={entry.seats}
            onChange={(e) => onUpdate(index, 'seats', Number(e.target.value))}
            disabled={isApiTool}
            className="input-dark w-full rounded-lg px-3 py-2.5 text-sm disabled:opacity-40"
          />
        </div>

        {/* Monthly spend */}
        <div className="col-span-6 sm:col-span-2">
          <label className="block text-xs text-text-muted mb-1.5">$/month</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm">$</span>
            <input
              type="number"
              min={0}
              value={entry.monthlySpend}
              onChange={(e) => onUpdate(index, 'monthlySpend', Number(e.target.value))}
              className="input-dark w-full rounded-lg pl-7 pr-3 py-2.5 text-sm"
            />
          </div>
        </div>

        {/* Remove button */}
        <div className="col-span-2 sm:col-span-1 flex items-end pb-0.5">
          <button
            onClick={() => onRemove(index)}
            disabled={!canRemove}
            className="p-2.5 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-950/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Remove tool"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Plan hint */}
      {selectedPlan && selectedPlan.pricePerSeat > 0 && !isApiTool && (
        <div className="mt-2 text-xs text-text-muted">
          List price: ${selectedPlan.pricePerSeat}/seat/month
          {entry.seats > 1 && ` × ${entry.seats} seats = $${selectedPlan.pricePerSeat * entry.seats}/month`}
          {entry.monthlySpend !== selectedPlan.pricePerSeat * entry.seats && entry.monthlySpend > 0 && (
            <span className="ml-2 text-accent-teal">· You entered ${entry.monthlySpend} (negotiated rate?)</span>
          )}
        </div>
      )}
      {isApiTool && (
        <div className="mt-2 text-xs text-text-muted">
          API usage-based pricing — enter your actual monthly bill above.
        </div>
      )}
    </div>
  );
}

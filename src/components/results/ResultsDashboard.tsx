'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Share2, TrendingDown, CheckCircle, AlertTriangle, ExternalLink, Zap, ArrowRight, Copy, Check } from 'lucide-react';
import type { AuditResult, ToolRecommendation } from '@/types';
import LeadCaptureForm from './LeadCaptureForm';

interface Props {
  audit: AuditResult;
}

export default function ResultsDashboard({ audit }: Props) {
  const [copied, setCopied] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [savingsVisible, setSavingsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setSavingsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const shareUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/results/${audit.id}`
    : `/results/${audit.id}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasRealSavings = audit.totalMonthlySavings > 0;
  const savingsColor = audit.isAlreadyOptimal ? 'text-blue-400' : 'text-accent-green';
  const twitterText = encodeURIComponent(
    `Just ran a free AI spend audit on SpendWise AI — ${hasRealSavings ? `found $${audit.totalMonthlySavings}/month I was wasting on AI tools 🤯` : 'already spending optimally ✅'}\n\nRun yours free:`
  );

  return (
    <main className="min-h-screen grid-bg">
      {/* Nav */}
      <nav className="border-b border-surface-border/50 px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="w-7 h-7 rounded-lg bg-accent-green flex items-center justify-center">
            <Zap size={14} className="text-surface" fill="currentColor" />
          </div>
          <span className="font-display font-700 text-text-primary"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            SpendWise<span className="text-accent-green">AI</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={copyLink}
            className="btn-ghost flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Share'}
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${twitterText}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex items-center gap-2 px-4 py-2 rounded-lg text-sm no-underline"
          >
            <Share2 size={14} />
            Tweet
          </a>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">

        {/* HERO: Savings Amount */}
        <div ref={heroRef} className={`rounded-3xl border bg-surface-card overflow-hidden transition-all duration-700 ${savingsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{
            borderColor: hasRealSavings ? 'rgba(0,255,135,0.3)' : 'var(--border)',
            boxShadow: hasRealSavings ? '0 0 80px rgba(0,255,135,0.08)' : 'none',
          }}>

          {/* Gradient header strip */}
          <div className="h-1" style={{
            background: hasRealSavings
              ? 'linear-gradient(90deg, var(--accent-green), var(--accent-lime))'
              : 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
          }} />

          <div className="p-8 sm:p-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div>
                <p className="text-sm text-text-muted uppercase tracking-widest mb-3">
                  {hasRealSavings ? '💡 Identified savings' : '✅ Audit result'}
                </p>
                <div className={`font-display font-800 leading-none mb-2 ${savingsColor}`}
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(3rem, 8vw, 5rem)' }}>
                  {hasRealSavings ? `$${audit.totalMonthlySavings.toLocaleString()}` : 'Optimal'}
                  {hasRealSavings && <span className="text-2xl text-text-muted font-400 ml-2">/mo</span>}
                </div>
                {hasRealSavings && (
                  <p className="text-text-secondary">
                    <strong className="text-text-primary">${audit.totalAnnualSavings.toLocaleString()}/year</strong>
                    {' '}· {Math.round(audit.savingsPercentage)}% of your current spend
                  </p>
                )}
                {audit.isAlreadyOptimal && (
                  <p className="text-text-secondary">Your AI spend is well-optimised for your team&apos;s use case.</p>
                )}
              </div>

              {/* Spend breakdown */}
              <div className="shrink-0 text-right">
                <div className="text-xs text-text-muted mb-2">Spend breakdown</div>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-4 justify-end">
                    <span className="text-text-muted">Current</span>
                    <span className="font-700 text-text-primary tabular-nums" style={{ fontWeight: 700 }}>
                      ${audit.totalMonthlySpend.toLocaleString()}/mo
                    </span>
                  </div>
                  {hasRealSavings && (
                    <>
                      <div className="flex items-center gap-4 justify-end">
                        <span className="text-text-muted">After optimisation</span>
                        <span className="font-700 text-accent-green tabular-nums" style={{ fontWeight: 700 }}>
                          ${audit.totalOptimizedSpend.toLocaleString()}/mo
                        </span>
                      </div>
                      <div className="border-t border-surface-border pt-1 mt-1">
                        <div className="flex items-center gap-4 justify-end">
                          <span className="text-text-muted">Savings</span>
                          <span className="font-700 text-accent-lime tabular-nums" style={{ fontWeight: 700 }}>
                            -{Math.round(audit.savingsPercentage)}%
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Savings bar */}
            {hasRealSavings && (
              <div className="mt-8">
                <div className="h-2 rounded-full bg-surface overflow-hidden">
                  <div
                    className="h-full savings-bar rounded-full transition-all duration-1500"
                    style={{
                      width: savingsVisible ? `${Math.min(audit.savingsPercentage, 100)}%` : '0%',
                      background: 'linear-gradient(90deg, var(--accent-green), var(--accent-lime))',
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-text-muted mt-1.5">
                  <span>$0</span>
                  <span>${audit.totalMonthlySpend}/mo current</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Summary */}
        {audit.aiSummary && (
          <div className="rounded-2xl border border-surface-border bg-surface-card p-6 glow-card">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center shrink-0">
                <span className="text-sm">🤖</span>
              </div>
              <div>
                <h3 className="font-display font-700 text-text-primary mb-3 text-sm uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  AI Analysis
                </h3>
                <p className="text-text-secondary leading-relaxed text-sm">{audit.aiSummary}</p>
              </div>
            </div>
          </div>
        )}

        {/* Credex CTA for high savings */}
        {audit.isHighSavings && (
          <div className="rounded-2xl overflow-hidden" style={{
            background: 'linear-gradient(135deg, rgba(0,255,135,0.08), rgba(0,229,204,0.05))',
            border: '1px solid rgba(0,255,135,0.25)',
          }}>
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-accent-green flex items-center justify-center">
                      <Zap size={12} className="text-surface" fill="currentColor" />
                    </div>
                    <span className="text-xs font-700 text-accent-green uppercase tracking-wider"
                      style={{ fontWeight: 700 }}>Credex can save you even more</span>
                  </div>
                  <h3 className="font-display font-700 text-text-primary text-xl mb-2"
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                    Capture an extra 20–40% with discounted AI credits
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Credex sources AI infrastructure credits — Cursor, Claude, ChatGPT Enterprise — from
                    companies that overforecast. You get the same product at a real, substantial discount.
                    On top of the ${audit.totalMonthlySavings}/month already identified above.
                  </p>
                </div>
                <div className="shrink-0">
                  <a
                    href="https://credex.rocks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm no-underline"
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                    Book a free consultation
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tool Recommendations */}
        <div>
          <h2 className="font-display font-700 text-text-primary text-2xl mb-6"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Per-tool breakdown
          </h2>
          <div className="space-y-4">
            {audit.recommendations.map((rec, i) => (
              <RecommendationCard key={i} rec={rec} index={i} />
            ))}
          </div>
        </div>

        {/* Lead capture */}
        {!leadSubmitted ? (
          <div className="rounded-2xl border border-surface-border bg-surface-card p-6 glow-card">
            {!showLead ? (
              <div className="text-center py-4">
                <h3 className="font-display font-700 text-text-primary text-xl mb-2"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {hasRealSavings ? 'Get this report by email' : 'Save this audit + get notified of new optimizations'}
                </h3>
                <p className="text-text-muted text-sm mb-6">
                  {hasRealSavings
                    ? 'We\'ll send your full audit with action steps. No spam. Unsubscribe any time.'
                    : 'Your stack is in good shape. We\'ll notify you when new savings opportunities appear for your tools.'}
                </p>
                <button
                  onClick={() => setShowLead(true)}
                  className="btn-primary px-8 py-3 rounded-xl text-sm"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {hasRealSavings ? 'Send me the report' : 'Notify me of new optimizations'}
                </button>
              </div>
            ) : (
              <LeadCaptureForm
                auditId={audit.id}
                totalMonthlySavings={audit.totalMonthlySavings}
                isHighSavings={audit.isHighSavings}
                onSuccess={() => setLeadSubmitted(true)}
              />
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-surface-border bg-surface-card p-6 text-center">
            <CheckCircle size={32} className="text-accent-green mx-auto mb-3" />
            <p className="font-display font-700 text-text-primary"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              Report sent! Check your inbox.
            </p>
          </div>
        )}

        {/* Start again */}
        <div className="text-center pb-12">
          <Link href="/audit"
            className="text-sm text-text-muted hover:text-accent-green transition-colors no-underline">
            ← Run another audit
          </Link>
        </div>
      </div>
    </main>
  );
}

// ─── Recommendation Card ──────────────────────────────────────────────────────

function RecommendationCard({ rec, index }: { rec: ToolRecommendation; index: number }) {
  const isOptimal = rec.recommendationType === 'already_optimal';
  const hasSavings = rec.monthlySavings > 0;

  const typeLabel: Record<string, string> = {
    downgrade_plan: 'Downgrade plan',
    upgrade_plan: 'Upgrade plan',
    switch_tool: 'Switch tool',
    reduce_seats: 'Reduce seats',
    use_credits: 'Use Credex credits',
    already_optimal: 'Optimal',
  };

  const typeColor: Record<string, string> = {
    downgrade_plan: 'tag-savings',
    upgrade_plan: 'tag-warning',
    switch_tool: 'tag-savings',
    reduce_seats: 'tag-savings',
    use_credits: 'tag-savings',
    already_optimal: 'tag-optimal',
  };

  return (
    <div
      className="rounded-2xl border bg-surface-card p-5 glow-card transition-all duration-300"
      style={{
        borderColor: hasSavings ? 'rgba(0,255,135,0.15)' : 'var(--border)',
        animationDelay: `${index * 100}ms`,
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="font-display font-700 text-text-primary"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              {rec.toolName}
            </span>
            <span className="text-xs text-text-muted">{rec.currentPlanName}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${typeColor[rec.recommendationType] ?? 'tag-optimal'}`}>
              {typeLabel[rec.recommendationType] ?? rec.recommendationType}
            </span>
            {rec.credexApplicable && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface border border-surface-border text-text-muted flex items-center gap-1">
                <Zap size={10} className="text-accent-green" />
                Credits available
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 mb-3 text-sm">
            <span className="text-text-muted">${rec.currentMonthlySpend}/mo</span>
            {hasSavings && (
              <>
                <ArrowRight size={14} className="text-text-muted" />
                <span className="text-accent-green font-700" style={{ fontWeight: 700 }}>
                  ${(rec.currentMonthlySpend - rec.monthlySavings).toLocaleString()}/mo
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">{rec.reasoning}</p>
        </div>

        {hasSavings && (
          <div className="shrink-0 text-right">
            <div className="text-2xl font-display font-800 text-accent-green"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
              −${rec.monthlySavings.toLocaleString()}
            </div>
            <div className="text-xs text-text-muted">/month</div>
            <div className="text-xs text-text-muted mt-0.5">
              ${rec.annualSavings.toLocaleString()}/year
            </div>
          </div>
        )}

        {isOptimal && (
          <div className="shrink-0">
            <div className="w-8 h-8 rounded-full bg-blue-950/40 border border-blue-900/40 flex items-center justify-center">
              <CheckCircle size={16} className="text-blue-400" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

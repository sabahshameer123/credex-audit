'use client';

import { useState } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface Props {
  auditId: string;
  totalMonthlySavings: number;
  isHighSavings: boolean;
  onSuccess: () => void;
}

export default function LeadCaptureForm({ auditId, totalMonthlySavings, isHighSavings, onSuccess }: Props) {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auditId,
          email,
          companyName: companyName || undefined,
          role: role || undefined,
          totalMonthlySavings,
          isHighSavings,
          website, // honeypot
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Submission failed');
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-display font-700 text-text-primary text-xl mb-1"
        style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        Get your full report
      </h3>
      <p className="text-sm text-text-muted mb-4">
        We&apos;ll email your complete audit.
        {isHighSavings && ' Because your savings are significant, a Credex advisor may also reach out.'}
      </p>

      {/* Honeypot — hidden from real users */}
      <div className="hp-field" aria-hidden="true">
        <label>Website (leave blank)</label>
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label className="block text-xs text-text-muted mb-1.5 uppercase tracking-wider">
          Email <span className="text-red-400">*</span>
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="input-dark w-full rounded-xl px-4 py-3 text-sm"
          autoComplete="email"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-text-muted mb-1.5 uppercase tracking-wider">
            Company <span className="text-text-muted">(optional)</span>
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Acme Inc."
            className="input-dark w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-text-muted mb-1.5 uppercase tracking-wider">
            Role <span className="text-text-muted">(optional)</span>
          </label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="CTO / Engineering Lead"
            className="input-dark w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg border border-red-900/50 bg-red-950/20 text-red-400 text-sm">
          <AlertCircle size={14} />
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting || !email}
        className="btn-primary w-full py-4 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending…
          </>
        ) : (
          'Send my report →'
        )}
      </button>

      <p className="text-xs text-center text-text-muted">
        No spam. Unsubscribe from any email. We use email only to send your audit and, for high-savings cases, offer a free Credex consultation.
      </p>
    </form>
  );
}

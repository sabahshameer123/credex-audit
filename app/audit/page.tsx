import type { Metadata } from 'next';
import AuditForm from '@/components/form/AuditForm';
import { Zap, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Run Your AI Spend Audit — SpendWise AI',
  description: 'Enter your AI tools, plans, and spend. Get an instant audit showing exactly where you\'re overpaying.',
};

export default function AuditPage() {
  return (
    <main className="min-h-screen grid-bg">
      {/* Nav */}
      <nav className="border-b border-surface-border/50 px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <Link href="/" className="flex items-center gap-2 no-underline group">
          <ArrowLeft size={16} className="text-text-muted group-hover:text-accent-green transition-colors" />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-green flex items-center justify-center">
              <Zap size={14} className="text-surface" fill="currentColor" />
            </div>
            <span className="font-display font-700 text-text-primary tracking-tight"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              SpendWise<span className="text-accent-green">AI</span>
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          <span className="text-xs text-text-muted">Free audit · No login required</span>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-display font-800 text-text-primary mb-3"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
            What&apos;s in your AI stack?
          </h1>
          <p className="text-text-secondary">
            Add the tools you pay for. We&apos;ll tell you exactly where you&apos;re overspending.
          </p>
        </div>
        <AuditForm />
      </div>
    </main>
  );
}

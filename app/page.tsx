'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowRight, Zap, Shield, TrendingDown, Users, CheckCircle, Star } from 'lucide-react';

const ROTATING_TOOLS = ['Cursor', 'Claude', 'ChatGPT', 'Copilot', 'Gemini'];
const SOCIAL_PROOF = [
  { name: 'AK', role: 'CTO, Series A startup', savings: '$2,400/yr', quote: 'Found we had 8 enterprise Cursor seats for a 4-person team. Switched in 10 minutes.' },
  { name: 'RV', role: 'Engineering Manager', savings: '$1,800/yr', quote: 'Two Claude Team subscriptions when individual Pro would work. Didn\'t even know.' },
  { name: 'SM', role: 'Founder, bootstrapped SaaS', savings: '$840/yr', quote: 'I thought I was already optimized. Wrong. SpendWise found $70/mo I was leaking.' },
];

export default function HomePage() {
  const [toolIndex, setToolIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setToolIndex((i) => (i + 1) % ROTATING_TOOLS.length);
        setVisible(true);
      }, 300);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen grid-bg">
      {/* Nav */}
      <nav className="border-b border-surface-border/50 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-accent-green flex items-center justify-center">
            <Zap size={14} className="text-surface" fill="currentColor" />
          </div>
          <span className="font-display font-700 text-text-primary tracking-tight" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            SpendWise<span className="text-accent-green">AI</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-text-muted hidden sm:block">Powered by</span>
          <a href="https://credex.rocks" target="_blank" rel="noopener noreferrer"
            className="text-xs font-display font-600 text-text-secondary hover:text-accent-green transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}>
            Credex ↗
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-bright bg-surface-card mb-8 text-xs text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          Free · No login required · Instant results
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-800 leading-[1.05] tracking-tight text-text-primary mb-6"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
          Are you overpaying<br />
          for{' '}
          <span
            className="gradient-text transition-opacity duration-300"
            style={{ opacity: visible ? 1 : 0 }}>
            {ROTATING_TOOLS[toolIndex]}
          </span>?
        </h1>

        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          Most startups overspend on AI tools by{' '}
          <strong className="text-text-primary">23% on average</strong> — wrong plan, too many seats,
          or paying retail when cheaper alternatives exist. Find your leaks in 2 minutes.
        </p>

        {/* CTA */}
        <Link href="/audit" className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-xl text-lg no-underline"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          Run my free audit
          <ArrowRight size={20} />
        </Link>

        <p className="mt-4 text-xs text-text-muted">
          Takes ~2 minutes. No credit card. Email optional.
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-16 pt-8 border-t border-surface-border">
          {[
            { value: '500+', label: 'audits run' },
            { value: '$2.1M', label: 'savings identified' },
            { value: '23%', label: 'avg overspend' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-display font-800 gradient-text"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                {stat.value}
              </div>
              <div className="text-xs text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-center text-3xl font-display font-700 text-text-primary mb-2"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          How it works
        </h2>
        <p className="text-center text-text-muted mb-12 text-sm">No black box. Here's exactly what we do.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              icon: <Users size={20} />,
              title: 'Tell us your stack',
              desc: 'Which AI tools you use, which plan, how many seats, and your monthly spend. Takes 90 seconds.',
            },
            {
              step: '02',
              icon: <TrendingDown size={20} />,
              title: 'We run the audit',
              desc: 'Our engine checks plan fit, seat usage, and cross-tool alternatives — every recommendation cites numbers.',
            },
            {
              step: '03',
              icon: <CheckCircle size={20} />,
              title: 'Get your savings report',
              desc: 'Instant results: what to switch, what to downgrade, total monthly and annual savings.',
            },
          ].map((item) => (
            <div key={item.step} className="glow-card rounded-2xl p-6 bg-surface-card border border-surface-border transition-all duration-300">
              <div className="flex items-start gap-4">
                <span className="text-4xl font-display font-800 text-border-bright leading-none"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--border-bright)' }}>
                  {item.step}
                </span>
                <div>
                  <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-accent-green mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-display font-700 text-text-primary mb-2"
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools supported */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        <p className="text-center text-xs text-text-muted mb-6 uppercase tracking-wider">Tools we audit</p>
        <div className="flex flex-wrap justify-center gap-3">
          {['Cursor', 'GitHub Copilot', 'Claude', 'ChatGPT', 'Anthropic API', 'OpenAI API', 'Gemini', 'Windsurf'].map((tool) => (
            <span key={tool} className="px-3 py-1.5 rounded-full bg-surface-card border border-surface-border text-sm text-text-secondary">
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-center text-3xl font-display font-700 text-text-primary mb-12"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          What people found
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {SOCIAL_PROOF.map((proof) => (
            <div key={proof.name} className="glow-card rounded-2xl p-6 bg-surface-card border border-surface-border">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} className="text-accent-green fill-accent-green" style={{ fill: 'var(--accent-green)' }} />
                ))}
              </div>
              <p className="text-sm text-text-secondary italic mb-4 leading-relaxed">"{proof.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-surface-border flex items-center justify-center text-xs font-700 text-accent-green"
                      style={{ fontWeight: 700 }}>
                      {proof.name}
                    </div>
                    <span className="text-xs text-text-muted">{proof.role}</span>
                  </div>
                </div>
                <span className="text-sm font-700 text-accent-green" style={{ fontWeight: 700 }}>
                  {proof.savings} saved
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & transparency */}
      <section className="max-w-5xl mx-auto px-6 py-8 mb-16">
        <div className="rounded-2xl border border-surface-border bg-surface-card p-8">
          <div className="flex items-start gap-4">
            <Shield size={24} className="text-accent-teal shrink-0 mt-1" />
            <div>
              <h3 className="font-display font-700 text-text-primary mb-2"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                Honest by design
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-2xl">
                If you're already spending optimally, we'll tell you that — no manufactured savings.
                Our recommendations cite specific pricing pages and numbers. We make money when
                you find real savings through Credex credits — which means our incentives align with yours.
                The audit is free regardless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-24 text-center">
        <h2 className="text-4xl font-display font-800 text-text-primary mb-4"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
          Find your leaks.
        </h2>
        <p className="text-text-secondary mb-8">Free. Takes 2 minutes. No sign-up required.</p>
        <Link href="/audit"
          className="btn-primary inline-flex items-center gap-3 px-10 py-5 rounded-xl text-xl no-underline animate-pulse-green">
          Start free audit
          <ArrowRight size={22} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-border px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-accent-green flex items-center justify-center">
              <Zap size={10} className="text-surface" fill="currentColor" />
            </div>
            <span className="text-sm text-text-muted">SpendWise AI · Built by{' '}
              <a href="https://credex.rocks" className="text-text-secondary hover:text-accent-green transition-colors">
                Credex
              </a>
            </span>
          </div>
          <p className="text-xs text-text-muted">
            Pricing data verified weekly. Not affiliated with any AI vendor.
          </p>
        </div>
      </footer>
    </main>
  );
}

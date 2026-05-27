import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SpendWise AI — Free AI Tool Spend Audit',
  description: 'Find out in 2 minutes if you\'re overpaying for AI tools. Free audit of Cursor, Claude, ChatGPT, GitHub Copilot, and more. Used by 500+ startups.',
  keywords: ['AI tool cost', 'AI spend audit', 'Cursor pricing', 'Claude pricing', 'ChatGPT cost', 'AI tools ROI', 'startup AI budget'],
  authors: [{ name: 'Credex' }],
  openGraph: {
    type: 'website',
    title: 'SpendWise AI — Free AI Tool Spend Audit',
    description: 'Are you overpaying for AI tools? Find out in 2 minutes. Free audit, instant results.',
    siteName: 'SpendWise AI by Credex',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'SpendWise AI Spend Audit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpendWise AI — Free AI Tool Spend Audit',
    description: 'Are you overpaying for AI tools? Find out in 2 minutes.',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0a0f0d" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAudit } from '@/lib/storage';
import ResultsDashboard from '@/components/results/ResultsDashboard';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const audit = await getAudit(params.id);
  if (!audit) return { title: 'Audit not found — SpendWise AI' };

  const savingsText = audit.totalMonthlySavings > 0
    ? `Found $${audit.totalMonthlySavings.toLocaleString()}/month in savings`
    : 'Already spending optimally';

  const title = `${savingsText} — SpendWise AI Audit`;
  const description = `AI spend audit for a ${audit.formData.teamSize}-person team using ${audit.formData.tools.length} tools. ${savingsText} ($${audit.totalAnnualSavings.toLocaleString()}/year potential savings).`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: [
        {
          url: `/api/og?id=${params.id}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/api/og?id=${params.id}`],
    },
  };
}

export default async function ResultsPage({ params }: Props) {
  const audit = await getAudit(params.id);
  if (!audit) notFound();

  return <ResultsDashboard audit={audit} />;
}

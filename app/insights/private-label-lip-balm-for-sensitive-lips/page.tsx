import type { Metadata } from 'next';
import { InsightArticle } from '@/components/insight-article';
import { insights } from '@/lib/insights';

const slug = 'private-label-lip-balm-for-sensitive-lips';
const article = insights.find((item) => item.slug === slug)!;

export const metadata: Metadata = {
  title: 'Private Label Lip Balm for Sensitive Lips',
  description: article.excerpt,
  alternates: { canonical: `/insights/${slug}` }
};

export default function Page() {
  return <InsightArticle slug={slug} />;
}

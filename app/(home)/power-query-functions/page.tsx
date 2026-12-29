import { getPowerQueryFunctions } from '@/lib/source';
import { PowerQueryExplorer } from '@/components/power-query/power-query-explorer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Power Query M Function Reference',
  description:
    'Search every documented Power Query M function by name — syntax, parameters, and worked examples for each one.',
  alternates: {
    canonical: '/power-query-functions',
  },
};

export default function PowerQueryFunctionsPage() {
  const functions = getPowerQueryFunctions();

  return <PowerQueryExplorer functions={functions} />;
}

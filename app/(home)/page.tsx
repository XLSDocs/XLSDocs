import { Hero } from '@/components/home/hero';
import { FormulaTicker } from '@/components/home/formula-ticker';
import { CodeWriterSection } from '@/components/home/code-writer';
import { Categories } from '@/components/home/categories';
import { AskClaudeShowcase } from '@/components/home/ask-claude-showcase';
import { QuickFixShowcase } from '@/components/home/quick-fix-showcase';
import { FreeSection } from '@/components/home/free-section';
import { ToolsShowcase } from '@/components/home/tools-showcase';
import { TryItShowcase } from '@/components/home/try-it-showcase';
import { FunctionDiagramShowcase } from '@/components/home/function-diagram-showcase';
import { LlmsShowcase } from '@/components/home/llms-showcase';
import { ClosingCta } from '@/components/home/closing-cta';
import { NewsletterSection } from '@/components/home/newsletter-section';
import { AskClaude } from '@/components/ask-claude';
import { getFunctionCatalog } from '@/lib/source';
import { getTemplates } from '@/lib/templates';
import { getChangelog } from '@/lib/changelog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'xlsdocs.com — The Excel Reference Built for the AI Era' },
  description:
    'Every Excel formula, VBA function, and custom LAMBDA documented, with an AI formula builder and a built-in AI assistant on every page.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const categories = getFunctionCatalog();
  const functionCount = categories.reduce((sum, cat) => sum + cat.functions.length, 0);
  const templateCount = getTemplates().length;

  const changelog = getChangelog();
  const latestDate = changelog[0]?.date;
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentChangeCount = changelog.filter((entry) => new Date(entry.date) >= sevenDaysAgo).length;
  const updatedDate = latestDate
    ? new Date(latestDate).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : undefined;

  return (
    <div className="flex flex-1 flex-col">
      <Hero updatedDate={updatedDate} recentChangeCount={recentChangeCount} />
      <FormulaTicker functionCount={functionCount} categoryCount={categories.length} />
      <Categories categories={categories} />
      <CodeWriterSection />
      <TryItShowcase />
      <FunctionDiagramShowcase />
      <AskClaudeShowcase />
      <QuickFixShowcase />
      <FreeSection functionCount={functionCount} categoryCount={categories.length} templateCount={templateCount} />
      <ToolsShowcase />
      <LlmsShowcase />
      <ClosingCta />
      <NewsletterSection />
      {/* AskClaudeShowcase above is a static mockup, not the real chat —
          this hidden-trigger instance is what actually opens when the
          live TryIt widget's own "Ask AI about this" button is clicked. */}
      <AskClaude pageTitle="Excel functions" hideTrigger />
    </div>
  );
}

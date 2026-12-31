import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/logo';
import { GitHubIcon } from '@/components/github-icon';
import { gitConfig } from '@/lib/shared';
import { FooterGrid } from './footer-grid';

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { href: '/functions', label: 'Functions' },
      { href: '/tools/formula-builder', label: 'Formula Builder' },
      { href: '/tools/quick-fix', label: 'Quick Fix' },
      { href: '/tools/large-file-viewer', label: 'Large File Viewer' },
      { href: '/tools/vlookup-converter', label: 'VLOOKUP to XLOOKUP Converter' },
      { href: '/tools/number-format-builder', label: 'Number Format Builder' },
      { href: '/tools/conditional-format-builder', label: 'Conditional Format Builder' },
      { href: '/tools/data-validation-builder', label: 'Data Validation Builder' },
      { href: '/playground', label: 'Playground' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/blog', label: 'Blog' },
      { href: '/docs', label: 'Docs' },
      { href: '/templates', label: 'Templates' },
      { href: '/changelog', label: 'Changelog' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
    ],
  },
];

// Sister sites, linked from every footer. Kept separate from FOOTER_COLUMNS
// since it needs its own minmax() grid track width (see below) rather than
// a plain fr share, to keep these longer labels from wrapping.
const SIBLING_SITES = [
  { href: 'https://pbidocs.com', label: 'pbidocs.com: Power BI' },
  { href: 'https://fabdocs.dev', label: 'fabdocs.dev: Fabric' },
  { href: 'https://tsqldocs.com', label: 'tsqldocs.com: T-SQL' },
  { href: 'https://iedocs.dev', label: 'iedocs.dev: Manufacturing' },
];

export function Footer() {
  return (
    <footer className="border-t border-fd-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_minmax(230px,1.4fr)_0.7fr_0.7fr_minmax(230px,1.1fr)] lg:gap-x-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-3 max-w-2xs text-balance text-sm text-fd-muted-foreground">
            The Excel reference built for the AI era.
          </p>
          <a
            href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="xlsdocs on GitHub"
            className="mt-4 inline-flex text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            <GitHubIcon className="size-4" />
          </a>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-medium tracking-wider text-fd-muted-foreground uppercase">
              {column.title}
            </p>
            <nav className="mt-3 flex flex-col gap-2 text-sm text-fd-muted-foreground">
              {column.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex w-fit items-center gap-1 transition-colors hover:text-fd-foreground"
                >
                  {link.label}
                  <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              ))}
            </nav>
          </div>
        ))}

        <div>
          <p className="text-xs font-medium tracking-wider text-fd-muted-foreground uppercase">
            More docs
          </p>
          <nav className="mt-3 flex flex-col gap-2 text-sm text-fd-muted-foreground">
            {SIBLING_SITES.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex w-fit items-center gap-1 transition-colors hover:text-fd-foreground"
              >
                {link.label}
                <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="relative h-20 overflow-hidden border-t border-fd-border">
        <FooterGrid />
        <p className="relative z-10 flex h-full items-center justify-center text-xs text-fd-muted-foreground">
          © {new Date().getFullYear()} xlsdocs.com
        </p>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/logo';
import { GitHubIcon } from '@/components/github-icon';
import { gitConfig } from '@/lib/shared';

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

// Sister docs sites, linked from every footer.
const moreDocs = [
  { label: 'pbidocs.com', href: 'https://pbidocs.com', blurb: 'Power BI and DAX' },
  { label: 'fabdocs.dev', href: 'https://fabdocs.dev', blurb: 'Microsoft Fabric' },
  { label: 'tsqldocs.com', href: 'https://tsqldocs.com', blurb: 'SQL reference' },
];

// Decorative spreadsheet grid behind the copyright bar — column-letter header
// row + a couple of "result" cells lit in the brand accent, echoing
// FunctionDiagram's own grid rather than a generic chart motif.
function FooterGrid() {
  const cols = 14;
  const colWidth = 90;
  const rowHeight = 22;
  const headerH = 22;
  const rows = 3;
  const totalW = cols * colWidth;
  const totalH = headerH + rowHeight * rows;
  const letters = 'ABCDEFGHIJKLMN'.split('');
  // Top and bottom rows only — the middle row sits behind the copyright
  // text, so keeping it plain avoids a lit cell glowing right under it.
  const litCells = [
    { col: 3, row: 0, delay: '0s' },
    { col: 9, row: 2, delay: '-2.5s' },
  ];

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${totalW} ${totalH}`}
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] opacity-60"
    >
      <rect x={0} y={0} width={totalW} height={headerH} fill="var(--color-fd-muted)" />
      {letters.map((l, i) => (
        <text
          key={l}
          x={i * colWidth + colWidth / 2}
          y={headerH / 2 + 4}
          textAnchor="middle"
          fontSize={11}
          fill="var(--color-fd-muted-foreground)"
        >
          {l}
        </text>
      ))}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * colWidth}
          y1={0}
          x2={i * colWidth}
          y2={totalH}
          stroke="var(--color-fd-border)"
          strokeWidth={1}
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={headerH + i * rowHeight}
          x2={totalW}
          y2={headerH + i * rowHeight}
          stroke="var(--color-fd-border)"
          strokeWidth={1}
        />
      ))}
      {litCells.map(({ col, row, delay }) => (
        <rect
          key={`${col}-${row}`}
          className="xlsdocs-footer-grid-cell"
          style={{ animationDelay: delay }}
          x={col * colWidth + 2}
          y={headerH + row * rowHeight + 2}
          width={colWidth - 4}
          height={rowHeight - 4}
          rx={2}
          fill="var(--color-fd-primary)"
          stroke="var(--color-fd-primary)"
          strokeOpacity={0.45}
        />
      ))}
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-fd-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-2xs text-sm text-fd-muted-foreground">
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
      </div>
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-4 border-t border-fd-border px-6 py-8 text-sm sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <p className="sm:col-span-2 lg:col-span-1 text-xs font-medium tracking-wider text-fd-muted-foreground uppercase">More docs</p>
        <ul className="contents">
          {moreDocs.map((site) => (
            <li key={site.href}>
              <a href={site.href} className="text-fd-muted-foreground transition-colors hover:text-fd-foreground">
                {site.label}
              </a>
              <span className="block text-xs text-fd-muted-foreground">{site.blurb}</span>
            </li>
          ))}
        </ul>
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

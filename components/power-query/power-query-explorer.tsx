'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { PowerQueryFunction } from '@/lib/source';

export function PowerQueryExplorer({ functions }: { functions: PowerQueryFunction[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return functions;
    return functions.filter(
      (fn) => fn.title.toLowerCase().includes(q) || (fn.description?.toLowerCase().includes(q) ?? false),
    );
  }, [functions, query]);

  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl font-normal md:text-5xl">
          Power Query <span className="font-serif text-fd-primary italic">M</span> Reference
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-fd-muted-foreground">
          Every documented M function — syntax, parameters, and worked examples for
          shaping and loading data.
        </p>
        <div className="relative mx-auto mt-8 max-w-xl">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search M functions — try Table.SelectRows, Table.Group..."
            className="w-full rounded-full border border-fd-border bg-fd-card/80 px-5 py-3 text-sm outline-none focus:border-fd-primary sm:pr-32"
          />
          <span className="mt-2 block text-center font-mono text-xs text-fd-muted-foreground sm:absolute sm:top-1/2 sm:right-4 sm:mt-0 sm:-translate-y-1/2 sm:text-right">
            {filtered.length} function{filtered.length === 1 ? '' : 's'}
          </span>
        </div>
        <div className="mt-8 flex items-center justify-center gap-8">
          <div>
            <div className="font-mono text-2xl text-fd-primary">{functions.length}</div>
            <div className="text-xs text-fd-muted-foreground">M functions</div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-20">
        {filtered.length === 0 && (
          <p className="py-12 text-center text-fd-muted-foreground">
            No functions match &ldquo;{query}&rdquo;.
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((fn) => (
            <Link
              key={fn.slug}
              href={fn.url}
              className="rounded-xl border border-fd-border bg-fd-card p-4 transition-colors hover:border-fd-primary/50"
            >
              <div className="font-mono text-sm font-medium text-fd-primary">{fn.title}</div>
              {fn.description && (
                <p className="mt-1.5 line-clamp-2 text-xs text-fd-muted-foreground">
                  {fn.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';

interface ExactMatchDemoProps {
  /** Starting value in the editable field — usually the "broken" value,
   *  e.g. a lookup value with a trailing space already typed in. */
  defaultValue: string;
  /** The fixed value it's being compared against (the "table" side). */
  tableValue: string;
  /** What the formula returns when the two values match exactly. */
  foundResult: string;
  formula: string;
  fieldLabel?: string;
}

/** Renders a string with every space swapped for a visible middle dot,
 *  so a trailing/leading space (otherwise invisible in a rendered cell
 *  or input) is actually visible — the whole point of this demo. */
function withVisibleSpaces(value: string) {
  return value.split('').map((ch, i) =>
    ch === ' ' ? (
      <span key={i} className="text-fd-primary/50">
        ·
      </span>
    ) : (
      <span key={i}>{ch}</span>
    ),
  );
}

export function ExactMatchDemo({
  defaultValue,
  tableValue,
  foundResult,
  formula,
  fieldLabel = 'lookup_value',
}: ExactMatchDemoProps) {
  const [value, setValue] = useState(defaultValue);
  // Deliberately NOT normalized (no .trim(), no .toLowerCase()) — an
  // exact, un-normalized comparison is the entire point of this demo.
  const matched = value === tableValue;
  const result = matched ? foundResult : '#N/A';

  return (
    <div className="not-prose rounded-xl border bg-fd-card overflow-hidden my-4">
      <div className="flex items-center gap-2 px-3.5 py-2 bg-fd-muted border-b text-[11px] font-mono uppercase tracking-wider text-fd-muted-foreground">
        <span className="w-1.5 h-1.5 rounded-full bg-fd-primary" />
        Live preview — {formula}
      </div>
      <div className="p-4 flex flex-col gap-2">
        <div className="grid grid-cols-[110px_1fr] items-center gap-2">
          <span className="font-mono text-xs text-fd-primary">{fieldLabel}</span>
          <input
            className="bg-fd-muted border rounded px-2.5 py-1.5 font-mono text-xs outline-none focus:border-fd-primary"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-[110px_1fr] items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wide text-fd-muted-foreground">
            Typed as
          </span>
          <span className="font-mono text-xs">{withVisibleSpaces(value)}</span>
        </div>
        <div className="grid grid-cols-[110px_1fr] items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wide text-fd-muted-foreground">
            Table has
          </span>
          <span className="font-mono text-xs">{withVisibleSpaces(tableValue)}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pl-[118px]">
          <button
            type="button"
            onClick={() => setValue(tableValue)}
            className="rounded border px-1.5 py-0.5 font-mono text-[10px] border-fd-border bg-fd-muted text-fd-muted-foreground transition-colors hover:border-fd-primary/40 hover:text-fd-primary"
          >
            Remove the trailing space
          </button>
          <button
            type="button"
            onClick={() => setValue(defaultValue)}
            className="rounded border px-1.5 py-0.5 font-mono text-[10px] border-fd-border bg-fd-muted text-fd-muted-foreground transition-colors hover:border-fd-primary/40 hover:text-fd-primary"
          >
            Reset
          </button>
        </div>
        <div className="grid grid-cols-[110px_1fr] items-center gap-2 border-t pt-2.5 mt-1">
          <span className="font-mono text-[10px] uppercase tracking-wide text-fd-muted-foreground">
            Result
          </span>
          <span className={`font-mono text-sm ${matched ? 'text-fd-primary' : 'text-red-400'}`}>
            {result}
          </span>
        </div>
      </div>
    </div>
  );
}

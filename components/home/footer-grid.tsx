'use client';

import { useEffect, useState } from 'react';

const COLS = 14;
const COL_WIDTH = 90;
const ROW_HEIGHT = 22;
const HEADER_H = 22;
const ROWS = 3;
const TOTAL_W = COLS * COL_WIDTH;
const TOTAL_H = HEADER_H + ROW_HEIGHT * ROWS;
const LETTERS = 'ABCDEFGHIJKLMN'.split('');

interface LitCell {
  col: number;
  row: number;
  delay: string;
}

// Server-rendered default, also used for the client's first render before
// hydration — keeping this fixed avoids a hydration mismatch; a random pair
// then replaces it once mounted, so every page load lights up differently.
const DEFAULT_CELLS: LitCell[] = [
  { col: 3, row: 0, delay: '0s' },
  { col: 9, row: ROWS - 1, delay: '-2.5s' },
];

function randomCells(): LitCell[] {
  const topCol = Math.floor(Math.random() * COLS);
  let bottomCol = Math.floor(Math.random() * COLS);
  if (bottomCol === topCol) bottomCol = (bottomCol + Math.floor(COLS / 2)) % COLS;
  return [
    { col: topCol, row: 0, delay: '0s' },
    { col: bottomCol, row: ROWS - 1, delay: '-2.5s' },
  ];
}

// Decorative spreadsheet grid behind the copyright bar — column-letter header
// row + a couple of "result" cells lit in the brand accent, echoing
// FunctionDiagram's own grid rather than a generic chart motif. Top and
// bottom rows only — the middle row sits behind the copyright text, so
// keeping it plain avoids a lit cell glowing right under it.
export function FooterGrid() {
  const [litCells, setLitCells] = useState(DEFAULT_CELLS);

  useEffect(() => {
    setLitCells(randomCells());
  }, []);

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${TOTAL_W} ${TOTAL_H}`}
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] opacity-60"
    >
      <rect x={0} y={0} width={TOTAL_W} height={HEADER_H} fill="var(--color-fd-muted)" />
      {LETTERS.map((l, i) => (
        <text
          key={l}
          x={i * COL_WIDTH + COL_WIDTH / 2}
          y={HEADER_H / 2 + 4}
          textAnchor="middle"
          fontSize={11}
          fill="var(--color-fd-muted-foreground)"
        >
          {l}
        </text>
      ))}
      {Array.from({ length: COLS + 1 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * COL_WIDTH}
          y1={0}
          x2={i * COL_WIDTH}
          y2={TOTAL_H}
          stroke="var(--color-fd-border)"
          strokeWidth={1}
        />
      ))}
      {Array.from({ length: ROWS + 1 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={HEADER_H + i * ROW_HEIGHT}
          x2={TOTAL_W}
          y2={HEADER_H + i * ROW_HEIGHT}
          stroke="var(--color-fd-border)"
          strokeWidth={1}
        />
      ))}
      {litCells.map(({ col, row, delay }) => (
        <rect
          key={`${col}-${row}`}
          className="xlsdocs-footer-grid-cell"
          style={{ animationDelay: delay }}
          x={col * COL_WIDTH + 2}
          y={HEADER_H + row * ROW_HEIGHT + 2}
          width={COL_WIDTH - 4}
          height={ROW_HEIGHT - 4}
          rx={2}
          fill="var(--color-fd-primary)"
          stroke="var(--color-fd-primary)"
          strokeOpacity={0.45}
        />
      ))}
    </svg>
  );
}

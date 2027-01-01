import type { DiagramSpec } from './types';

export const dget: DiagramSpec = {
  title: 'DGET finds the one record where OrderID is 10249 and returns its Amount, 85.5 — erroring instead of guessing if 0 or 2+ records matched',
  formula: '=DGET(A1:B4, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 80, align: 'right' }, { width: 80, align: 'right' }, { width: 20 }, { width: 80, align: 'right' }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['OrderID', 'Amount', null, 'OrderID', null, 'Result'],
    [10248, 120, null, 10249, null, 85.5],
    [10249, 85.5],
    [10250, 310],
  ],
  args: [
    { name: 'database', ref: 'A1:B4', color: 'blue', badgeAt: 'A4', badgeSide: 'left', note: 'A1:B4 is the database — header row included, plus 3 order records: 10248 (120), 10249 (85.5), 10250 (310).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', badgeSide: 'left', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, OrderID, with one condition below it: 10249.' },
  ],
  match: 'A3:B3',
  result: { ref: 'F2', note: 'DGET requires exactly one matching record, then returns its Amount directly: 85.5. Unlike VLOOKUP or XLOOKUP, which silently return the first match, DGET errors instead of guessing — 0 matches gives #VALUE!, and 2 or more gives #NUM!, which makes it a built-in duplicate-ID check.' },
  arrow: { from: 'A3:B3', to: 'F2' },
};

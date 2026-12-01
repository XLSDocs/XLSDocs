import type { DiagramSpec } from './types';

export const ifs: DiagramSpec = {
  title: 'IFS checks 84 against grade thresholds in order and stops at the first match, returning "B"',
  formula: '=IFS(B2>=90, "A", B2>=80, "B", B2>=70, "C", TRUE, "F")',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 50, align: 'right' }, { width: 30 }, { width: 50 }],
  rows: [
    ['Name', 'Score', null, 'Grade'],
    ['Amy', 84, null, 'B'],
  ],
  args: [
    { name: 'logical_test', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 is 84, the value checked against each condition.' },
  ],
  result: { ref: 'D2', note: 'IFS checks each condition in order and stops at the first TRUE: 84>=90 is false, but 84>=80 is true — so IFS returns "B" and never even checks the remaining conditions.' },
  arrow: { from: 'B2', to: 'D2' },
};

export type ChangelogTag = 'New functions' | 'Feature' | 'Improvement' | 'Milestone';

export interface ChangelogEntry {
  date: string;
  title: string;
  description: string;
  tags: ChangelogTag[];
  /** Optional link to the page the entry is about — a category/section
   * index for an entry spanning several pages, a specific page for a
   * single-page entry. Omitted for entries with no one page to point at
   * (a cross-cutting fix, a homepage change). */
  href?: string;
}

// Meaningful, user-facing updates only — internal refactors and one-off bug
// fixes don't belong here. Newest first; re-sorted defensively in getChangelog()
// so entry order in this file doesn't have to be kept perfectly chronological.
const entries: ChangelogEntry[] = [
  {
    date: '2027-01-02',
    title: '3 more interactive function diagrams: NORM.DIST, NORM.S.DIST, NORM.INV',
    description:
      "298 functions now have a \"how it works\" diagram \u2014 the first for Excel's normal distribution functions. [NORM.DIST](/docs/statistical/norm-dist), [NORM.S.DIST](/docs/statistical/norm-s-dist), and [NORM.INV](/docs/statistical/norm-inv) all run through one real IQ example (mean 100, SD 15): a score of 115 lands at 0.8413 either way, and NORM.INV rounds 0.9772 back to the exact 130 NORM.DIST derived it from.",
    tags: ['Improvement'],
    href: '/docs/statistical/norm-dist',
  },
  {
    date: '2027-01-02',
    title: '3 more interactive function diagrams: PERCENTRANK.INC, PERCENTRANK.EXC, TRIMMEAN',
    description:
      "295 functions now have a \"how it works\" diagram. [PERCENTRANK.INC](/docs/statistical/percentrank-inc) finds a dataset's own minimum ranks at exactly 0 \u2014 [PERCENTRANK.EXC](/docs/statistical/percentrank-exc) never returns exactly 0 or 1, landing on 0.2 instead for that same value. [TRIMMEAN](/docs/statistical/trimmean) trims a single 100 outlier out of a 10-value dataset, averaging 5.5 where AVERAGE returns 14.5.",
    tags: ['Improvement'],
    href: '/docs/statistical/trimmean',
  },
  {
    date: '2027-01-02',
    title: '3 more interactive function diagrams: SKEW, SKEW.P, KURT',
    description:
      "292 functions now have a \"how it works\" diagram. [SKEW](/docs/statistical/skew) and [SKEW.P](/docs/statistical/skew-p) measure the same single-outlier dataset's asymmetry, landing on 0.8185 vs. a smaller 0.66. [KURT](/docs/statistical/kurt) measures the same data's tail weight instead \u2014 0.9406, heavier-tailed than a normal distribution.",
    tags: ['Improvement'],
    href: '/docs/statistical/skew',
  },
  {
    date: '2027-01-02',
    title: '3 more interactive function diagrams: STDEVPA, WORKDAY.INTL, NETWORKDAYS.INTL',
    description:
      "289 functions now have a \"how it works\" diagram. [STDEVPA](/docs/statistical/stdevpa) closes out the text-inclusive variance family. [WORKDAY.INTL](/docs/date/workday-intl) and [NETWORKDAYS.INTL](/docs/date/networkdays-intl) repeat WORKDAY and NETWORKDAYS' exact same inputs with a Friday/Saturday weekend instead of Saturday/Sunday \u2014 landing on a different date and counting a different number of working days on the identical data.",
    tags: ['Improvement'],
    href: '/docs/date/workday-intl',
  },
  {
    date: '2027-01-02',
    title: '3 more interactive function diagrams: VARA, VARPA, STDEVA',
    description:
      "286 functions now have a \"how it works\" diagram. [VARA](/docs/statistical/vara) and [VARPA](/docs/statistical/varpa) count a text value as 0 instead of skipping it, pushing sample variance to 4666.67 and population variance to 3500 \u2014 vs. VAR.S and VAR.P's 1600 and 1066.67 on the same genuine numbers. [STDEVA](/docs/statistical/stdeva) is VARA's square root, \u224868.31.",
    tags: ['Improvement'],
    href: '/docs/statistical/vara',
  },
  {
    date: '2027-01-01',
    title: '3 more interactive function diagrams: DVAR, DVARP, DSTDEVP — database family complete',
    description:
      "283 functions now have a \"how it works\" diagram \u2014 all 12 of Excel's database (D-) functions now have one. [DVAR](/docs/database/dvar) and [DVARP](/docs/database/dvarp) estimate sample vs. population variance on the same 2 records, landing on 7,220,000 vs. exactly half that, 3,610,000. [DSTDEVP](/docs/database/dstdevp) is DVARP's square root \u2014 a clean 1,900, precisely how far each matching record sits from the mean.",
    tags: ['Improvement'],
    href: '/docs/database/dvar',
  },
  {
    date: '2027-01-01',
    title: '3 more interactive function diagrams: DCOUNTA, DPRODUCT, DSTDEV',
    description:
      "280 functions now have a \"how it works\" diagram. [DCOUNTA](/docs/database/dcounta) counts both a number and a text value on the same records where [DCOUNT](/docs/database/dcount) skips the text one \u2014 same data, 2 vs 1. [DPRODUCT](/docs/database/dproduct) compounds 3 successive growth rates into a single multiplier. [DSTDEV](/docs/database/dstdev) estimates sample standard deviation \u2014 literally the square root of DVAR on the same matching records.",
    tags: ['Improvement'],
    href: '/docs/database/dcounta',
  },
  {
    date: '2027-01-01',
    title: '3 more interactive function diagrams: DMAX, DMIN, DGET',
    description:
      "277 functions now have a \"how it works\" diagram. [DMAX](/docs/database/dmax) and [DMIN](/docs/database/dmin) find the largest and smallest value in a field restricted to matching records, reusing DSUM's database and criteria layout. [DGET](/docs/database/dget) has a stricter contract than VLOOKUP or XLOOKUP \u2014 it only returns a value when criteria match exactly one record, erroring instead of guessing if 0 or 2+ records match.",
    tags: ['Improvement'],
    href: '/docs/database/dmax',
  },
  {
    date: '2027-01-01',
    title: '3 more interactive function diagrams: DSUM, DAVERAGE, DCOUNT',
    description:
      "274 functions now have a \"how it works\" diagram \u2014 the first for Excel's database (D-) function family. [DSUM](/docs/database/dsum) and [DAVERAGE](/docs/database/daverage) total and average a field using a separate criteria range instead of inline conditions. [DCOUNT](/docs/database/dcount) only counts numeric values \u2014 its diagram shows a matching record skipped entirely because its field holds text, not a number.",
    tags: ['Improvement'],
    href: '/docs/database/dsum',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: FREQUENCY, BITLSHIFT, BITRSHIFT',
    description:
      "271 functions now have a \"how it works\" diagram. [FREQUENCY](/docs/statistical/frequency) sorts 5 values into 3 bins, spilling every count at once \u2014 the formula behind a histogram. [BITLSHIFT](/docs/engineering/bitlshift) and [BITRSHIFT](/docs/engineering/bitrshift) are a genuine round trip: shifting 3 left by 2 gives 12, then shifting 12 right by 2 lands back on 3, with no bits lost.",
    tags: ['Improvement'],
    href: '/docs/statistical/frequency',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: MAXA, MINA, HARMEAN',
    description:
      "268 functions now have a \"how it works\" diagram. [MAXA](/docs/statistical/maxa) and [MINA](/docs/statistical/mina) extend MAX/MIN to count text and logical values instead of skipping them \u2014 MAXA shows a stray TRUE outranking an all-negative range, MINA reuses MAX/MIN's own shared dataset to show a stray \"N/A\" dragging the result to 0. [HARMEAN](/docs/statistical/harmean) finds the true average speed for a two-leg trip (60 then 30 mph) at 40 \u2014 lower than AVERAGE's misleading 45.",
    tags: ['Improvement'],
    href: '/docs/statistical/maxa',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: COVARIANCE.S, PEARSON, MODE.MULT',
    description:
      "265 functions now have a \"how it works\" diagram. [COVARIANCE.S](/docs/statistical/covariance-s) pairs with [COVARIANCE.P](/docs/statistical/covariance-p) on the identical CORREL dataset (2.0 vs 1.3333, the n\u22121-vs-n divisor gap). [PEARSON](/docs/statistical/pearson) is [CORREL](/docs/statistical/correl)'s legacy name, reusing its exact dataset to show the identical 1.00 result. [MODE.MULT](/docs/statistical/mode-mult) is the first diagram to spill two tied values at once \u2014 3 and 8 \u2014 where [MODE.SNGL](/docs/statistical/mode-sngl) could only report the first.",
    tags: ['Improvement'],
    href: '/docs/statistical/covariance-s',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: RSQ, STEYX, COVARIANCE.P',
    description:
      "262 functions now have a \"how it works\" diagram. [RSQ](/docs/statistical/rsq), [STEYX](/docs/statistical/steyx), and [COVARIANCE.P](/docs/statistical/covariance-p) all extend the same perfect-fit dataset already used by [CORREL](/docs/statistical/correl), [SLOPE](/docs/statistical/slope), and [INTERCEPT](/docs/statistical/intercept): RSQ returns 1 (CORREL's own 1.00, squared), STEYX returns 0 (zero prediction error on a perfect line), and COVARIANCE.P returns 1.3333 \u2014 the raw, unnormalized number CORREL is built from.",
    tags: ['Improvement'],
    href: '/docs/statistical/rsq',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: MDETERM, MINVERSE, MMULT',
    description:
      "259 functions now have a \"how it works\" diagram \u2014 the first matrix family, spilling a full grid of results rather than a single value. [MDETERM](/docs/math/mdeterm) finds a 2\u00d72 matrix's determinant (10), [MINVERSE](/docs/math/minverse) spills that same matrix's inverse across 4 cells, and [MMULT](/docs/math/mmult) multiplies the original matrix by that inverse to confirm it's correct \u2014 landing back on the identity matrix.",
    tags: ['Improvement'],
    href: '/docs/math/mdeterm',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: SUMX2MY2, SUMX2PY2, SUMXMY2',
    description:
      "256 functions now have a \"how it works\" diagram. [SUMX2MY2](/docs/math/sumx2my2), [SUMX2PY2](/docs/math/sumx2py2), and [SUMXMY2](/docs/math/sumxmy2) all share the identical pair of arrays, X=(3,5,7) and Y=(1,2,4), to show how differently each one combines them: SUMX2MY2 subtracts the squares (62), SUMX2PY2 adds them (104), and SUMXMY2 squares the difference of each pair instead (22).",
    tags: ['Improvement'],
    href: '/docs/math/sumx2my2',
  },
  {
    date: '2026-12-31',
    title: '3 more interactive function diagrams: SECH, COMBINA, FACTDOUBLE',
    description:
      "253 functions now have a \"how it works\" diagram. [SECH](/docs/math/sech) completes the hyperbolic-reciprocal family alongside [COT](/docs/math/cot), [SEC](/docs/math/sec), [CSC](/docs/math/csc), [COTH](/docs/math/coth), and [CSCH](/docs/math/csch). [COMBINA](/docs/math/combina) allows repeated items where [COMBIN](/docs/math/combin) doesn't \u2014 on the identical 5-choose-3 input, COMBINA returns 35 against COMBIN's 10. [FACTDOUBLE](/docs/math/factdouble) multiplies only every other integer, a smaller, different result than plain [FACT](/docs/math/fact).",
    tags: ['Improvement'],
    href: '/docs/math/sech',
  },
  {
    date: '2026-12-29',
    title: 'Power Query gets its own function reference page',
    description:
      '[Power Query](/power-query-functions) now has a dedicated, searchable reference page of its own, mirroring the [Excel Functions](/functions) page \u2014 every documented M function in one place, with live search.',
    tags: ['Feature'],
    href: '/power-query-functions',
  },
  {
    date: '2026-12-29',
    title: 'A Functions dropdown in the top nav',
    description:
      'The nav\u2019s "Functions" link is now a dropdown pointing to both function references on the site: [Excel Functions](/functions) and [Power Query](/power-query-functions), each showing a live count.',
    tags: ['Improvement'],
  },
  {
    date: '2026-12-29',
    title: '3 more interactive function diagrams: FLOOR.MATH, FLOOR.PRECISE, CSCH',
    description:
      "250 functions now have a \"how it works\" diagram. [FLOOR.MATH](/docs/math/floor-math) and [CEILING.MATH](/docs/math/ceiling-math) have opposite default rounding directions for negative numbers \u2014 on the identical -5.5/2/-1 input, FLOOR.MATH(-5.5, 2, -1) returns -4 while CEILING.MATH(-5.5, 2, -1) returns -6. [FLOOR.PRECISE](/docs/math/floor-precise) is CEILING.PRECISE's mirror image, always rounding toward negative infinity. [CSCH](/docs/math/csch) joins the hyperbolic-reciprocal family, the reciprocal of SINH.",
    tags: ['Improvement'],
    href: '/docs/math/floor-math',
  },
  {
    date: '2026-12-28',
    title: "The footer grid's highlighted cells now shuffle on every visit",
    description:
      'Previously the same two cells always lit up; now a different pair is picked each time the page loads, so the footer looks a little different from one visit to the next.',
    tags: ['Improvement'],
  },
  {
    date: '2026-12-28',
    title: "A subtle glow on the footer's decorative grid",
    description:
      'The spreadsheet grid behind the footer\u2019s copyright line now has two "result" cells that breathe gently rather than sitting static, and they\u2019re positioned in the top and bottom rows so they no longer crowd the text in the middle.',
    tags: ['Improvement'],
  },
  {
    date: '2026-12-28',
    title: '3 more interactive function diagrams: CEILING.MATH, CEILING.PRECISE, ISO.CEILING',
    description:
      "247 functions now have a \"how it works\" diagram. [CEILING.MATH](/docs/math/ceiling-math)(-5.5, 2, -1) rounds away from zero to -6 once its mode argument is set, while [CEILING.PRECISE](/docs/math/ceiling-precise) and [ISO.CEILING](/docs/math/iso-ceiling) always round toward positive infinity to -4 on that same input \u2014 the two are functionally identical, with ISO.CEILING added purely for Open Document Format compatibility.",
    tags: ['Improvement'],
    href: '/docs/math/ceiling-math',
  },
  {
    date: '2026-12-28',
    title: '3 more interactive function diagrams: OCT2DEC, OCT2BIN, OCT2HEX',
    description:
      "244 functions now have a \"how it works\" diagram. Completes the full 12-function base-conversion family (decimal/binary/hex/octal, every pair now linked): [OCT2DEC](/docs/engineering/oct2dec)(\"144\") gives back the number 100, closing the loop with [DEC2OCT](/docs/engineering/dec2oct), while [OCT2BIN](/docs/engineering/oct2bin) and [OCT2HEX](/docs/engineering/oct2hex) convert straight to \"1100100\" and \"64\".",
    tags: ['Improvement'],
    href: '/docs/engineering/oct2dec',
  },
  {
    date: '2026-12-28',
    title: 'Changelog entries can now link individual functions inline',
    description:
      'Previously only an entry\u2019s title could link anywhere; now a description can name several functions and link each one directly, like [BITAND](/docs/engineering/bitand) here, instead of sending every reader through a single link. Wired up on the 14 most recent entries; older history is left as plain text.',
    tags: ['Improvement'],
  },
  {
    date: '2026-12-28',
    title: '3 more interactive function diagrams: HEX2DEC, HEX2BIN, HEX2OCT',
    description:
      "241 functions now have a \"how it works\" diagram. Continues the base-conversion family, reusing [DEC2HEX](/docs/engineering/dec2hex)'s \"64\" result as this batch's shared input: [HEX2DEC](/docs/engineering/hex2dec) gives back the number 100, while [HEX2BIN](/docs/engineering/hex2bin) and [HEX2OCT](/docs/engineering/hex2oct) convert straight to \"1100100\" and \"144\" without passing through decimal.",
    tags: ['Improvement'],
    href: '/docs/engineering/hex2dec',
  },
  {
    date: '2026-12-27',
    title: 'Footer now has a subtle decorative spreadsheet grid',
    description:
      'A faint column-letter grid with a couple of cells lit in the brand accent now sits behind the copyright bar — drawn from this site\u2019s own FunctionDiagram grid rather than a generic chart illustration.',
    tags: ['Improvement'],
  },
  {
    date: '2026-12-27',
    title: '3 more interactive function diagrams: BIN2DEC, BIN2HEX, BIN2OCT',
    description:
      "238 functions now have a \"how it works\" diagram. Inverts the [DEC2BIN](/docs/engineering/dec2bin)/[DEC2HEX](/docs/engineering/dec2hex)/[DEC2OCT](/docs/engineering/dec2oct) batch exactly, reusing its \"1100100\" result as this batch's shared input: [BIN2DEC](/docs/engineering/bin2dec) gives back the number 100, while [BIN2HEX](/docs/engineering/bin2hex) and [BIN2OCT](/docs/engineering/bin2oct) skip the decimal step entirely and convert straight to \"64\" and \"144\".",
    tags: ['Improvement'],
    href: '/docs/engineering/bin2dec',
  },
  {
    date: '2026-12-27',
    title: '3 more interactive function diagrams: DEC2BIN, DEC2HEX, DEC2OCT',
    description:
      "235 functions now have a \"how it works\" diagram. The decimal-to-base conversion trio, sharing one input (100) across all three so each result note cross-references the other two: [DEC2BIN](/docs/engineering/dec2bin) gives \"1100100\", [DEC2HEX](/docs/engineering/dec2hex) gives \"64\", and [DEC2OCT](/docs/engineering/dec2oct) gives \"144\" \u2014 each a digit-only string that's genuinely text, not a number.",
    tags: ['Improvement'],
    href: '/docs/engineering/dec2bin',
  },
  {
    date: '2026-12-27',
    title: '3 more interactive function diagrams: BITAND, BITOR, BITXOR',
    description:
      "232 functions now have a \"how it works\" diagram. The bitwise-logic trio, sharing the same pair (5 and 3, binary 101 and 011) across all three: [BITAND](/docs/engineering/bitand) gives 1 (only the shared bit survives), [BITOR](/docs/engineering/bitor) gives 7 (every set bit carries through), and [BITXOR](/docs/engineering/bitxor) gives 6 (only disagreeing bits survive) \u2014 each result note cross-references the other two.",
    tags: ['Improvement'],
    href: '/docs/engineering/bitand',
  },
  {
    date: '2026-12-27',
    title: 'Homepage now shows a freshness line: last-updated date and weekly change count',
    description:
      'The hero now reads "Updated [date] \u00b7 N changes in the last week \u00b7 See what\u2019s new", computed directly from the changelog\u2019s own entries so it can never go stale on its own.',
    tags: ['Feature'],
    href: '/changelog',
  },
  {
    date: '2026-12-26',
    title: '3 more interactive function diagrams: ACOT, COTH, ACOTH',
    description:
      "229 functions now have a \"how it works\" diagram. [ACOT](/docs/math/acot)(1.7321) inverts the just-shipped [COT](/docs/math/cot)(30\u00b0) back to 0.5236 rad \u2014 note that its result range (0 to \u03c0) differs from [ATAN](/docs/math/atan)'s (-\u03c0/2 to \u03c0/2). [COTH](/docs/math/coth)(2) \u2248 1.0373, the reciprocal of [TANH](/docs/math/tanh)(2), and [ACOTH](/docs/math/acoth)(1.0373) inverts it back to 2 exactly \u2014 with the opposite input restriction from [ATANH](/docs/math/atanh) (|x| > 1 instead of |x| < 1).",
    tags: ['Improvement'],
    href: '/docs/math/acot',
  },
  {
    date: '2026-12-26',
    title: '3 more interactive function diagrams: COT, SEC, CSC',
    description:
      "226 functions now have a \"how it works\" diagram. The reciprocal-trig trio, extending the [SIN](/docs/math/sin)/[COS](/docs/math/cos)/[TAN](/docs/math/tan) family at the exact same 30\u00b0/0.5236-radian angle: [COT](/docs/math/cot)(30\u00b0) \u2248 1.7321 (the reciprocal of TAN), [SEC](/docs/math/sec)(30\u00b0) \u2248 1.1547 (the reciprocal of COS), and [CSC](/docs/math/csc)(30\u00b0) = 2 exactly (the reciprocal of SIN) \u2014 each result note shows the 1/x relationship directly.",
    tags: ['Improvement'],
    href: '/docs/math/cot',
  },
  {
    date: '2026-12-26',
    title: '3 more interactive function diagrams: ASINH, ACOSH, ATANH',
    description:
      "223 functions now have a \"how it works\" diagram. These invert the [SINH](/docs/math/sinh)/[COSH](/docs/math/cosh)/[TANH](/docs/math/tanh) batch back to 2 exactly: [ASINH](/docs/math/asinh)(3.6269) = 2 with no restricted input range at all, [ACOSH](/docs/math/acosh)(3.7622) = 2 but only for inputs of 1 or greater, and [ATANH](/docs/math/atanh)(0.9640) = 2 with an unbounded result \u2014 unlike [ATAN](/docs/math/atan), which caps at \u00b190\u00b0.",
    tags: ['Improvement'],
    href: '/docs/math/asinh',
  },
  {
    date: '2026-12-26',
    title: '3 more interactive function diagrams: SINH, COSH, TANH',
    description:
      "220 functions now have a \"how it works\" diagram. The hyperbolic-trig counterpart to the [SIN](/docs/math/sin)/[COS](/docs/math/cos)/[TAN](/docs/math/tan) batch — all 3 share one input, 2, to contrast genuinely different outputs: [SINH](/docs/math/sinh)(2) \u2248 3.6269 (unbounded, grows fast), [COSH](/docs/math/cosh)(2) \u2248 3.7622 (always 1 or greater), and [TANH](/docs/math/tanh)(2) \u2248 0.9640, the one of the three that stays strictly between -1 and 1.",
    tags: ['Improvement'],
    href: '/docs/math/sinh',
  },
  {
    date: '2026-12-25',
    title: '3 more interactive function diagrams: TRUE, FALSE, LOG10',
    description:
      "217 functions now have a \"how it works\" diagram. [TRUE](/docs/logical/true)() and [FALSE](/docs/logical/false)() close out the basic logical family alongside [AND](/docs/logical/and)/[OR](/docs/logical/or)/[NOT](/docs/logical/not)/[XOR](/docs/logical/xor) \u2014 both take no arguments and are identical to just typing the word directly into a cell. [LOG10](/docs/math/log10) completes the [EXP](/docs/math/exp)/[LN](/docs/math/ln)/[LOG](/docs/math/log) trio: LOG10(1000) returns 3, the same answer as LOG(1000, 10), since LOG10 is just shorthand for base 10.",
    tags: ['Improvement'],
    href: '/docs/logical/true',
  },
  {
    date: '2026-12-25',
    title: '3 more interactive function diagrams: RAND, RANDBETWEEN, RANDARRAY',
    description:
      "214 functions now have a \"how it works\" diagram. These are the first diagrams for genuinely random functions — [RAND](/docs/math/rand) returns a decimal between 0 and 1 with no arguments at all, [RANDBETWEEN](/docs/math/randbetween) returns a whole number within a chosen range, and [RANDARRAY](/docs/math/randarray) spills an entire grid of random decimals in one formula. Each diagram's example value is frozen for illustration, with a note explaining it would be different every time the sheet recalculates.",
    tags: ['Improvement'],
    href: '/docs/math/rand',
  },
  {
    date: '2026-12-25',
    title: '3 more interactive function diagrams: EXPAND, ARRAYTOTEXT, VALUETOTEXT',
    description:
      "211 functions now have a \"how it works\" diagram. [EXPAND](/docs/lookup/expand) pads the same 2\u00d72 grid [TOROW](/docs/arrays/torow), [TOCOL](/docs/arrays/tocol), [WRAPROWS](/docs/lookup/wraprows), and [WRAPCOLS](/docs/lookup/wrapcols) all reshape \u2014 but unlike those, it can only grow an array, never shrink it. [ARRAYTOTEXT](/docs/text/arraytotext) and [VALUETOTEXT](/docs/text/valuetotext) are an array/single-value pair: VALUETOTEXT(\"Apple\", 1) wraps a text value in quotes exactly as it would need to be typed into a formula, while format=0 leaves it bare.",
    tags: ['Improvement'],
    href: '/docs/lookup/expand',
  },
  {
    date: '2026-12-25',
    title: '3 more interactive function diagrams: PI, ROMAN, ARABIC',
    description:
      "208 functions now have a \"how it works\" diagram. [PI](/docs/math/pi) takes no arguments at all and always returns the same 3.14159265358979 \u2014 the exact value referenced throughout today's [RADIANS](/docs/math/radians)/[DEGREES](/docs/math/degrees) diagrams. [ROMAN](/docs/math/roman) and [ARABIC](/docs/math/arabic) are a genuine inverse pair: ROMAN(1994) returns \"MCMXCIV\", and ARABIC(\"MCMXCIV\") converts it straight back to 1994.",
    tags: ['Improvement'],
    href: '/docs/math/pi',
  },
  {
    date: '2026-12-25',
    title: 'New guide: why VLOOKUP returns #N/A when the value is clearly there',
    description:
      "A new kind of guide, targeting the exact way people search for this problem rather than the function name: a live, editable demo shows [VLOOKUP](/docs/lookup/vlookup) returning #N/A against a value with an invisible trailing space, then flips to a real match when the space is removed — followed by how to confirm it (TRIM(A2)=TRIM(B2)) and how to fix it (wrapping the lookup value in [TRIM](/docs/text/trim), or stripping a non-breaking space with [SUBSTITUTE](/docs/text/substitute) first).",
    tags: ['Feature'],
    href: '/docs/guides/vlookup-na-trailing-spaces',
  },
  {
    date: '2026-12-25',
    title: '3 more interactive function diagrams: RADIANS, DEGREES, ATAN2',
    description:
      "205 functions now have a \"how it works\" diagram. [RADIANS](/docs/math/radians) and [DEGREES](/docs/math/degrees) are true inverses, converting the exact 30\u00b0/0.5236-radian angle used throughout [SIN](/docs/math/sin)/[COS](/docs/math/cos)/[TAN](/docs/math/tan)/[ASIN](/docs/math/asin)/[ACOS](/docs/math/acos)/[ATAN](/docs/math/atan)'s own diagrams back and forth. [ATAN2](/docs/math/atan2) shows why it exists alongside ATAN: ATAN2(-1, 1) correctly places a point in quadrant II, while plain ATAN(1/-1) returns the wrong quadrant \u2014 and its diagram highlights Excel's reversed x-before-y argument order, a classic gotcha.",
    tags: ['Improvement'],
    href: '/docs/math/radians',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: ASIN, ACOS, ATAN',
    description:
      "202 functions now have a \"how it works\" diagram. ASIN, ACOS, and ATAN complete the SIN/COS/TAN family by inverting it: each one takes that function's own 30\u00b0 output (0.5, \u22480.866, and \u22480.577 respectively) and returns exactly 0.5236 radians \u2014 30\u00b0 again \u2014 closing the loop between a trig function and its inverse.",
    tags: ['Improvement'],
    href: '/docs/math/asin',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: SIN, COS, TAN',
    description:
      "199 functions now have a \"how it works\" diagram. SIN, COS, and TAN all share one angle, 30\u00b0 (0.5236 radians via RADIANS(30)), to show how differently the three core trig functions treat the exact same input: SIN(30\u00b0) = 0.5 exactly, COS(30\u00b0) \u2248 0.866, and TAN(30\u00b0) \u2248 0.577 \u2014 the only one of the three that isn't bounded between -1 and 1.",
    tags: ['Improvement'],
    href: '/docs/math/sin',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: STDEV, VAR, AVERAGEA',
    description:
      "196 functions now have a \"how it works\" diagram. STDEV and VAR are each the legacy name for a modern function (STDEV.S and VAR.S) and reuse that function's exact dataset to show the identical result. AVERAGEA reuses AVERAGE's own dataset too, but gets a genuinely different answer \u2014 90, not AVERAGE's 120 \u2014 since it counts the text \"N/A\" as 0 instead of skipping it, while still ignoring the one truly blank cell.",
    tags: ['Improvement'],
    href: '/docs/statistical/stdev',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: RANK, MODE, PERCENTILE',
    description:
      "193 functions now have a \"how it works\" diagram. RANK, MODE, and PERCENTILE are each the legacy name for a modern Excel function (RANK.EQ, MODE.SNGL, and PERCENTILE.INC respectively) \u2014 each diagram reuses that modern function's exact dataset and shows the identical result, making the equivalence concrete rather than just stated in prose.",
    tags: ['Improvement'],
    href: '/docs/statistical/rank',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: TOROW, WRAPROWS, WRAPCOLS',
    description:
      "190 functions now have a \"how it works\" diagram, completing a connected reshape family with TOCOL: TOROW flattens the same 2\u00d72 grid TOCOL uses, but spills it across a row instead of down a column. WRAPROWS and WRAPCOLS then both take TOROW's own flattened row as input and wrap it back into a 2\u00d72 shape two different ways \u2014 row-by-row versus column-by-column \u2014 from the identical source values.",
    tags: ['Improvement'],
    href: '/docs/arrays/torow',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: CHOOSECOLS, CHOOSEROWS, TOCOL',
    description:
      "187 functions now have a \"how it works\" diagram. CHOOSECOLS and CHOOSEROWS share one 4-row table: CHOOSECOLS reorders it down to just Amount and Product (dropping Region), while CHOOSEROWS keeps only the first and last row, skipping the two in between. TOCOL flattens a simple 2\u00d72 grid into a single column, highlighting its row-by-row-then-down default scan order.",
    tags: ['Improvement'],
    href: '/docs/arrays/choosecols',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: REGEXTEST, REGEXEXTRACT, REGEXREPLACE',
    description:
      "184 functions now have a \"how it works\" diagram. All 3 of Excel's new regex functions share one example: REGEXTEST confirms \"SKU-4521-RED\" matches the pattern \\d+ (TRUE), REGEXEXTRACT pulls out the exact match (\"4521\"), and REGEXREPLACE swaps that same match for \"0000\", leaving the rest of the text untouched.",
    tags: ['Improvement'],
    href: '/docs/text/regextest',
  },
  {
    date: '2026-12-24',
    title: '3 more interactive function diagrams: TAKE, DROP, SORTBY',
    description:
      "181 functions now have a \"how it works\" diagram. TAKE and DROP are a complementary pair that split SORT's own 5-row source table in half — TAKE(A2:B6, 2) keeps just Bolt and Gasket, DROP(A2:B6, 2) keeps everything else. SORTBY contrasts directly with SORT: it reorders a column of product names by a completely separate Priority column that never appears in the result, something SORT alone can't do.",
    tags: ['Improvement'],
    href: '/docs/arrays/take',
  },
  {
    date: '2026-12-23',
    title: 'Power Query: Table.Combine, Table.Distinct, Table.SelectColumns',
    description:
      "3 more Power Query pages, a third connected pipeline: Table.Combine stacks two months of overlapping sales exports into one table (duplicate row included), Table.Distinct removes the one row that got exported twice, and Table.SelectColumns narrows the result down to just the two columns a summary report needs. 9 M functions now covered.",
    tags: ['Feature'],
    href: '/docs/power-query/table-combine',
  },
  {
    date: '2026-12-23',
    title: 'Power Query: Table.Group, Table.RenameColumns, Table.Sort',
    description:
      "3 more Power Query pages, chained into a second real pipeline: Table.Group rolls a 4-row West/East sales table up to one row per region, Table.RenameColumns cleans up the auto-generated aggregate column name, and Table.Sort puts the larger region on top — reordering rows East-first even though West appeared first in every earlier step.",
    tags: ['Feature'],
    href: '/docs/power-query/table-group',
  },
  {
    date: '2026-12-23',
    title: 'A new Power Query reference, starting with 3 M functions',
    description:
      "xlsdocs' first Power Query content: a new docs tab for M, the formula language behind every query step in Excel's Get & Transform tools. The first 3 pages chain into one real pipeline — Table.TransformColumnTypes converts a text CSV import to real numbers, Table.SelectRows filters it, and Table.AddColumn adds a calculated column — each page's example picking up exactly where the previous one left off.",
    tags: ['Feature'],
    href: '/docs/power-query',
  },
  {
    date: '2026-12-23',
    title: '3 more interactive function diagrams: SUBTOTAL, AGGREGATE, DDB',
    description:
      "178 functions now have a \"how it works\" diagram. SUBTOTAL and AGGREGATE share the identical 10/20/#DIV/0!/30 dataset, run side by side: SUBTOTAL propagates the error straight through, just like plain SUM, while AGGREGATE's ignore-errors option skips it and sums to 60. DDB extends the SLN depreciation family, front-loading year 1 of that same $10,000 asset to $4,000 — more than double SLN's flat $1,800.",
    tags: ['Improvement'],
    href: '/docs/math/subtotal',
  },
  {
    date: '2026-12-22',
    title: '3 more interactive function diagrams: SUMSQ, ISREF, SLN',
    description:
      "175 functions now have a \"how it works\" diagram. SUMSQ reuses DEVSQ's exact 1 through 5 dataset, but sums the raw squares (55) instead of squared deviations from the mean (10) — a direct side-by-side contrast on identical numbers. ISREF and SLN are each getting their first diagram: ISREF shows a real cell reference returning TRUE, and SLN spreads a $9,000 depreciable amount evenly across 5 years at $1,800 a year.",
    tags: ['Improvement'],
    href: '/docs/math/sumsq',
  },
  {
    date: '2026-12-22',
    title: '3 more interactive function diagrams: IPMT, PPMT, ISERR',
    description:
      "172 functions now have a \"how it works\" diagram. IPMT and PPMT split PMT's existing $10,000-loan example into its interest (-50.00) and principal (-254.22) for month 1 — add them together and you get PMT's own -304.22 exactly. ISERR completes the ISERROR/ISNA trio: on the same #N/A value ISNA's page uses, ISERR returns FALSE — the one error type it alone excludes.",
    tags: ['Improvement'],
    href: '/docs/financial/ipmt',
  },
  {
    date: '2026-12-22',
    title: '3 more interactive function diagrams: EXP, LN, LOG',
    description:
      "169 functions now have a \"how it works\" diagram. EXP and LN are a true inverse pair: EXP(2) returns 7.389056099, and LN of that exact same number returns 2 right back. LOG generalizes the idea further, and its own example directly inverts POWER's — since POWER(16, 0.5) returns 4, LOG(4, 16) returns 0.5.",
    tags: ['Improvement'],
    href: '/docs/math/exp',
  },
  {
    date: '2026-12-22',
    title: 'A newsletter signup on the homepage',
    description:
      "Occasional updates about new Excel content, no spam — subscribe with just an email, right from the homepage. Nothing else is collected, and the privacy policy spells out exactly how it's stored and used.",
    tags: ['Feature'],
  },
  {
    date: '2026-12-20',
    title: '3 more interactive function diagrams: DEVSQ, BASE, DECIMAL',
    description:
      "166 functions now have a \"how it works\" diagram. DEVSQ finds 10, the sum of squared deviations of 1 through 5 — the exact number VAR.P and VAR.S already divide to get their own results. BASE and DECIMAL form a round trip: BASE(255, 16) writes 255 as the hex text \"FF\", and DECIMAL(\"FF\", 16) converts it straight back to 255.",
    tags: ['Improvement'],
    href: '/docs/statistical/devsq',
  },
  {
    date: '2026-12-20',
    title: '3 more interactive function diagrams: EVEN, ODD, FORECAST',
    description:
      "163 functions now have a \"how it works\" diagram. EVEN rounds 3 up to 4; ODD rounds that same 4 up to 5 — chained together, the two walk 3 → 4 → 5. FORECAST extends the SLOPE/INTERCEPT/CORREL family one step further, predicting 8 for a new X of 4 along the same perfect line those pages already describe.",
    tags: ['Improvement'],
    href: '/docs/math/even',
  },
  {
    date: '2026-12-20',
    title: '3 more interactive function diagrams: AVEDEV, SLOPE, INTERCEPT',
    description:
      "160 functions now have a \"how it works\" diagram. AVEDEV finds 1.2, the average absolute deviation of 1 through 5 from their own mean — the same dataset STDEV.P and VAR.P already use, contrasted here against squared deviation. SLOPE and INTERCEPT reuse CORREL's perfect-correlation X/Y pairs, finding a slope of 2 and an intercept of 0 — and both diagrams call out that known_ys comes before known_xs, a common argument-order mistake.",
    tags: ['Improvement'],
    href: '/docs/statistical/avedev',
  },
  {
    date: '2026-12-19',
    title: '3 more interactive function diagrams: PERCENTILE.EXC, QUARTILE.EXC, MROUND',
    description:
      "157 functions now have a \"how it works\" diagram. PERCENTILE.EXC and QUARTILE.EXC reuse the same 10/20/30/40/50 dataset as their INC counterparts, both landing on 15 instead of 20 — the exclusive method never lets a percentile reach the dataset's own min or max. MROUND rounds 22 to 20, the nearer multiple of 5, reusing the same numbers CEILING and FLOOR already use to contrast \"nearest\" against \"always up\" and \"always down\".",
    tags: ['Improvement'],
    href: '/docs/statistical/percentile-exc',
  },
  {
    date: '2026-12-19',
    title: '3 more interactive function diagrams: INDIRECT, CONVERT, QUARTILE.INC',
    description:
      "154 functions now have a \"how it works\" diagram. INDIRECT turns the text \"C2\" into a live reference, reading that cell's real value — the reverse of what ADDRESS builds. CONVERT turns 5 miles into 8.04672 kilometers without looking up the conversion factor. QUARTILE.INC(array, 1) returns 20, the exact same result as PERCENTILE.INC(array, 0.25) on the same dataset.",
    tags: ['Improvement'],
    href: '/docs/lookup/indirect',
  },
  {
    date: '2026-12-19',
    title: '3 more interactive function diagrams: ISFORMULA, FORMULATEXT, PERCENTILE.INC',
    description:
      "151 functions now have a \"how it works\" diagram. ISFORMULA and FORMULATEXT both look past a cell's displayed value (15) to the real formula behind it (=SUM(B2:B4)) — one confirms it's a formula, the other reveals the formula text itself. PERCENTILE.INC finds 20, the value sitting exactly at the 25th percentile of 10, 20, 30, 40, 50.",
    tags: ['Improvement'],
    href: '/docs/info/isformula',
  },
  {
    date: '2026-12-18',
    title: '3 more interactive function diagrams: DOLLAR, FIXED, NUMBERVALUE',
    description:
      "148 functions now have a \"how it works\" diagram. DOLLAR and FIXED format the exact same number (1234.5) as text — \"$1,234.50\" with a currency symbol, or \"1,234.50\" without one. NUMBERVALUE closes the loop, parsing a European-style string (\"1.234,50\") back into that same 1234.5.",
    tags: ['Improvement'],
    href: '/docs/text/dollar',
  },
  {
    date: '2026-12-18',
    title: '3 more interactive function diagrams: GEOMEAN, CORREL, ADDRESS',
    description:
      "145 functions now have a \"how it works\" diagram. GEOMEAN finds 6 for the pair 4 and 9 — smaller than AVERAGE's 6.5, since it multiplies and roots instead of adding and dividing. CORREL shows a perfect 1.00 correlation between two columns that move in perfect lockstep. ADDRESS turns row 2, column 3 into the plain text \"$C$2\", not a working link to that cell.",
    tags: ['Improvement'],
    href: '/docs/statistical/geomean',
  },
  {
    date: '2026-12-18',
    title: '3 more interactive function diagrams: FACT, PERMUT, COMBIN',
    description:
      "142 functions now have a \"how it works\" diagram. FACT(5) returns 120, the building block PERMUT and COMBIN both divide down from. PERMUT(5, 3) finds 60 ordered arrangements; COMBIN(5, 3) finds 10 unordered groups from the exact same pool, with each page's result note showing the division that connects all three.",
    tags: ['Improvement'],
    href: '/docs/math/fact',
  },
  {
    date: '2026-12-17',
    title: '3 more interactive function diagrams: ROWS, COLUMNS, MODE.SNGL',
    description:
      "139 functions now have a \"how it works\" diagram. ROWS and COLUMNS count the size of a range (3 rows, 4 columns) rather than a position, contrasted directly against the already-shipped ROW and COLUMN. MODE.SNGL reuses RANK.EQ and RANK.AVG's tied-score dataset to find the one value that actually repeats: 92.",
    tags: ['Improvement'],
    href: '/docs/lookup/rows',
  },
  {
    date: '2026-12-14',
    title: '3 more interactive function diagrams: VAR.P, UNICODE, UNICHAR',
    description:
      "136 functions now have a \"how it works\" diagram. VAR.P completes the STDEV/VAR family, dividing the same 5-number dataset by all 5 values (2) instead of 4 (VAR.S's 2.5). UNICODE and UNICHAR extend CODE and CHAR to the full Unicode range, using the character \"你\" to show exactly where CODE and CHAR's 0-255 ANSI limit breaks down.",
    tags: ['Improvement'],
    href: '/docs/statistical/var-p',
  },
  {
    date: '2026-12-14',
    title: '3 more interactive function diagrams: STDEV.P, STDEV.S, VAR.S',
    description:
      "133 functions now have a \"how it works\" diagram. STDEV.P and STDEV.S share the same 5 numbers (1 through 5) to show the real difference between them: STDEV.P divides by all 5 values for a population (1.41), while STDEV.S divides by 4 instead (n-1) for a sample (1.58). VAR.S shows the squared value, 2.5, that STDEV.S takes the square root of to get there.",
    tags: ['Improvement'],
    href: '/docs/statistical/stdev-p',
  },
  {
    date: '2026-12-14',
    title: '3 more interactive function diagrams: LOOKUP, QUOTIENT, CLEAN',
    description:
      "130 functions now have a \"how it works\" diagram. LOOKUP finds the nearest match at or below a target in a sorted list. QUOTIENT reuses MOD's exact 17-and-5 pair, keeping only the whole-number part (3) where MOD keeps the remainder (2). CLEAN strips an invisible line break, with LEN proving it's really gone since the character itself can't be seen either way.",
    tags: ['Improvement'],
    href: '/docs/lookup/lookup',
  },
  {
    date: '2026-12-14',
    title: '3 more interactive function diagrams: RANK.AVG, GCD, LCM',
    description:
      "127 functions now have a \"how it works\" diagram. RANK.AVG reuses the same tied-score list RANK.EQ ranks, showing how a tie splits into an averaged 1.5 instead of RANK.EQ's whole-number 1. GCD and LCM share the identical pair 12 and 18, finding the greatest common divisor (6) and least common multiple (36) on the same two numbers.",
    tags: ['Improvement'],
    href: '/docs/statistical/rank-avg',
  },
  {
    date: '2026-12-14',
    title: '3 more interactive function diagrams: ROW, COLUMN, T',
    description:
      "124 functions now have a \"how it works\" diagram. ROW and COLUMN use the same product list laid out vertically and horizontally, each diagram's note naming the other's mirrored question. T returns the same \"1,234\" text N already shows unchanged, instead of converting it to 0.",
    tags: ['Improvement'],
    href: '/docs/lookup/row',
  },
  {
    date: '2026-12-13',
    title: 'New guide: find or insert a character by its code',
    description:
      "A new guide compares CODE/CHAR (basic ASCII, 1-255) against UNICODE/UNICHAR (the full Unicode range), with a full printable ASCII reference table and the most common Unicode code points (currency symbols, arrows, emoji) in one place. All 4 related function pages now link to it.",
    tags: ['Feature'],
    href: '/docs/guides/find-or-insert-a-character-by-its-code',
  },
  {
    date: '2026-12-13',
    title: '3 more interactive function diagrams: CODE, CHAR, SIGN',
    description:
      "121 functions now have a \"how it works\" diagram. CODE and CHAR are exact reverses of each other — CODE(\"A\") returns 65, and CHAR(65) converts that same number straight back into \"A\", each diagram's result note naming the other. SIGN discards a number's magnitude entirely, returning just 1, -1, or 0 depending on its direction.",
    tags: ['Improvement'],
    href: '/docs/text/code',
  },
  {
    date: '2026-12-13',
    title: '3 more interactive function diagrams: IFERROR, IFNA, FLOOR',
    description:
      "118 functions now have a \"how it works\" diagram. IFERROR catches the same #DIV/0! error ISERROR already shows, returning a fallback value instead of just TRUE. IFNA does the same for #N/A specifically, leaving every other error type to surface normally. FLOOR rounds a number down to the nearest multiple, the mirror image of CEILING's own round-up example.",
    tags: ['Improvement'],
    href: '/docs/logical/iferror',
  },
  {
    date: '2026-12-12',
    title: '3 more interactive function diagrams: ISNONTEXT, TIMEVALUE, WEEKNUM',
    description:
      "115 functions now have a \"how it works\" diagram. ISNONTEXT reuses ISTEXT's own example to show the direct opposite answer on identical data. TIMEVALUE converts a time stored as text into its real serial number, using the same 2:35:52 PM timestamp HOUR, MINUTE, SECOND, and TIME already share. WEEKNUM places a date into its week number of the year.",
    tags: ['Improvement'],
    href: '/docs/info/isnontext',
  },
  {
    date: '2026-12-12',
    title: '3 more interactive function diagrams: TYPE, N, NA',
    description:
      "112 functions now have a \"how it works\" diagram. N reuses VALUE's exact \"1,234\" text example to show the real distinction — VALUE genuinely parses text into 1234, but N follows fixed conversion rules and returns 0 for any text, no matter how numeric it looks. TYPE identifies what kind of value a cell holds as a numeric code. NA deliberately produces #N/A on purpose, the placeholder charts skip instead of plotting as zero.",
    tags: ['Improvement'],
    href: '/docs/info/n',
  },
  {
    date: '2026-12-11',
    title: '3 more interactive function diagrams: TIME, DATEVALUE, DAYS',
    description:
      "109 functions now have a \"how it works\" diagram. TIME assembles 14, 35, and 52 into 2:35:52 PM — the exact reverse of HOUR, MINUTE, and SECOND, which each pull one of those numbers back out. DATEVALUE converts a date stored as text into its real serial number. DAYS counts the days between two dates, with a reminder of its easy-to-miss argument order: end_date comes first, the opposite of DATEDIF.",
    tags: ['Improvement'],
    href: '/docs/date/time',
  },
  {
    date: '2026-12-11',
    title: '3 more interactive function diagrams: XOR, CONCATENATE, REPT',
    description:
      "106 functions now have a \"how it works\" diagram. XOR reuses AND's own example data to show the real distinction — AND and OR both return TRUE on 82/90, but XOR returns FALSE, since an even count of TRUE conditions cancels out. CONCATENATE reuses CONCAT's exact \"Jane\" + \"Smith\" example to show they give the identical result, just with CONCATENATE as the older, backward-compatible version. REPT builds a quick in-cell bar by repeating a character a set number of times.",
    tags: ['Improvement'],
    href: '/docs/logical/xor',
  },
  {
    date: '2026-12-11',
    title: '3 more interactive function diagrams: ISEVEN, ISODD, ISLOGICAL',
    description:
      "103 functions now have a \"how it works\" diagram. ISEVEN and ISODD share the identical input, 7, so you can see directly that they return opposite answers (FALSE and TRUE) on the same cell. ISLOGICAL shows the distinction everyone trips over — a genuine TRUE/FALSE value returns TRUE, but the text \"TRUE\" typed as a string would return FALSE instead.",
    tags: ['Improvement'],
    href: '/docs/info/islogical',
  },
  {
    date: '2026-12-11',
    title: '3 more interactive function diagrams: HOUR, MINUTE, SECOND',
    description:
      "100 functions now have a \"how it works\" diagram. HOUR, MINUTE, and SECOND join YEAR/MONTH/DAY as a complete time-of-day family — all three pull a different piece out of the exact same timestamp, 2:35:52 PM, so you can see at a glance that HOUR returns 14 (always 24-hour), MINUTE returns 35, and SECOND returns 52.",
    tags: ['Improvement'],
    href: '/docs/date/hour',
  },
  {
    date: '2026-12-11',
    title: '3 more interactive function diagrams: POWER, SQRT, PRODUCT',
    description:
      "97 functions now have a \"how it works\" diagram. POWER and SQRT share the same input, 16, so you can see directly that POWER(16, 0.5) and SQRT(16) both land on 4 — a fractional exponent and a dedicated root function doing the identical math. PRODUCT joins the SUM/COUNT/MAX/MIN family on the same shared dataset, multiplying only the numeric cells the same way SUM only adds them.",
    tags: ['Improvement'],
    href: '/docs/math/product',
  },
  {
    date: '2026-12-11',
    title: '3 more interactive function diagrams: ISERROR, ISNA, COUNTBLANK',
    description:
      "94 functions now have a \"how it works\" diagram. ISERROR and ISNA show the real distinction that trips people up — ISERROR catches every error type, while ISNA catches only #N/A. COUNTBLANK joins COUNT and COUNTA on the same shared dataset, and the three results now add up to the full count of cells.",
    tags: ['Improvement'],
    href: '/docs/math/countblank',
  },
  {
    date: '2026-12-10',
    title: '3 more interactive function diagrams: INT, EXACT, MEDIAN',
    description:
      "91 functions now have a \"how it works\" diagram. INT runs on the exact same number TRUNC uses, making the negative-number divergence between the two obvious. EXACT shows why it's the only case-sensitive text comparison in Excel. MEDIAN finds the typical value in a salary list with one huge outlier, barely moving where AVERAGE on the same numbers would swing wildly.",
    tags: ['Improvement'],
    href: '/docs/math/median',
  },
  {
    date: '2026-12-08',
    title: '3 more interactive function diagrams: REPLACE, VALUE, TRUNC',
    description:
      "88 functions now have a \"how it works\" diagram. REPLACE shows why it's the position-based counterpart to SUBSTITUTE — it swaps out whatever sits at a given spot, regardless of content. VALUE turns a text-formatted number back into a real one. TRUNC cuts off a decimal with no rounding at all, contrasting with INT's floor-toward-negative-infinity behavior.",
    tags: ['Improvement'],
    href: '/docs/math/trunc',
  },
  {
    date: '2026-12-08',
    title: '3 more interactive function diagrams: MONTH, DAY, NOW',
    description:
      "85 functions now have a \"how it works\" diagram. MONTH and DAY complete the YEAR/MONTH/DAY date-part family, all three pulling a different piece out of the exact same date. NOW pairs with TODAY — the same zero-argument shape, but returning the time of day too.",
    tags: ['Improvement'],
    href: '/docs/date/now',
  },
  {
    date: '2026-12-07',
    title: '3 more interactive function diagrams: ISNUMBER, ISTEXT, ISBLANK',
    description:
      "82 functions now have a \"how it works\" diagram. This trio of basic type-checking functions — commonly nested inside IF to guard against the wrong kind of value — each shows the exact TRUE case for its own test, with the result note naming what the other scenarios would return instead.",
    tags: ['Improvement'],
    href: '/docs/info/isblank',
  },
  {
    date: '2026-12-07',
    title: '3 more interactive function diagrams: ROUNDUP, ROUNDDOWN, ABS',
    description:
      "79 functions now have a \"how it works\" diagram. ROUNDUP and ROUNDDOWN run on the identical number, making the contrast with ROUND obvious: ROUND looks at the next digit to decide a direction, while these two always round the same way regardless of it. ABS shows a negative number losing its sign entirely.",
    tags: ['Improvement'],
    href: '/docs/math/abs',
  },
  {
    date: '2026-12-06',
    title: '3 more interactive function diagrams: LOWER, FIND, SEARCH',
    description:
      "76 functions now have a \"how it works\" diagram. LOWER completes the case-conversion trio alongside UPPER and PROPER. FIND and SEARCH run the identical lookup on the same text, side by side — FIND returns #VALUE! because it's case-sensitive, while SEARCH finds the match because it isn't.",
    tags: ['Improvement'],
    href: '/docs/text/search',
  },
  {
    date: '2026-12-06',
    title: '3 more interactive function diagrams: MAX, MIN, COUNTA',
    description:
      "73 functions now have a \"how it works\" diagram. MAX and MIN join the same shared dataset SUM, AVERAGE, and COUNT use to find the largest and smallest numeric values. COUNTA contrasts directly with COUNT on the exact same cells — it counts the text value too, returning 4 instead of 3.",
    tags: ['Improvement'],
    href: '/docs/math/counta',
  },
  {
    date: '2026-12-06',
    title: '3 more interactive function diagrams: SUM, AVERAGE, COUNT',
    description:
      "70 functions now have a \"how it works\" diagram. SUM, AVERAGE, and COUNT share one dataset with a text value and a blank cell mixed in, showing exactly which cells each one actually counts toward its result — and why COUNT returns 3, not 5.",
    tags: ['Improvement'],
    href: '/docs/math/count',
  },
  {
    date: '2026-12-06',
    title: '3 more interactive function diagrams: AND, OR, NOT',
    description:
      "67 functions now have a \"how it works\" diagram. AND and OR share the same two test conditions side by side, so the contrast between \"every condition must be true\" and \"only one needs to be\" is easy to see directly. NOT shows a single comparison getting flipped from FALSE to TRUE.",
    tags: ['Improvement'],
    href: '/docs/logical/not',
  },
  {
    date: '2026-12-03',
    title: '3 more interactive function diagrams: UPPER, CEILING, TODAY',
    description:
      "64 functions now have a \"how it works\" diagram. UPPER shows an all-lowercase string getting capitalized letter by letter. CEILING shows a number jumping up to the next multiple of a chosen step, not the nearest one. TODAY shows a formula with no arguments at all, returning whatever the current date is and recalculating automatically every day.",
    tags: ['Improvement'],
    href: '/docs/date/today',
  },
  {
    date: '2026-12-03',
    title: '3 more interactive function diagrams: TRIM, YEAR, TEXT',
    description:
      "61 functions now have a \"how it works\" diagram. TRIM shows stray spaces at the edges and doubled-up spaces in the middle of a string collapsing down to one clean gap. YEAR shows a full date collapsing into just its year. TEXT shows a plain number getting a format code applied, turning it into a formatted string like \"$1,234.50\".",
    tags: ['Improvement'],
    href: '/docs/text/text',
  },
  {
    date: '2026-12-03',
    title: '3 more interactive function diagrams: SMALL, LEN, MOD',
    description:
      "58 functions now have a \"how it works\" diagram. SMALL shows the same tied scores LARGE already uses, this time sorted the other direction to find the 2nd-smallest instead of 2nd-largest. LEN shows a string collapsing into a plain character count. MOD shows a division problem keeping only the leftover remainder.",
    tags: ['Improvement'],
    href: '/docs/math/mod',
  },
  {
    date: '2026-12-03',
    title: '3 more interactive function diagrams: CONCAT, ROUND, RATE',
    description:
      "55 functions now have a \"how it works\" diagram. CONCAT shows text and a literal separator getting glued together with no delimiter argument to configure, unlike TEXTJOIN. ROUND shows the one hidden digit that decides whether a number rounds up or down. RATE completes the financial family, solving backward for the periodic rate behind the same payment stream PV, FV, and NPER all share.",
    tags: ['Improvement'],
    href: '/docs/financial/rate',
  },
  {
    date: '2026-12-02',
    title: '3 more interactive function diagrams: NPER, YEARFRAC, PROPER',
    description:
      "52 functions now have a \"how it works\" diagram. NPER closes the loop on the financial family, confirming the same rate/payment/present-value inputs PV and FV used both mean exactly 24 periods. YEARFRAC shows a date gap collapsing into a decimal fraction of a year instead of a whole count. PROPER shows an all-lowercase string getting title-cased word by word.",
    tags: ['Improvement'],
    href: '/docs/financial/nper',
  },
  {
    date: '2026-12-02',
    title: '3 more interactive function diagrams: RIGHT, WEEKDAY, PV',
    description:
      "49 functions now have a \"how it works\" diagram. RIGHT shows a fixed-length chunk getting pulled off the end of a string, the mirror of LEFT. WEEKDAY shows a date landing on a specific numbered day of the week. PV shows a series of future payments discounting down into a single lump sum today.",
    tags: ['Improvement'],
    href: '/docs/financial/pv',
  },
  {
    date: '2026-12-02',
    title: '3 more interactive function diagrams: LEFT, DATE, IRR',
    description:
      "46 functions now have a \"how it works\" diagram. LEFT shows a fixed-length chunk getting pulled off the start of a string. DATE shows an out-of-range month rolling over into the next year instead of being rejected. IRR shows a 5-period cash-flow stream collapsing into the single rate that makes it break even.",
    tags: ['Improvement'],
    href: '/docs/financial/irr',
  },
  {
    date: '2026-12-01',
    title: '3 more interactive function diagrams: IFS, SUBSTITUTE, FV',
    description:
      "43 functions now have a \"how it works\" diagram. IFS shows a value checked against grade thresholds in order, stopping at the first match. SUBSTITUTE shows a specific occurrence of repeated text getting swapped out while an earlier match stays untouched. FV shows a series of monthly deposits compounding into a single future balance.",
    tags: ['Improvement'],
    href: '/docs/financial/fv',
  },
  {
    date: '2026-12-01',
    title: '3 more interactive function diagrams: TEXTAFTER, EOMONTH, NPV',
    description:
      "40 functions now have a \"how it works\" diagram. TEXTAFTER shows an email address getting cut right after its \"@\", the mirror of TEXTBEFORE. EOMONTH shows a date jumping straight to the last day of a month several months away, ignoring the original day entirely. NPV shows a series of future cash flows getting discounted and summed into a single value.",
    tags: ['Improvement'],
    href: '/docs/financial/npv',
  },
  {
    date: '2026-11-30',
    title: '3 more interactive function diagrams: VSTACK, TEXTBEFORE, DATEDIF',
    description:
      "37 functions now have a \"how it works\" diagram. VSTACK shows two columns of different lengths stacking into one. TEXTBEFORE shows an email address getting cut right before its \"@\". DATEDIF shows a date range collapsing into a single elapsed-year count.",
    tags: ['Improvement'],
    href: '/docs/date/datedif',
  },
  {
    date: '2026-11-30',
    title: '3 more interactive function diagrams: WORKDAY, HSTACK, PMT',
    description:
      "34 functions now have a \"how it works\" diagram. WORKDAY shows a start date stepping forward day by day, skipping weekends and holidays, to land on a working day. HSTACK shows two separate columns getting laid side by side into one combined array. PMT shows a loan's rate, term, and amount collapsing into a single monthly payment.",
    tags: ['Improvement'],
    href: '/docs/financial/pmt',
  },
  {
    date: '2026-11-29',
    title: '3 more interactive function diagrams: MID, EDATE, GROUPBY',
    description:
      "31 functions now have a \"how it works\" diagram. MID shows a chunk of text getting pulled out of the middle of a string. EDATE shows a date landing on the last valid day of a shorter month when a straight calendar shift would overshoot. GROUPBY shows the full PivotTable-style move: 6 raw rows collapsing into 3 grouped totals.",
    tags: ['Improvement'],
    href: '/docs/lookup/groupby',
  },
  {
    date: '2026-11-29',
    title: '3 more interactive function diagrams: SWITCH, NETWORKDAYS, CHOOSE',
    description:
      "28 functions now have a \"how it works\" diagram. SWITCH shows a value checked against a list in order until one matches. NETWORKDAYS shows a date range shrinking as weekends and holidays get excluded from the count. CHOOSE shows one value picked out of a fixed list by its position.",
    tags: ['Improvement'],
    href: '/docs/logical/switch',
  },
  {
    date: '2026-11-28',
    title: '3 more interactive function diagrams: OFFSET, SEQUENCE, TRANSPOSE',
    description:
      "25 functions now have a \"how it works\" diagram. OFFSET shows a reference physically shifting to a new cell. TRANSPOSE shows rows and columns swapping places. SEQUENCE is the first diagram for a function with no input cells at all — it generates a grid purely from the numbers typed into the formula itself.",
    tags: ['Improvement'],
    href: '/docs/lookup/offset',
  },
  {
    date: '2026-11-28',
    title: '3 more interactive function diagrams: RANK.EQ, LARGE, TEXTSPLIT',
    description:
      "The diagram library is now 22 functions deep. RANK.EQ and LARGE share one small tied-scores dataset to show how ties are handled two different ways — sharing a rank vs. not skipping a duplicate when picking the kth-largest. TEXTSPLIT shows a single cell breaking apart into several, the reverse direction from TEXTJOIN's diagram added last round.",
    tags: ['Improvement'],
    href: '/docs/statistical/rank-eq',
  },
  {
    date: '2026-11-27',
    title: '3 more interactive function diagrams: UNIQUE, SORT, TEXTJOIN',
    description:
      "The \"how it works\" diagram library is now 19 functions deep, moving past lookup/aggregation functions into dynamic arrays and text: UNIQUE shows duplicates collapsing into a distinct list, SORT shows a table physically reordering by a chosen column, and TEXTJOIN shows a blank cell getting skipped instead of adding an empty separator.",
    tags: ['Improvement'],
    href: '/docs/arrays/unique',
  },
  {
    date: '2026-11-24',
    title: 'Function, tool, and blog pages now link to each other',
    description:
      "A cross-linking pass across the whole site: all 7 tools now point back to the docs/guides/blog content they relate to, every blog post links to at least one real function or docs page it's grounded in, and — closing the loop the other way — function pages now link out to the comparison posts and tutorials that cover them (SUMIF/SUMIFS, RANK.EQ/RANK.AVG, NPV/IRR, PMT/IPMT/PPMT, and a dozen more). Previously several dozen pages across all three content types existed with zero connection to the others.",
    tags: ['Improvement'],
  },
  {
    date: '2026-11-21',
    title: '3 more interactive function diagrams, and some missing-page fixes',
    description:
      "XMATCH, SUMPRODUCT, and FILTER joined the \"how it works\" diagram library, now 16 functions deep. Also fixed three places where a newly-added page wasn't fully wired in: /templates and 5 of the 7 tool pages were missing from Ctrl+K search, /templates was missing from the sitemap entirely, and longer page titles in social-share images were getting cut off mid-word instead of at a word boundary.",
    tags: ['Improvement'],
  },
  {
    date: '2026-11-19',
    title: 'Templates expanded to 13 files, added to the main nav',
    description:
      "8 more downloadable templates — now one for every Guides page, not just the first 5 — plus a permanent corruption-safety check added to how they're built after an early version shipped with a formula that didn't survive opening in Excel. Templates also moved from a footer-only link into the main navbar, and the homepage's \"Free from day one\" section now actually mentions Guides, Shortcuts, Errors, and Templates instead of none of them.",
    tags: ['Feature'],
    href: '/templates',
  },
  {
    date: '2026-11-16',
    title: 'Downloadable Excel templates',
    description:
      "Five free starter workbooks under a new Templates page, no email required — one matching each of the Pareto chart, waterfall chart, and self-updating dropdown tutorials, a named-ranges starter with workbook- and worksheet-scoped ranges already set up, and 180 rows of practice data for the PivotTable guides. Every formula in them sticks to classic, pre-2007 Excel so they open cleanly on any version — the newer techniques each tutorial covers are explained inline for anyone on Excel 365 who wants to try them live.",
    tags: ['Feature'],
    href: '/templates',
  },
  {
    date: '2026-11-16',
    title: 'Named ranges and PivotTable guides',
    description:
      "Three more how-to guides: using named ranges (creating them, workbook vs. worksheet scope, and the modern spilled-range-operator trick for a range that grows on its own, alongside the classic OFFSET+COUNTA technique for older Excel), grouping dates in a PivotTable (including the real gotcha of grouping by Months without also selecting Years, which silently merges every year's January together), and showing PivotTable values as a percentage of grand, column, row, or parent total.",
    tags: ['Feature'],
    href: '/docs/guides/use-named-ranges',
  },
  {
    date: '2026-11-15',
    title: 'A how-to guides section, organized by task instead of function name',
    description:
      "A new Docs → Guides section for the moment you know what you're trying to do but not which function does it: counting or summing cells on a condition, looking up a value with multiple criteria, removing duplicates, comparing two lists, combining or splitting text, and converting text to numbers. Each guide compares the real competing approaches — COUNTIFS vs. COUNTIF, XLOOKUP's concatenation trick vs. INDEX/MATCH's array formula, UNIQUE vs. the Remove Duplicates command — rather than just restating one function's own page.",
    tags: ['Feature'],
    href: '/docs/guides',
  },
  {
    date: '2026-11-15',
    title: 'A full keyboard shortcuts reference',
    description:
      'Ten pages under Docs → Shortcuts, organized by task — navigation, selection, formatting, editing, formulas, rows/columns/sheets, workbook/file actions, filtering/sorting, every function key, and PivotTables — with Windows and Mac side by side throughout, pulled directly from a full pass over keyboard shortcuts in Excel.',
    tags: ['Feature'],
    href: '/docs/shortcuts',
  },
  {
    date: '2026-11-15',
    title: 'The errors reference is now complete, in both directions',
    description:
      'Added the last three error codes — #FIELD!, #BUSY!, and #UNKNOWN! — after first building a FIELDVALUE function page to ground #FIELD! in something real, and adding the #BUSY!/#UNKNOWN! behaviors RTD and STOCKHISTORY already have. That brings every documented Excel error code to 14 of 14. Separately, 37 of the highest-traffic function pages (VLOOKUP, FILTER, SQRT, and more) now link back to their matching error page, so the reference works from either direction instead of only error-to-function.',
    tags: ['Milestone', 'New functions'],
    href: '/docs/errors',
  },
  {
    date: '2026-11-15',
    title: 'A third annotated-diagram tutorial: a dynamic dropdown',
    description:
      "A self-updating dropdown list, built from UNIQUE and SORT feeding a Data Validation list through the spill (#) operator — the third tutorial in this format, and the first one that's a plain HTML/flexbox diagram instead of an SVG chart.",
    tags: ['Feature'],
    href: '/blog/dynamic-self-updating-dropdown-in-excel',
  },
  {
    date: '2026-11-15',
    title: 'Four more error codes: #NULL!, #CALC!, #CONNECT!, and #BLOCKED!',
    description:
      'Expanding the errors reference from 7 to 11 pages — the intersection-operator mix-up behind #NULL!, the empty dynamic-array/un-called-LAMBDA cases behind #CALC!, the live-connectivity failures behind #CONNECT! (TRANSLATE, DETECTLANGUAGE, IMAGE), and the security/privacy blocks behind #BLOCKED!.',
    tags: ['Feature'],
    href: '/docs/errors',
  },
  {
    date: '2026-11-13',
    title: 'Every homepage section now actually fills its own width',
    description:
      "Found while investigating a visual report that one section looked narrower than its neighbors: a layout bug where a section's max-width cap wasn't being reliably filled, letting it shrink-wrap to its content's natural width instead. Affected three sections to different degrees (one was rendering at 744px against a 1152px cap) — fixed across every homepage section, not just the one that was visibly off.",
    tags: ['Improvement'],
    href: '/',
  },
  {
    date: '2026-11-13',
    title: 'An errors reference, indexed by the error itself',
    description:
      "Seven new pages under Docs → Errors — #REF!, #VALUE!, #NAME?, #N/A, #DIV/0!, #NUM!, and #SPILL! — for starting from what's actually in the cell rather than needing to already know which function caused it. Each one explains what the error means, the real ways it happens (grounded in the function pages that already documented them — SQRT's negative input, RATE/IRR's convergence failures, FILTER/SORT's blocked spill ranges, and more), how to fix it, and how it differs from the errors people most often confuse it with.",
    tags: ['Feature'],
    href: '/docs/errors',
  },
  {
    date: '2026-11-13',
    title: 'Two interactive diagram tutorials: Pareto and waterfall charts',
    description:
      'A new tutorial format — a real, computed SVG chart with numbered callouts walking through how it works, not a static screenshot. The Pareto chart tutorial covers the 80/20 cutoff and a RANK.EQ tie-break using SORT and SCAN; the waterfall chart tutorial covers the native Excel 2016+ chart type plus the manual stacked-column technique, and the trap of computing the ending bar from its own deltas instead of an independently verified number.',
    tags: ['Feature'],
    href: '/blog/build-a-pareto-chart-in-excel',
  },
  {
    date: '2026-11-12',
    title: '112 function pages linked from their own category page',
    description:
      "Found via an audit, not a bug report: 112 real, live function pages across 6 categories — 86 of them in Statistical alone — were reachable by sidebar, search, or direct link, but never added to their category page's own list of functions. Fixed across Database, Financial, Info, Logical, Lookup, and Statistical.",
    tags: ['Improvement'],
  },
  {
    date: '2026-11-12',
    title: 'JIS, EUROCONVERT, CALL, and REGISTER.ID',
    description:
      "A full sweep against Microsoft's complete alphabetical function list — rather than checking category by category, which can miss things — turned up four last genuinely niche gaps. JIS is an older, narrower-platform synonym of the already-documented DBCS. EUROCONVERT converts between euros and the legacy EU currencies at their fixed adoption rates, behind the Euro Currency Tools add-in. CALL and REGISTER.ID are Excel 4.0 macro-sheet-era functions for calling DLL procedures directly from a formula — CALL in particular only works on a legacy XLM macro sheet, not an ordinary worksheet, which its page says plainly up front.",
    tags: ['New functions'],
  },
  {
    date: '2026-11-11',
    title: 'A "Free from day one" section, with an animated LED display',
    description:
      'The homepage now states plainly what costs nothing — every doc page and all 5 generators, no account required — next to a hand-built dot-matrix display that cycles through the function count, generator count, and category count. Inspired by similar sections on other sites, it has a glow halo that fades outward from the lit number and a spotlight that follows the cursor, tuned for real contrast against a mostly-dark backdrop rather than one uniform field of dots.',
    tags: ['Feature'],
  },
  {
    date: '2026-11-08',
    title: 'A diagram for IF — probably the single most-visited page on the site',
    description:
      'The whole SUMIFS/COUNTIFS/lookup diagram family was built out, but plain IF never got one. It now has the same visual walkthrough showing exactly which cell a TRUE or FALSE result pulls from.',
    tags: ['Improvement'],
  },
  {
    date: '2026-11-07',
    title: 'Percent of Total in Excel, Without a PivotTable',
    description:
      "A new blog post ties PERCENTOF, GROUPBY, and PIVOTBY together against the manual SUM/SUM pattern they replace — including PIVOTBY's relative_to argument, which controls what each cell's percentage is actually measured against.",
    tags: ['Feature'],
  },
  {
    date: '2026-11-07',
    title: 'A "Five tools" section on the homepage',
    description:
      'The homepage gives Ask AI and Quick Fix each a full dedicated section, but the deterministic generators — Number Format Builder, Conditional Format Builder, Data Validation Builder, VLOOKUP Converter, Large File Viewer — had no homepage presence at all, only the Tools nav dropdown. They now get their own section too.',
    tags: ['Feature'],
  },
  {
    date: '2026-11-06',
    title: 'PERCENTOF, DETECTLANGUAGE, and TRANSLATE',
    description:
      "A periodic freshness check against Microsoft's current function lists turned up three genuine gaps. PERCENTOF is shorthand for SUM(data_subset)/SUM(data_all), built specifically to drop into GROUPBY and PIVOTBY's function argument for a \"% of total\" column. DETECTLANGUAGE and TRANSLATE are both service-backed — they call Microsoft Translator directly from a formula, rather than looking anything up locally.",
    tags: ['New functions'],
  },
  {
    date: '2026-11-06',
    title: 'VLOOKUP → XLOOKUP Converter',
    description:
      "A new tool that parses an actual pasted VLOOKUP formula — not just clean form inputs — and returns the exact XLOOKUP and INDEX/MATCH equivalents. Correctly handles the gotcha where an omitted range_lookup defaults to an approximate match, and gives a clear error instead of a wrong answer on a named range or Table reference it can't safely resolve.",
    tags: ['Feature'],
  },
  {
    date: '2026-11-05',
    title: 'A homepage OG image, and a real bug fix across every OG image on the site',
    description:
      'The homepage now has its own branded social-share image. While building it, found and fixed a genuine bug affecting every OG image already live — docs pages and blog posts both — where a long enough title and description would overlap the footer instead of wrapping or truncating cleanly.',
    tags: ['Improvement', 'Feature'],
  },
  {
    date: '2026-11-05',
    title: 'Data Validation Builder, and a redesigned Tools menu',
    description:
      "A fourth deterministic tool generates copy-paste-ready Data Validation rules — dropdown lists, dependent dropdowns, whole number and decimal limits, date ranges, text length limits, and duplicate prevention. The Tools dropdown in the main nav was also redesigned into grouped sections, with the AI Formula Builder called out on its own rather than blending in with the deterministic generators.",
    tags: ['Feature', 'Improvement'],
  },
  {
    date: '2026-11-04',
    title: 'A Tools dropdown replaces the single Formula Builder nav link',
    description:
      'The main nav and the docs nav both now show every tool on the site, not just the Formula Builder, in a proper dropdown menu instead of one hardcoded link.',
    tags: ['Improvement'],
  },
  {
    date: '2026-11-03',
    title: 'Conditional Format Formula Builder',
    description:
      'A third deterministic tool builds ready-to-paste Conditional Formatting formulas across 14 rule types — duplicates, blanks, above/below average, top/bottom N, overdue and due-soon dates, weekends, alternating rows, and more — without needing to remember the exact formula syntax each one requires.',
    tags: ['Feature'],
  },
  {
    date: '2026-11-02',
    title: 'Number Format Code Builder',
    description:
      "A new tool builds custom number format codes — currency, percentage, accounting, K/M scaling, and custom negative/zero styles — with a live preview against real numbers, instead of needing to memorize Excel's format-code syntax.",
    tags: ['Feature'],
  },
  {
    date: '2026-11-02',
    title: '8 more conditional-aggregation diagrams',
    description:
      "SUMIFS, COUNTIFS, AVERAGEIFS, SUMIF, COUNTIF, AVERAGEIF, MAXIFS, and MINIFS all get the same visual \"how it works\" diagram IF and IFS already had, reusing one shared sales dataset across the whole family so every page in it reads consistently.",
    tags: ['Improvement'],
  },
  {
    date: '2026-11-01',
    title: 'Real OG images for blog posts',
    description:
      'Every blog post now generates its own branded social-share image from its own title and description, instead of every post sharing one generic image site-wide.',
    tags: ['Feature'],
  },
  {
    date: '2026-11-01',
    title: 'Working "365 exclusive" and "Deprecated" filters on the Functions page',
    description:
      "Both filter pills existed before with no real data behind them. They now work for real, built on the just-completed Compatibility audit — 29 of the site's functions are 365-only.",
    tags: ['Feature'],
  },
  {
    date: '2026-10-31',
    title: 'An RSS feed for the blog',
    description: '/blog/rss.xml lets readers subscribe with any feed reader instead of having to check back manually.',
    tags: ['Feature'],
  },
  {
    date: '2026-10-30',
    title: 'The Date category is complete: DAYS, DAYS360, and ISOWEEKNUM',
    description:
      "A gap-check against Microsoft's full 25-function Date and Time category closes out with just three functions missing. DAYS is a readable, text-date-friendly wrapper around ordinary date subtraction. DAYS360 counts days on a 360-day-year, 30-day-month accounting convention used in bond and amortization schedules, with separate U.S. (NASD) and European rules for day-31 dates. ISOWEEKNUM returns the ISO 8601 standard week number — Monday-started weeks, with week 1 defined by the year's first Thursday — distinct from WEEKNUM's more configurable, non-standard numbering.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-30',
    title: 'The Math category is complete: 29 new functions, from EXP to RANDARRAY',
    description:
      "A gap-check against Microsoft's full 80-function Math and Trigonometry category closes out across five rounds. EXP, LN, LOG, and LOG10 filled the logarithm gap. CEILING.MATH, FLOOR.MATH, CEILING.PRECISE, FLOOR.PRECISE, ISO.CEILING, MROUND, and QUOTIENT round out the rounding-variant family alongside the existing CEILING/FLOOR/ROUND/TRUNC. ARABIC, ROMAN, BASE, DECIMAL, COMBINA, FACTDOUBLE, and MULTINOMIAL cover number-base conversion and combinatorics. MDETERM, MINVERSE, MMULT, and MUNIT bring in matrix algebra. SUMSQ, SUMX2MY2, SUMX2PY2, SUMXMY2, SQRTPI, SERIESSUM, and RANDARRAY close it out. Along the way, nine existing pages — AGGREGATE, COMBIN, FACT, GCD, LCM, PI, PRODUCT, RAND, and RANDBETWEEN — were found to have no card on the category index page, and got linked in.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-30',
    title: 'The Text category is complete: 21 new functions, from CHAR to PHONETIC',
    description:
      "A gap-check against Microsoft's full 44-function Text category closes out across three rounds. CHAR, CODE, UNICHAR, UNICODE, REPT, T, DOLLAR, FIXED, ARRAYTOTEXT, and VALUETOTEXT opened the project. FINDB, LEFTB, LENB, MIDB, REPLACEB, RIGHTB, and SEARCHB — the double-byte character set (DBCS) counterparts of FIND/LEFT/LEN/MID/REPLACE/RIGHT/SEARCH — are all marked deprecated in Microsoft's current documentation, so their behavior was sourced from Microsoft's VBA reference instead. ASC, DBCS, BAHTTEXT, and PHONETIC round it out: full-width/half-width character conversion, Thai currency text, and furigana extraction for Japanese, Chinese, and Korean locales.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-29',
    title: 'The Financial category is complete: 33 new functions across 5 rounds, from ACCRINTM to VDB',
    description:
      "The biggest gap-check on this site closes out: bond-pricing and depreciation math checked against Microsoft's full Financial reference. DOLLARDE/DOLLARFR, FVSCHEDULE, ISPMT, PDURATION, and RRI opened the project, followed by the TBILLPRICE/TBILLYIELD/TBILLEQ Treasury-bill family and the AMORDEGRC/AMORLINC/VDB depreciation functions. The bulk of the work was bond pricing: ACCRINTM, DISC, INTRATE, RECEIVED, PRICEDISC, YIELDDISC, PRICEMAT, YIELDMAT, PRICE, DURATION, and MDURATION handle discount, maturity, and coupon-paying securities; COUPDAYBS, COUPDAYS, COUPDAYSNC, COUPNCD, COUPNUM, and COUPPCD expose the coupon-date mechanics those functions rely on internally; and ODDFPRICE, ODDFYIELD, ODDLPRICE, and ODDLYIELD round it out for bonds with an irregular first or last coupon period. Every formula was independently reconstructed and numerically verified against Microsoft's own documented examples before being written up — several (AMORDEGRC, PRICE, the odd-period functions) had no formula text published at all, only final results to check against.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-28',
    title: 'The Lookup category is complete: AREAS, EXPAND, GROUPBY, PIVOTBY, IMAGE, and 5 more',
    description:
      "Ten functions across two rounds close out a fresh gap-check against Microsoft's own category listing. AREAS, EXPAND, FORMULATEXT, WRAPCOLS, WRAPROWS, and TRIMRANGE handle references and array reshaping. GROUPBY and PIVOTBY bring one- and two-dimensional PivotTable-style aggregation directly into a formula. IMAGE embeds a web image as a genuine cell value instead of a floating picture. RTD and STOCKHISTORY round it out as this site's two live-external-data lookup functions — real-time via an installed add-in, or historical stock prices built in.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-27',
    title: 'TRUE, FALSE, and 9 more — closing the Logical and Info category gaps',
    description:
      "TRUE and FALSE round out the Logical category — both take no arguments and exist mainly for compatibility with other spreadsheet programs. The Info category gets ISERR, ISNONTEXT, ISREF, N, ERROR.TYPE, SHEET, SHEETS, and INFO; ISOMITTED (for optional LAMBDA parameters) is filed under Custom Functions instead, alongside LAMBDA itself. SHEET, SHEETS, and INFO depend on the live workbook or OS, so their pages skip the usual interactive example.",
    tags: ['New functions'],
  },
  {
    date: '2026-10-26',
    title: '23 trigonometric functions, from SIN to ACOTH — the Math category finally has trig',
    description:
      "A fresh audit against Microsoft's own function-category listing found the Math category had zero trig functions despite 389 functions already live. Fixed in one push: the three core functions (SIN, COS, TAN) and their inverses (ASIN, ACOS, ATAN, ATAN2); the hyperbolic family (SINH, COSH, TANH) and their inverses (ASINH, ACOSH, ATANH); the three reciprocal functions (COT, CSC, SEC) and their hyperbolic counterparts (COTH, CSCH, SECH) plus COT's own inverse (ACOT, ACOTH); and the DEGREES/RADIANS conversions every one of them leans on. Every page calls out the radians-vs-degrees trap explicitly, and the hyperbolic pages flag the opposite mistake — they take a plain number, not an angle, so there's nothing to convert at all.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-25',
    title: 'COVAR, HYPGEOMDIST, PERCENTRANK, and QUARTILE — the Compatibility category is complete',
    description:
      "The final round of a 13-round project that started 2026-10-04 and covers all 33 pre-2010 Excel function names, each mapped to its modern replacement with the exact argument differences spelled out. Several aren't pure renames: NORMSDIST, NEGBINOMDIST, BETADIST, LOGNORMDIST, and HYPGEOMDIST are each missing a required argument their replacement added; TDIST splits across two different modern functions depending on its tails argument; TINV and CONFIDENCE map to the .2T/.NORM variant specifically rather than the same-named modern function.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-10-19',
    title: 'A new Compatibility category: 15 pre-2010 function names, each mapped to its modern replacement',
    description:
      "BETADIST, BETAINV, BINOMDIST, CHIDIST, CHIINV, CHITEST, CRITBINOM, FDIST, FINV, FTEST, NEGBINOMDIST, NORMDIST, NORMINV, NORMSDIST, and NORMSINV — the old names Excel renamed in 2010 and later, kept working for old workbooks but superseded by clearer modern equivalents. Several aren't pure renames: NORMSDIST, NEGBINOMDIST, and BETADIST are each missing a required argument their replacement added, and CHIDIST/CHIINV/FDIST/FINV map to the right-tailed .RT variant specifically, not the same-named modern function.",
    tags: ['New functions'],
  },
  {
    date: '2026-10-11',
    title: 'The site runs on a lighter, faster architecture',
    description:
      "Every page now serves as a static file straight from Cloudflare's edge instead of round-tripping through a server on every request — noticeably faster page loads across the board. The AI tools, search, feedback, and billing all work exactly the same as before.",
    tags: ['Improvement'],
  },
  {
    date: '2026-10-03',
    title: '42 more Engineering functions — bit operations, complex numbers, Bessel functions, error functions, DELTA, GESTEP, and CONVERT — the Engineering+Cube audit is complete',
    description:
      "Six more rounds closing out the 8-round project that started with Cube: BITAND/BITOR/BITXOR/BITLSHIFT/BITRSHIFT; the full 26-function complex-number family (COMPLEX, IMREAL/IMAGINARY/IMABS/IMARGUMENT/IMCONJUGATE, IMSUM/IMSUB/IMPRODUCT/IMDIV, and all 16 trig/hyperbolic/exp/log/power variants); BESSELJ/BESSELI/BESSELK/BESSELY; ERF/ERF.PRECISE/ERFC/ERFC.PRECISE; and DELTA, GESTEP, and CONVERT. Along the way: a from-scratch Bessel implementation needed to Richardson-extrapolate a removable 0/0 singularity, catching a likely typo in Microsoft's own BESSELJ documentation in the process, and a real divergence between Microsoft's VBA reference docs and actual cell-formula behavior for negative ERF inputs.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-09-24',
    title: 'A new Engineering category: all 12 number-base conversion functions',
    description:
      "BIN2DEC, BIN2HEX, BIN2OCT, DEC2BIN, DEC2HEX, DEC2OCT, HEX2BIN, HEX2DEC, HEX2OCT, OCT2BIN, OCT2DEC, and OCT2HEX — every combination for converting between binary, decimal, hexadecimal, and octal. Each page's Try It shares one verified number across all four bases, including how two's-complement notation represents a negative value differently in each one.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-23',
    title: 'A new Cube category: CUBEMEMBER, CUBEVALUE, CUBEMEMBERPROPERTY, CUBESET, CUBESETCOUNT, CUBERANKEDMEMBER, and CUBEKPIMEMBER',
    description:
      "The first round of a fresh gap-check covering Engineering and Cube functions, the last two categories never previously audited. Cube functions pull members, sets, and aggregated values straight out of a live OLAP connection — CUBEVALUE returns a number, CUBESET builds a reusable collection on the server, and CUBERANKEDMEMBER pulls a specific ranked item out of one.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-16',
    title: 'FORECAST.ETS, FORECAST.ETS.SEASONALITY, FORECAST.ETS.STAT, and FORECAST.ETS.CONFINT — the Statistical audit is complete',
    description:
      "The final round of a 9-round project that started three weeks ago and added over 90 Statistical functions. FORECAST.ETS models genuine seasonal patterns (not just a straight-line trend) using exponential smoothing, SEASONALITY detects the repeating cycle length automatically, STAT reports the fitted model's own accuracy, and CONFINT bounds the forecast with a confidence interval.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-09-15',
    title: 'BETA.DIST, BETA.INV, GAMMA, GAMMA.DIST, GAMMA.INV, GAMMALN, GAMMALN.PRECISE, GAUSS, LOGNORM.DIST, LOGNORM.INV, WEIBULL.DIST, EXPON.DIST, FISHER, FISHERINV, PHI, and PROB',
    description:
      "Round 8 of the Statistical audit — 16 functions, the largest batch yet, covering the continuous distributions and the gamma-function building blocks underneath them. GAMMA.DIST models claim sizes and waiting times, BETA.DIST models a probability itself as an uncertain quantity, WEIBULL.DIST is the standard reliability-engineering model, and FISHER/FISHERINV let a correlation coefficient be tested and averaged with ordinary normal statistics.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-15',
    title: 'BINOM.DIST, BINOM.DIST.RANGE, BINOM.INV, POISSON.DIST, HYPGEOM.DIST, and NEGBINOM.DIST',
    description:
      "Round 7 of the Statistical audit — the discrete distributions. BINOM.DIST counts successes across a fixed number of trials, POISSON.DIST counts events at a known average rate with no upper limit, HYPGEOM.DIST handles sampling without replacement (where BINOM.DIST would give the wrong answer), and NEGBINOM.DIST flips the question around to count failures before a target number of successes.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-14',
    title: 'CHISQ.DIST, CHISQ.DIST.RT, CHISQ.INV, CHISQ.INV.RT, F.DIST, F.DIST.RT, F.INV, and F.INV.RT',
    description:
      "Round 6 of the Statistical audit — the chi-square and F distribution families that CHISQ.TEST and F.TEST build on internally. Each family threads one shared scenario through its left-tailed, right-tailed, and inverse variants, so it's easy to see exactly how a 0.05 significance level and a 9.4877 critical value are the same fact stated two ways.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-14',
    title: 'T.DIST, T.DIST.RT, T.DIST.2T, T.INV, and T.INV.2T',
    description:
      "Round 5 of the Statistical audit — the T-distribution family. All five pages follow the same t-statistic (12 degrees of freedom) across left-tailed, right-tailed, and two-tailed variants and their inverses, so it's easy to see exactly how T.DIST.2T's 0.0687 is just double T.DIST.RT's 0.0343 on the identical input.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-13',
    title: 'T.TEST, Z.TEST, F.TEST, and CHISQ.TEST',
    description:
      "Round 4 of the Statistical audit — the core hypothesis-testing functions. T.TEST's type argument picks between paired, equal-variance, and unequal-variance (Welch's) comparisons on the same two samples; F.TEST checks whether that variance assumption is reasonable in the first place; CHISQ.TEST tests observed counts against an expected distribution.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-12',
    title: 'QUARTILE.EXC, PERCENTRANK.EXC, CONFIDENCE.T, PERMUT, PERMUTATIONA, FREQUENCY, and all 7 "A" variants',
    description:
      "Round 3 of the Statistical audit. FREQUENCY spills a histogram's bin counts from one formula; AVERAGEA, MAXA, MINA, VARA, VARPA, STDEVA, and STDEVPA all count text as 0 and TRUE/FALSE as 1/0 instead of ignoring them like their plain counterparts do.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-11',
    title: 'TREND, GROWTH, LINEST, LOGEST, RSQ, STEYX, COVARIANCE.P, COVARIANCE.S, and FORECAST.LINEAR',
    description:
      "Round 2 of the Statistical audit — the regression and forecasting family. TREND and GROWTH predict several values at once instead of one at a time; LINEST and LOGEST return a regression's own coefficients directly; RSQ and STEYX describe how good a fit actually is.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-10',
    title: 'NORM.DIST, NORM.INV, NORM.S.DIST, NORM.S.INV, STANDARDIZE, AVEDEV, DEVSQ, SKEW, SKEW.P, and KURT',
    description:
      "The first round of a fresh, broader Statistical audit against Microsoft's own function reference — the normal distribution family, plus the shape statistics (skewness, kurtosis) that describe how a dataset deviates from it. More rounds covering the remaining distribution and hypothesis-testing functions are on the way.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-10',
    title: 'DB, DDB, SYD, CUMIPMT, CUMPRINC, MIRR, EFFECT, and NOMINAL — our full function gap-check is now closed',
    description:
      "Eight Financial functions closing out the last category from our original coverage audit. DB, DDB, and SYD (three depreciation methods) share the same $50,000 asset so their schedules are directly comparable — SYD lands exactly on the $5,000 salvage value after 10 years; DDB, by design, doesn't quite get there.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-10',
    title: 'RAND, RANDBETWEEN, PI, COMBIN, FACT, PRODUCT, GCD, and LCM — Math is now fully covered',
    description:
      "The last 8 functions from our original Math gap-check, closing out the category entirely. FACT's page walks right up to Excel's own numeric ceiling (171! is the first factorial that overflows), and PRODUCT's Try it shows how compounding multipliers, not just adding them, changes the outcome.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-09',
    title: 'TRANSPOSE, HYPERLINK, ADDRESS, GETPIVOTDATA, XOR, TYPE, ISEVEN, ISODD, and CELL',
    description:
      "Nine functions across Lookup, Logical, and Info closing another audited gap — TRANSPOSE in particular was a surprising one to be missing given how common it is. XOR's Try it deliberately shows a three-TRUE scenario, since its odd-count rule only becomes visible past two arguments. CELL comes with a full info_type reference table alongside a live example.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-06',
    title: 'All 12 Database functions — DAVERAGE, DMAX, DMIN, DCOUNTA, DPRODUCT, DVAR, DVARP, DSTDEV, and DSTDEVP',
    description:
      "Nine more D-functions closing out the Database category, which previously only covered DSUM, DCOUNT, and DGET. DVAR/DSTDEV vs. DVARP/DSTDEVP get a real worked example showing exactly when to use which: the same dataset that errors with #DIV/0! under the sample-based pair resolves cleanly to 0 under the population-based one.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-05',
    title: 'GEOMEAN, HARMEAN, TRIMMEAN, FORECAST, SLOPE, INTERCEPT, CORREL, PEARSON, PERCENTRANK.INC, QUARTILE.INC, CONFIDENCE.NORM, and AGGREGATE',
    description:
      "Twelve Statistical and Math functions closing another audited gap — the site covered STDEV, VAR, MEDIAN, and RANK, but had nothing for the correlation/regression family (SLOPE, INTERCEPT, FORECAST, CORREL, PEARSON) or the alternate-average functions (GEOMEAN, HARMEAN, TRIMMEAN). AGGREGATE rounds it out as the one function that can run 19 different calculations with built-in error and hidden-row handling.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-04',
    title: 'A category tab bar across the top of the docs',
    description:
      "Lookup & Logical, Math & Statistics, Text & Date, Financial & Database, and Arrays/VBA/Custom Functions are now one click away at the top of every docs page, alongside the full category tree in the sidebar and the same Functions/Blog/Formula Builder/Pricing links every other page has.",
    tags: ['Improvement'],
  },
  {
    date: '2026-09-03',
    title: 'A proper header for the docs sidebar, and a fixed collapse button',
    description:
      "The sidebar now has its own \"Docs\" title and a pinned Docs Home link above the category tree, plus fixed a real bug: collapsing the sidebar could hide the whole thing with no visible way to bring it back. It now collapses to a slim icon rail that reliably expands again.",
    tags: ['Improvement'],
  },
  {
    date: '2026-09-03',
    title: 'GitHub, search, and a theme toggle in the docs navbar',
    description:
      "The new docs navbar now carries the same GitHub link, Ctrl+K search, and light/dark toggle every other page has.",
    tags: ['Improvement'],
  },
  {
    date: '2026-09-03',
    title: 'A persistent navbar on docs pages',
    description:
      "Functions, Blog, Formula Builder, and Pricing are now always one click away while reading a function page, instead of being tucked into a scrollable sidebar list — the same navigation every other page on the site already had.",
    tags: ['Improvement'],
  },
  {
    date: '2026-09-03',
    title: 'Fixed Try it on YEAR, MONTH, DAY, and WEEKDAY',
    description:
      "These four pages' interactive examples were silently showing #N/A regardless of what you tried — a case-sensitivity bug in the shared widget that only affected pages using capitalized example values like \"January 15, 2027\". Fixed at the component level, so every page's example now works regardless of how its sample values are capitalized.",
    tags: ['Improvement'],
  },
  {
    date: '2026-09-03',
    title: 'HOUR, MINUTE, SECOND, TIME, DATEVALUE, TIMEVALUE, YEARFRAC, and WEEKNUM',
    description:
      "Eight new Date functions closing a real gap — the site had YEAR/MONTH/DAY but no time-of-day equivalents, and no way to convert date- or time-looking text into real values. YEARFRAC also picks up the same day-count basis convention used by ACCRINT and YIELD.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-03',
    title: 'ABS, INT, MOD, POWER, SQRT, TRUNC, EVEN, ODD, and SIGN',
    description:
      "Nine basic Math functions that were missing entirely — found by auditing our full coverage against Microsoft's own function list. ABS and SQRT in particular are everyday-arithmetic staples; INT and TRUNC finally get their own pages explaining exactly where they disagree on negative numbers.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-02',
    title: '"Ask AI about this" on every Try it example',
    description:
      "Every interactive Try it widget now has a one-click button that opens Ask AI pre-filled with the exact formula and result you were just looking at — not just the bare syntax, but what it actually returned.",
    tags: ['Feature'],
  },
  {
    date: '2026-09-02',
    title: 'A footer on every blog post',
    description:
      'Individual blog posts now end with the same footer every other page has, instead of stopping abruptly after the FAQ section.',
    tags: ['Improvement'],
  },
  {
    date: '2026-09-02',
    title: '4 new blog posts',
    description:
      "PMT vs IPMT vs PPMT, NPV vs IRR, RANK.EQ vs RANK.AVG, and ISNA vs ISERROR — four \"these look alike but aren't\" articles, each tied to a category that reached full Try it coverage this week.",
    tags: ['Feature'],
  },
  {
    date: '2026-09-02',
    title: 'ACCRINT and YIELD',
    description:
      "Two bond-math functions round out Financial to 14 pages: ACCRINT calculates the interest accrued on a bond between its issue date and settlement, and YIELD solves for a bond's annualized return from its market price, coupon rate, and time to maturity.",
    tags: ['New functions'],
  },
  {
    date: '2026-09-01',
    title: 'A Playground page — every interactive example in one place',
    description:
      "A new page collects 18 of the site's best Try it examples in one browsable hub, grouped by category, each one naming the exact thing to change and what to watch happen — not just a generic \"try it live\" label.",
    tags: ['Feature'],
  },
  {
    date: '2026-09-01',
    title: 'Interactive Try it examples for every Statistical function',
    description:
      "RANK, PERCENTILE, MODE, STDEV, VAR, and their modern .EQ/.AVG/.INC/.EXC/.SNGL/.MULT/.S/.P variants — all 15 Statistical functions now have a live, editable example, including one that reproduces PERCENTILE.EXC's own #NUM! boundary case on demand.",
    tags: ['Feature', 'Milestone'],
  },
  {
    date: '2026-09-01',
    title: 'Interactive Try it examples for every Info function',
    description:
      'ISBLANK, ISERROR, ISFORMULA, ISLOGICAL, ISNA, ISNUMBER, ISTEXT, and NA all have a live example now — including one that shows NA() breaking a SUM while a real 0 or blank cell doesn\'t.',
    tags: ['Feature', 'Milestone'],
  },
  {
    date: '2026-08-31',
    title: 'Interactive examples complete the Financial category',
    description:
      'IPMT, PPMT, NPV, IRR, XNPV, and XIRR now have live Try it widgets — some showing an actual amortization row, others a full cash-flow-to-present-value breakdown — bringing all 12 Financial functions to a working, editable example.',
    tags: ['Feature', 'Milestone'],
  },
  {
    date: '2026-08-31',
    title: 'A real amortization schedule on PMT and SLN, and matching rows on the Database functions',
    description:
      "PMT and SLN's Try it examples now show an actual multi-month schedule that changes with the selected loan term or asset life, and DSUM/DCOUNT/DGET highlight exactly which rows of a small dataset match the chosen criteria.",
    tags: ['Feature'],
  },
  {
    date: '2026-08-30',
    title: 'A sparkle icon that pre-fills Ask AI with the formula on screen',
    description:
      "Every Excel formula code block now has a small icon that opens Ask AI with a starter question about that exact formula already typed in, so asking about a formula doesn't mean retyping it first.",
    tags: ['Feature'],
  },
  {
    date: '2026-08-30',
    title: 'Try it grids for ROWS, COLUMNS, and OFFSET',
    description:
      "The live spreadsheet grid that debuted on ROW now covers its closest relatives too, including OFFSET's numeric row-shift mapped onto a highlighted cell in the grid.",
    tags: ['Feature'],
  },
  {
    date: '2026-08-29',
    title: 'A live spreadsheet grid, and clickable example buttons, on Try it widgets',
    description:
      "ROW's example now shows an actual mini spreadsheet with the referenced cell highlighted live, and every Try it widget across the site got clickable example buttons instead of requiring the value to be typed by hand.",
    tags: ['Feature', 'Milestone'],
  },
  {
    date: '2026-08-29',
    title: 'The last 7 Lookup functions get an interactive example',
    description:
      'ROW, ROWS, COLUMN, COLUMNS, INDIRECT, LOOKUP, and OFFSET now have a Try it widget, completing all 14 Lookup functions.',
    tags: ['Milestone'],
  },
  {
    date: '2026-08-29',
    title: 'Terms of Service, About, and Contact pages',
    description:
      "Three pages that didn't exist before — what xlsdocs.com is and how it stays accurate, the terms governing use of the site, and a real way to reach out with a question or bug report.",
    tags: ['Feature'],
  },
  {
    date: '2026-08-29',
    title: 'A redesigned footer, and a sticky table of contents on Terms and Privacy',
    description:
      "The footer's 11 links are now grouped into Product, Resources, and Company columns instead of one flat wrapping row, and Terms/Privacy both got a Clerk-style sticky \"On this page\" sidebar for jumping between sections.",
    tags: ['Improvement'],
  },
  {
    date: '2026-08-29',
    title: 'This site talks to AI agents directly',
    description:
      'A new homepage section explains /llms.txt and /llms-full.txt — every page on the site is published as clean, structured Markdown that AI tools can fetch directly, not just HTML for humans to read.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-29',
    title: 'REGEXTEST, REGEXEXTRACT, and REGEXREPLACE',
    description:
      "Excel's native regex functions join the Text category — REGEXTEST checks whether a pattern matches, REGEXEXTRACT pulls out matching text (or specific capturing groups), and REGEXREPLACE can reorder text using those groups, not just swap it out. Rolling out to Microsoft 365 only for now — older perpetual versions return #NAME?.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-29',
    title: 'Web functions: WEBSERVICE, FILTERXML, and ENCODEURL',
    description:
      "A new category for Excel's built-in HTTP client: WEBSERVICE fetches a URL's contents into a cell, FILTERXML pulls specific values out of an XML response with XPath, and ENCODEURL safely percent-encodes text for use inside a URL. Includes the not-obvious gotcha that none of the three work in Excel for the web, and all three silently fail on Mac.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-29',
    title: 'Database functions: DSUM, DCOUNT, and DGET',
    description:
      "A new category covering Excel's original criteria-range functions — the same mechanic behind the classic Advanced Filter, predating SUMIFS/COUNTIFS and dynamic-array FILTER by decades. Still the cleanest way to combine independent OR conditions across multiple fields, and DGET's strict single-match requirement doubles as a duplicate-record check.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-29',
    title: 'A dedicated pricing page',
    description:
      "The $5/mo subscription that unlocks unlimited AI Formula Builder, Quick Fix, and Ask AI now has one clear place to compare it against the free tier, instead of being scattered copy on each individual tool.",
    tags: ['Feature'],
  },
  {
    date: '2026-08-28',
    title: 'TOROW, TOCOL, CHOOSEROWS, and CHOOSECOLS',
    description:
      "Two more matched pairs round out Arrays: TOROW and TOCOL flatten a 2D range into a single row or column, and CHOOSEROWS/CHOOSECOLS pull out specific, non-contiguous rows or columns by number — including reordering or repeating them, not just picking a contiguous block.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-28',
    title: 'CStr, Replace, and DateDiff',
    description:
      "Three more VBA functions, two of them genuine naming traps: VBA's Replace behaves like worksheet SUBSTITUTE, not worksheet REPLACE despite the shared name, and DateDiff counts calendar boundaries crossed rather than complete elapsed intervals the way worksheet DATEDIF does.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-28',
    title: 'XIRR, XNPV, and SLN',
    description:
      "The realistic versions of IRR and NPV for cash flows that land on actual, irregular calendar dates instead of neat even periods — plus SLN, the simplest depreciation method, spreading an asset's cost evenly across its useful life.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-27',
    title: 'Quick Fix — a tool for broken formulas',
    description:
      "Paste a broken or misbehaving Excel formula, plus the error it throws or the wrong result it returns, and get back a corrected version with an explanation of what was actually wrong. Shares the same free allowance and $5/mo subscription as the AI Formula Builder and Ask AI, not a third paywall.",
    tags: ['Feature'],
  },
  {
    date: '2026-08-25',
    title: 'ROW, ROWS, COLUMN, and COLUMNS',
    description:
      "Four Lookup & Reference functions that resolve a naming trap of their own: ROW/COLUMN return a position, ROWS/COLUMNS return a count — easy to mix up, and each pair gets its own page explaining the difference.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-24',
    title: 'IsNull, IsEmpty, and IsNumeric',
    description:
      "Three more VBA functions, covering one of the language's classic gotchas: If x = Null Then never works (only IsNull does), Null and Empty are different special values, and an uninitialized Variant surprisingly counts as numeric.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-24',
    title: 'ISLOGICAL, ISFORMULA, and NA',
    description:
      "Three more Info functions: ISLOGICAL tests for a genuine TRUE/FALSE (not text or a number standing in for one), ISFORMULA flags which cells actually calculate something, and NA deliberately creates a #N/A placeholder — useful for leaving a real gap in a chart instead of plotting a misleading zero.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-24',
    title: 'BYROW, BYCOL, and MAKEARRAY',
    description:
      "Rounds out Custom Functions to 8 pages: BYROW and BYCOL apply a LAMBDA to a whole row or column at once instead of element by element, and MAKEARRAY builds a brand new array from a size and a rule — a multiplication table, an identity matrix, anything whose values depend on position.",
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-24',
    title: 'HSTACK, TAKE, and DROP',
    description:
      "VSTACK's horizontal counterpart, plus the pair for slicing an array by position — TAKE keeps the first or last N rows/columns, DROP removes them, both with a negative-number flip for counting from the end instead of the start.",
    tags: ['New functions'],
  },
  {
    date: '2026-08-24',
    title: 'MAP, REDUCE, and SCAN',
    description:
      'The functions that actually apply a LAMBDA across an array — transforming every element, collapsing an array to one accumulated value, or accumulating one while keeping every intermediate step.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-23',
    title: 'Ask AI is now part of the same subscription',
    description:
      'Free visitors get 5 questions a day; the $5/mo subscription that unlocks the Formula Builder now covers unlimited Ask AI too — one plan, not a second paywall.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-23',
    title: 'AI Formula Builder Pro — a $5/mo subscription',
    description:
      'Unlimited Formula Builder use for $5/mo, with a free tier that still works with no sign-up. Built on Stripe Checkout and a self-serve billing portal for managing or canceling anytime.',
    tags: ['Feature', 'Milestone'],
  },
  {
    date: '2026-08-23',
    title: 'NPER, PPMT, and IPMT',
    description:
      'Three more Financial functions round out the loan-amortization set alongside PMT — solving for the number of payments instead of the payment amount, and splitting any individual payment into its principal and interest portions.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-22',
    title: 'A better docs sidebar',
    description:
      'Every category is now visible and expandable at once, instead of hiding behind a single-category dropdown — and individual function entries no longer show a dead expand arrow that opened onto nothing.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-22',
    title: 'A clearer FAQ toggle',
    description: 'Question accordions now show a plain +/− instead of a rotating arrow, on every function page, the FAQ page, and blog posts.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-22',
    title: 'FAQs on blog posts, too',
    description:
      'Every post now ends with a few real questions and answers, marked up as FAQPage structured data so they can surface directly in Google results — the same treatment function pages already had.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-22',
    title: 'A real contact email',
    description: 'contact@xlsdocs.com replaces GitHub issues as the way to reach us with privacy questions or general feedback.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-21',
    title: 'A homepage that actually explains the site',
    description:
      'New sections show every category at a glance with live function counts, and what the Ask AI panel looks like on a real page — both were previously invisible unless you\'d already found your way into the docs.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-21',
    title: 'A Privacy Policy page',
    description:
      'What we collect, what we don\'t, and how to reach us with questions — including a scannable quick-facts summary up top.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-16',
    title: 'FAQ page',
    description:
      'Answers to common site-level questions — cost, sign-up, Excel version coverage, and how to report an issue — that didn\'t fit on any single function page.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-16',
    title: 'A new Custom Functions category: LET and LAMBDA',
    description:
      'The two functions behind building reusable, custom Excel functions without VBA — including the LAMBDA the homepage\'s own live-code demo has shown since launch, finally with a real page.',
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-16',
    title: 'TEXTSPLIT',
    description:
      'Splits text into rows and/or columns as a live spilled array — the worksheet-formula counterpart to VBA\'s Split, and the last of the forward references from the last few batches.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-16',
    title: 'XMATCH, VSTACK, TEXTBEFORE, and TEXTAFTER',
    description:
      'Four modern dynamic-array and text functions — including the exact-by-default replacement for MATCH, a way to stack ranges into one live list, and delimiter-based text extraction that replaces the old LEFT/MID + FIND combinations.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-15',
    title: 'A new VBA section: MsgBox, InputBox, Format, InStr, and Split',
    description:
      'Built-in VBA functions get their own reference, separate from worksheet formulas — the same syntax/parameters/examples format, plus notes on where each one differs from its closest Excel formula equivalent.',
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-15',
    title: 'COUNTBLANK, WORKDAY.INTL, and NETWORKDAYS.INTL',
    description:
      'A dedicated blank-cell counter for Math, plus customizable-weekend versions of WORKDAY and NETWORKDAYS for businesses that don\'t run a standard Saturday/Sunday schedule.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-15',
    title: 'RANK.EQ, RANK.AVG, PERCENTILE.INC, and PERCENTILE.EXC',
    description:
      'Closes out the Statistical category\'s legacy-to-modern renames — plus RANK.AVG\'s genuinely different averaged tie-handling and PERCENTILE.EXC\'s stricter, sample-based percentile method.',
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-15',
    title: 'STDEV.S, STDEV.P, VAR.S, VAR.P, MODE.SNGL, and MODE.MULT',
    description:
      'The modern, explicitly-named sample and population variants of STDEV, VAR, and MODE — plus MODE.MULT, which returns every tied mode as a spilled array instead of just the first.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-15',
    title: 'A new Statistical category: STDEV, VAR, MODE, RANK, and PERCENTILE',
    description:
      'Five functions for measuring spread and relative standing, not just totals and averages — including the sample-vs-population distinction on STDEV/VAR and the tie-handling rules on RANK.',
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-14',
    title: 'CHOOSE, LOOKUP, OFFSET, and INDIRECT',
    description:
      'Rounds out the Lookup category with four more classics — picking a value by position, the original (and trickier) lookup function, and the two volatile reference-building functions worth understanding even when better alternatives exist.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-14',
    title: 'CEILING, FLOOR, EXACT, and CONCATENATE',
    description:
      'Rounding to an arbitrary step size (nickels, quarter-hours) instead of a digit count, the one built-in case-sensitive text comparison, and the legacy text-joining function CONCAT replaces.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-13',
    title: 'SUMPRODUCT, ROUND, ROUNDUP, ROUNDDOWN, SEQUENCE, and IRR',
    description:
      'SUMPRODUCT closes out the site\'s most-referenced missing function - the flexible tool behind weighted totals and OR-logic sums. Plus the three rounding functions, a dynamic array number generator, and the rate-of-return counterpart to NPV.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-13',
    title: 'MAXIFS, MINIFS, LARGE, SMALL, MEDIAN, and SUBTOTAL',
    description:
      'Six more Math functions — conditional max/min, ranking by position instead of just the extreme, the outlier-resistant middle value, and a filter-aware total that plain SUM can\'t do.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-11',
    title: 'YEAR, MONTH, DAY, WEEKDAY, NETWORKDAYS, and WORKDAY',
    description:
      'Six more Date functions — extracting date parts, finding the day of the week (including the Sunday-is-day-1 gotcha), and business-day math for real project deadlines and delivery estimates.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-11',
    title: 'A new Financial category: PMT, FV, PV, NPV, and RATE',
    description:
      'Loan payments, present and future value, and rate-of-return calculations — including the cash-flow sign convention that trips up almost everyone the first time, and the NPV timing gotcha around upfront investments.',
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-10',
    title: 'A new Info category: ISBLANK, ISNUMBER, ISTEXT, ISERROR, and ISNA',
    description:
      'Five type-testing functions, almost always used inside IF or NOT — including the ISERROR vs ISNA distinction (catch every error vs. just a missing lookup) and the ISBLANK gotcha where a formula returning "" still counts as non-blank.',
    tags: ['New functions', 'Milestone'],
  },
  {
    date: '2026-08-10',
    title: 'SUM, AVERAGE, COUNT, COUNTA, MAX, and MIN',
    description:
      'The most basic — and most-searched — Math functions on Excel, finally on the site: totals, means, counts, and extremes across a range, including the gotchas around blanks vs. zeros and text-formatted numbers.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-10',
    title: 'SORT, SORTBY, and UNIQUE',
    description:
      'Three more dynamic array functions round out the Arrays category alongside FILTER — sorting a spilled range, sorting by a separate key array, and pulling distinct values live from a range.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-10',
    title: 'AND, OR, and NOT',
    description:
      'The core logical operators, closing out the Logical category — including the common gotcha where AND/OR collapse a whole range to one TRUE/FALSE instead of testing row-by-row inside FILTER or another array formula.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-10',
    title: 'SUMIF, COUNTIF, and AVERAGEIF',
    description:
      'The single-condition companions to SUMIFS, COUNTIFS, and AVERAGEIFS — including the argument-order gotcha between the two families (sum_range/average_range moves from last-and-optional to first-and-required).',
    tags: ['New functions'],
  },
  {
    date: '2026-08-07',
    title: 'NOW, EOMONTH, UPPER, LOWER, PROPER, and LEN',
    description:
      'Two more date functions rounding out the Date category, plus four text-casing and length functions closing out Text — 38 function pages live across 6 categories.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-07',
    title: 'DATE, TODAY, EDATE, and DATEDIF',
    description:
      'A new Date category covers the most common date-math functions — building a date from parts, getting today\'s date, shifting a date by months, and measuring the gap between two dates.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-07',
    title: 'Cleaner formula blocks and clearer breadcrumbs',
    description:
      'Long Excel formulas now wrap instead of forcing a horizontal scroll, and every function page shows a proper "Category > Function" trail instead of just the page name.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-06',
    title: 'A full Text category: 14 more functions',
    description:
      'CONCAT, LEFT, RIGHT, MID, TRIM, TEXT, TEXTJOIN, CLEAN, SUBSTITUTE, VALUE, FIND, SEARCH, REPLACE, and NUMBERVALUE — everything for building, extracting, cleaning, and formatting text.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-06',
    title: 'SWITCH, IFNA, AVERAGEIFS, and COUNTIFS',
    description:
      'Four more function pages, closing out every function that other pages already linked to as "coming soon."',
    tags: ['New functions'],
  },
  {
    date: '2026-08-06',
    title: 'Quick answers and richer parameter tables on every function page',
    description:
      'Each page now leads with a formula, key facts, and a migration path where one genuinely exists, plus a parameters table with required/optional badges and a copy button.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-06',
    title: 'Sitemap and search-engine crawling',
    description: 'Added a real sitemap and robots.txt, built from the same live function/blog data as the rest of the site.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-05',
    title: 'Row hover on tables, and a real favicon',
    description: 'Small polish: parameter tables highlight the row you\'re reading, and the browser tab now shows the real xlsdocs mark instead of a generic icon.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-05',
    title: 'Site-wide search, plus HLOOKUP, IFERROR, INDEX, MATCH, and IFS',
    description:
      'Search now covers the blog and marketing pages too, not just docs, and there’s a search button in the main nav so it’s reachable from anywhere. Five more function pages are live, closing out the most-linked-to "coming soon" references from existing pages.',
    tags: ['Feature', 'New functions'],
  },
  {
    date: '2026-08-05',
    title: 'FAQ answers now show up in search engines, with deeper reading links',
    description:
      'Function page FAQs are marked up as FAQPage structured data, so answers can surface directly in Google results. XLOOKUP, VLOOKUP, and FILTER now link out to related deep-dive articles on the blog.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-04',
    title: 'Feedback, edit links, and last-updated dates on every function page',
    description:
      'Added a simple thumbs up/down widget, "Edit this page" and "Report an issue" links, and a last-updated date sourced from real commit history.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-04',
    title: 'Docs pages get a proper reading width',
    description:
      'Tightened the reading column to match reference docs sites, while letting the sidebar and table of contents reach the true edges of the page instead of floating in a centered block.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-04',
    title: 'Mobile navigation and a custom 404 page',
    description:
      'Added a proper mobile menu to the main nav, fixed a crowded search bar on small screens, and shipped an on-brand "#REF!" 404 page.',
    tags: ['Improvement'],
  },
  {
    date: '2026-08-03',
    title: 'VLOOKUP, SUMIFS, IF, and FILTER',
    description:
      'Four more function reference pages, each with syntax, parameters, common errors, an interactive preview, and working code in VBA and Python.',
    tags: ['New functions'],
  },
  {
    date: '2026-08-03',
    title: 'AI Formula Builder',
    description:
      'Describe what you need in plain English and get back a working Excel formula with a plain-English breakdown of every part.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-03',
    title: 'Blog launched',
    description:
      'Practical, non-fluff writing on Excel, VBA, Python, and the tools around a spreadsheet — grouped by year, with category filtering.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-03',
    title: 'xlsdocs.com goes live',
    description: 'The site moved from local development onto real infrastructure for the first time.',
    tags: ['Milestone'],
  },
  {
    date: '2026-08-02',
    title: 'Function Index and home page',
    description:
      'A searchable, always-up-to-date index of every function on the site, plus a proper landing page introducing xlsdocs.',
    tags: ['Feature'],
  },
  {
    date: '2026-08-02',
    title: 'XLOOKUP — the first function page',
    description:
      'The template every future function page follows: syntax, parameters, common errors, an interactive preview, and version compatibility.',
    tags: ['New functions'],
  },
];

export function getChangelog(): ChangelogEntry[] {
  return [...entries].sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

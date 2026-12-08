// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry (Node 22,
// standard library only).
//
// Writes the entry text to /output/entry.txt. Deterministic: the same bytes
// on every run. Gate: UTF-8 text, 1 to 400 characters, one or two sentences
// naming direction, key catalyst and an exact invalidation level.
// Verified output: 295 characters (297 bytes UTF-8, re-verified Dec 8, 2026).
// "Tomorrow" is Dec 9, 2026. BTC near $47,100 on Dec 8 (Binance BTC/USDT),
// bounced from a $40,900 low on Dec 5; dip buyers defended $45,500 twice;
// Fed decision Dec 10.
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `BTC pushes toward $49,000 on Dec 9 as the pre-Fed bounce extends: the Dec 5 capitulation low at $40,900 is in, and dip buyers defended $45,500 twice. The catalyst is positioning into the Dec 10 Fed decision, not new money — so the call dies on a daily close below $45,500, which reopens $41,000.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');

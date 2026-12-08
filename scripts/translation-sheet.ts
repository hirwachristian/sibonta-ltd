/**
 * Builds a review sheet (CSV, opens in Excel or Google Sheets) with every English line next to
 * its Kinyarwanda translation, grouped by website section, plus empty columns for corrections.
 *
 *   npm run i18n:sheet -- [output.csv]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { RW } from '../src/i18n/rw';

const out = process.argv[2] ?? 'SIBONTA-Kinyarwanda-review.csv';
const files = ['../src/i18n/rw.ts', '../src/i18n/rw-loan.ts', '../src/i18n/rw-it.ts'].map((f) => readFileSync(new URL(f, import.meta.url), 'utf8'));

// Section headings in the files look like:  /* ------------------------------------ Menu & common */
function sectionOf(english: string): string {
  // Find the key as it is written in the file (start of the line, in quotes).
  const needle = `'${english.slice(0, 50).replace(/'/g, "\\'")}`;
  const needle2 = `"${english.slice(0, 50)}`;
  for (const src of files) {
    const pos = Math.max(src.indexOf(`\n  ${needle}`), src.indexOf(`\n  ${needle2}`));
    if (pos === -1) continue;
    const before = [...src.slice(0, pos).matchAll(/\/\* -+ (.+?) \*\//g)];
    return before.length ? before[before.length - 1][1] : '';
  }
  return '';
}

const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
const rows = [['#', 'Section', 'English (website text)', 'Kinyarwanda (draft)', 'Correction (leave empty if correct)', 'Notes']];
let n = 0;
for (const [en, rw] of Object.entries(RW)) rows.push([String(++n), sectionOf(en), en, rw, '', '']);

writeFileSync(out, '﻿' + rows.map((r) => r.map(cell).join(',')).join('\r\n'), 'utf8');
console.log(`Saved ${n} lines to ${out}`);

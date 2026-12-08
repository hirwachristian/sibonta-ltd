/**
 * Checks that every English line on the website has a Kinyarwanda partner in src/i18n.
 *
 *   npm run i18n:check
 *
 * It looks at: every t('...') in the components, all site content in src/data/sibontaData.ts,
 * and every question, option, hint and declaration in both loan application forms.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { RW } from '../src/i18n/rw';
import { translate } from '../src/i18n/LanguageContext';
import { FAQ_ITEMS, FINANCIAL_SERVICES, TARGET_CUSTOMER_SEGMENTS, COMPANY_STATS, COMPANY_CONTACT } from '../src/data/sibontaData';
import { DECLARATIONS, QUICK_STEPS, STEPS } from '../src/components/loan-application/schema';
import { ID_HINT, PHONE_HINT } from '../src/lib/validators';
import { IT_BUDGETS, IT_BUSINESS_TYPES, IT_SERVICES, IT_TIMELINES } from '../src/data/itServices';

const needed = new Map<string, string>(); // english -> where it was found
const add = (s: string | undefined, where: string) => {
  if (s && /[A-Za-z]{2}/.test(s) && !needed.has(s)) needed.set(s, where);
};

// 1. t('...') and t("...") literals in the code
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(f) ? [p] : [];
  });
for (const file of walk('src')) {
  if (file.includes('/i18n/')) continue;
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/\bt\(\s*(['"])((?:\\.|(?!\1).)*)\1/g)) add(m[2].replace(/\\(['"])/g, '$1'), file);
  // t(cond ? 'a' : 'b') and similar: every quoted string inside a t( ... ) with a ternary
  for (const m of src.matchAll(/\bt\(([^()]*\?[^()]*)\)/g))
    for (const q of m[1].matchAll(/'((?:\\.|[^'])*)'/g)) if (/^[A-Z]/.test(q[1])) add(q[1], file);
}

// 2. Site content
for (const s of FINANCIAL_SERVICES) [s.title, s.summary, s.regulatoryNote, ...s.keyUses, ...s.idealFor].forEach((v) => add(v, 'services'));
for (const s of TARGET_CUSTOMER_SEGMENTS) [s.title, s.headline, s.focusSummary, s.narrative, s.imageAlt, ...s.recommendedSolutions].forEach((v) => add(v, 'who-we-serve'));
for (const f of FAQ_ITEMS) [f.question, f.answer].forEach((v) => add(v, 'faq'));
for (const s of COMPANY_STATS) add(s.label, 'about');
for (const l of COMPANY_CONTACT.addressLines) add(l, 'footer');
add(COMPANY_CONTACT.addressLines.join(', '), 'it-services');
for (const s of IT_SERVICES) [s.title, s.summary, ...s.includes].forEach((v) => add(v, 'it-services'));
[...IT_BUSINESS_TYPES, ...IT_TIMELINES, ...IT_BUDGETS].forEach((v) => add(v, 'it-services'));

// 3. Loan forms
for (const step of [...STEPS, ...QUICK_STEPS]) {
  add(step.title, `form step ${step.id}`);
  add(step.description, `form step ${step.id}`);
  for (const f of step.fields) {
    const where = `form field ${f.name}`;
    [f.label, f.hint, f.placeholder].forEach((v) => add(v, where));
    if (!f.properNames) f.options?.forEach((o) => add(o, where));
    f.columns?.forEach((c) => add(c.label, where));
    (f.declarations ?? (f.type === 'consent' ? DECLARATIONS : [])).forEach((d) => add(d, where));
  }
}
[ID_HINT, PHONE_HINT].forEach((v) => add(v, 'validators'));

// Messages built in code (validators, schema): a sample of each, matched through patterns
const SAMPLES = [
  'A Rwandan National ID has 16 digits (you entered 12).',
  'The year in this ID (1990) does not match the date of birth entered.',
  'Applicants must be at least 18 years old.',
];
for (const file of ['src/lib/validators.ts', 'src/components/loan-application/schema.ts', 'src/components/loan-application/LoanApplication.tsx']) {
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/(?:return|\?|:|errors\[f\.name\] =|amount:)\s*'((?:\\.|[^'])*[a-z][^']*)'/g)) {
    const s = m[1].replace(/\\'/g, "'");
    if (/^[A-Z].*[.?]$/.test(s)) add(s, file);
  }
}
SAMPLES.forEach((s) => add(s, 'validators (dynamic)'));

const missing = [...needed].filter(([en]) => RW[en] === undefined && translate('rw', en) === en);

console.log(`Checked ${needed.size} English lines; Kinyarwanda list has ${Object.keys(RW).length} entries.`);
if (missing.length) {
  console.log(`\nMissing Kinyarwanda for ${missing.length} line(s):`);
  for (const [en, where] of missing) console.log(`  - [${where}] ${en}`);
  process.exit(1);
}
console.log('Every line has a Kinyarwanda partner.');

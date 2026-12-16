import { useEffect, useId, useMemo, useState } from 'react';
import { Calculator, ChevronDown, RotateCcw } from 'lucide-react';
import { MONTHLY_INTEREST_RATE } from '../../config/lending';
import { useT } from '../../i18n/LanguageContext';
import { trackEvent } from '../../lib/analytics';
import { AnimatedNumber } from '../motion/Reveal';
import { QUICK_LOAN_LIMIT, formatRwf, type ApplicationData, type FormType } from './schema';

const rwf = (n: number) => formatRwf(String(Math.round(Math.max(0, n))));
const RATE_TEXT = (MONTHLY_INTEREST_RATE * 100).toLocaleString('en-US', { maximumFractionDigits: 2 });

/** Quick form period choices ("1 month" … "6 months") as a number of months. */
const quickPeriodMonths = (choice: string | undefined) => Number(/^(\d+) months?$/.exec(choice ?? '')?.[1]) || 0;

/** Slider ranges for each form. The full form's ranges grow to fit whatever the applicant typed. */
function limitsFor(formType: FormType, amount: number, months: number) {
  return formType === 'quick'
    ? { minAmount: 10_000, maxAmount: QUICK_LOAN_LIMIT, stepAmount: 10_000, maxMonths: 6 }
    : {
        minAmount: QUICK_LOAN_LIMIT,
        maxAmount: Math.max(30_000_000, amount),
        stepAmount: 100_000,
        maxMonths: Math.max(36, months),
      };
}

export interface ScheduleRow {
  month: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}

/**
 * Equal monthly payments, interest charged each month on the amount still owed (reducing balance).
 * Figures are rounded to whole francs; the last payment absorbs the rounding so the loan ends at exactly 0.
 */
export function amortize(amount: number, months: number, rate = MONTHLY_INTEREST_RATE): ScheduleRow[] {
  if (!(amount > 0) || !(months >= 1)) return [];
  const n = Math.round(months);
  const payment = Math.round(rate === 0 ? amount / n : (amount * rate) / (1 - Math.pow(1 + rate, -n)));
  const rows: ScheduleRow[] = [];
  let balance = Math.round(amount);
  for (let month = 1; month <= n; month++) {
    const interest = Math.round(balance * rate);
    const principal = month === n ? balance : Math.min(balance, payment - interest);
    balance -= principal;
    rows.push({ month, payment: principal + interest, interest, principal, balance });
  }
  return rows;
}

interface Props {
  data: ApplicationData;
  formType: FormType;
  /** Compare the payment with the income the applicant entered (on the repayment steps). */
  showAffordability?: boolean;
}

export function RepaymentSimulator({ data, formType, showAffordability }: Props) {
  const t = useT();
  const panelId = useId();

  // Start from what the applicant put in the form; they can then try other figures here.
  const formAmount = Number(data.amount) || 0;
  const formMonths =
    formType === 'quick' ? quickPeriodMonths(data.qPeriod as string) : Math.round(Number(data.termMonths) || 0);
  const startAmount = formAmount || (formType === 'quick' ? 500_000 : 5_000_000);
  const startMonths = formMonths || (formType === 'quick' ? 3 : 12);
  const limits = limitsFor(formType, startAmount, startMonths);
  const clampAmount = (n: number) => Math.min(limits.maxAmount, Math.max(limits.minAmount, n));
  const clampMonths = (n: number) => Math.min(limits.maxMonths, Math.max(1, n));

  const [open, setOpen] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [amount, setAmount] = useState(() => clampAmount(startAmount));
  const [months, setMonths] = useState(() => clampMonths(startMonths));

  // If the applicant changes the amount or period in the form, follow it.
  useEffect(() => {
    setAmount(clampAmount(startAmount));
    setMonths(clampMonths(startMonths));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startAmount, startMonths]);

  const rows = useMemo(() => amortize(amount, months), [amount, months]);
  const monthly = rows[0]?.payment ?? 0;
  const totalInterest = rows.reduce((s, r) => s + r.interest, 0);
  const totalRepay = amount + totalInterest;
  const interestShare = totalRepay > 0 ? (totalInterest / totalRepay) * 100 : 0;

  const income =
    formType === 'quick'
      ? (Number(data.qMainIncome) || 0) + (Number(data.qOtherIncome) || 0)
      : Number(data.netIncome) || 0;
  const incomeShare = income > 0 ? Math.round((monthly / income) * 100) : 0;

  const changed =
    (formAmount > 0 && amount !== clampAmount(formAmount)) || (formMonths > 0 && months !== clampMonths(formMonths));

  const toggle = () => {
    if (!open) trackEvent('Repayment simulator opened', { form: formType });
    setOpen((o) => !o);
  };

  const summary =
    months === 1
      ? t('{amount} over 1 month at {rate}% interest a month', { amount: rwf(amount), rate: RATE_TEXT })
      : t('{amount} over {n} months at {rate}% interest a month', { amount: rwf(amount), n: months, rate: RATE_TEXT });

  return (
    <section className="mt-8 rounded-xl border border-[#082E43]/15 bg-[#F4F8FB]" aria-label={t('Repayment simulator')}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full flex items-center gap-3 p-4 sm:px-5 text-left cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-[#082E43]"
      >
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0 bg-[#082E43] text-white">
          <Calculator className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-sm font-semibold text-slate-900">{t('Repayment simulator')}</span>
          <span className="block text-xs text-slate-600 tabular-nums">{summary}</span>
        </span>
        <span className="hidden sm:block text-right shrink-0">
          <span className="block font-mono text-base font-semibold text-[#082E43] tabular-nums">{rwf(monthly)}</span>
          <span className="block text-xs text-slate-500">{t('Monthly payment')}</span>
        </span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={panelId} className="px-4 sm:px-5 pb-5 border-t border-[#082E43]/10">
          {/* Sliders */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <SliderField
              id={`${panelId}-amount`}
              label={t('Loan amount')}
              valueText={rwf(amount)}
              min={limits.minAmount}
              max={limits.maxAmount}
              step={limits.stepAmount}
              value={amount}
              onChange={(v) => setAmount(clampAmount(v))}
              minText={rwf(limits.minAmount)}
              maxText={rwf(limits.maxAmount)}
            />
            <SliderField
              id={`${panelId}-months`}
              label={t('Repayment period')}
              valueText={months === 1 ? t('1 month') : t('{n} months', { n: months })}
              min={1}
              max={limits.maxMonths}
              step={1}
              value={months}
              onChange={(v) => setMonths(clampMonths(v))}
              minText={t('1 month')}
              maxText={t('{n} months', { n: limits.maxMonths })}
            />
          </div>

          {changed && (
            <button
              type="button"
              onClick={() => {
                setAmount(clampAmount(startAmount));
                setMonths(clampMonths(startMonths));
              }}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#082E43] underline underline-offset-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t('Use my application figures')}
            </button>
          )}

          {/* Results */}
          <div className="mt-5 grid grid-cols-3 gap-3" aria-live="polite">
            <Stat label={t('Monthly payment')} value={monthly} strong />
            <Stat label={t('Total interest')} value={totalInterest} />
            <Stat label={t('Total to repay')} value={totalRepay} />
          </div>

          {/* What the total is made of */}
          <div className="mt-4">
            <div className="flex h-2.5 rounded-full overflow-hidden bg-[#C9DFEA]" aria-hidden="true">
              <span className="bg-[#082E43] transition-[width] duration-300" style={{ width: `${100 - interestShare}%` }} />
              <span className="bg-[#F59E0B] transition-[width] duration-300" style={{ width: `${interestShare}%` }} />
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#082E43]" aria-hidden="true" />
                {t('Amount borrowed')}: {rwf(amount)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B]" aria-hidden="true" />
                {t('Interest')}: {rwf(totalInterest)}
              </span>
            </div>
          </div>

          {showAffordability && incomeShare > 0 && (
            <p className="mt-4 text-sm text-slate-700">
              {t('This payment is about {pct}% of the monthly income you entered.', { pct: incomeShare })}
            </p>
          )}

          {/* Month-by-month schedule */}
          <button
            type="button"
            onClick={() => setShowSchedule((s) => !s)}
            aria-expanded={showSchedule}
            aria-controls={`${panelId}-schedule`}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#082E43] cursor-pointer"
          >
            {t(showSchedule ? 'Hide repayment schedule' : 'Show repayment schedule')}
            <ChevronDown className={`w-4 h-4 transition-transform ${showSchedule ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          {showSchedule && (
            <div id={`${panelId}-schedule`} className="mt-3 max-h-80 overflow-auto rounded-lg border border-slate-200 bg-[#FFFDF7]">
              <table className="w-full text-xs sm:text-sm tabular-nums">
                <thead className="sticky top-0 bg-[#E3EEF4] text-slate-700">
                  <tr>
                    <th scope="col" className="px-3 py-2 text-left font-semibold">{t('Month')}</th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">{t('Payment')}</th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">{t('Interest')}</th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">{t('Principal')}</th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">{t('Balance left')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {rows.map((r) => (
                    <tr key={r.month}>
                      <td className="px-3 py-1.5">{r.month}</td>
                      <td className="px-3 py-1.5 text-right whitespace-nowrap">{rwf(r.payment)}</td>
                      <td className="px-3 py-1.5 text-right whitespace-nowrap">{rwf(r.interest)}</td>
                      <td className="px-3 py-1.5 text-right whitespace-nowrap">{rwf(r.principal)}</td>
                      <td className="px-3 py-1.5 text-right whitespace-nowrap">{rwf(r.balance)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 bg-[#E3EEF4] font-semibold text-slate-900">
                  <tr>
                    <td className="px-3 py-2">{t('Total')}</td>
                    <td className="px-3 py-2 text-right whitespace-nowrap">{rwf(totalRepay)}</td>
                    <td className="px-3 py-2 text-right whitespace-nowrap">{rwf(totalInterest)}</td>
                    <td className="px-3 py-2 text-right whitespace-nowrap">{rwf(amount)}</td>
                    <td className="px-3 py-2" />
                  </tr>
                </tfoot>
              </table>
            </div>
          )}

          <p className="mt-4 text-xs text-slate-500 leading-relaxed">
            {t(
              'Estimate only, calculated at {rate}% a month on the amount still owed. Your actual rate, fees and repayment schedule will be set out in the Key Facts Statement before you sign.',
              { rate: RATE_TEXT },
            )}
          </p>
        </div>
      )}
    </section>
  );
}

function SliderField({
  id,
  label,
  valueText,
  min,
  max,
  step,
  value,
  onChange,
  minText,
  maxText,
}: {
  id: string;
  label: string;
  valueText: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  minText: string;
  maxText: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 mb-2">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        <span className="font-mono text-sm font-semibold text-[#082E43] tabular-nums">{valueText}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#082E43] cursor-pointer"
      />
      <div className="flex justify-between text-xs text-slate-500 tabular-nums mt-1">
        <span>{minText}</span>
        <span>{maxText}</span>
      </div>
    </div>
  );
}

function Stat({ label, value, strong }: { label: string; value: number; strong?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-slate-500">{label}</p>
      <p
        className={`mt-0.5 font-mono tabular-nums truncate ${
          strong ? 'text-base sm:text-lg font-semibold text-[#082E43]' : 'text-sm sm:text-base font-medium text-slate-700'
        }`}
      >
        <AnimatedNumber value={value} format={rwf} />
      </p>
    </div>
  );
}

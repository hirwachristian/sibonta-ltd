/**
 * Interest used by the repayment simulator in the loan application forms.
 *
 * MONTHLY_INTEREST_RATE — charged each month on the amount still owed (reducing balance).
 * 0.05 = 5% per month. Change it here and the simulator, its schedule and its wording all follow.
 *
 * The simulator is an estimate only: the real rate, fees and schedule are given to the
 * applicant in the Key Facts Statement before they sign.
 */
export const MONTHLY_INTEREST_RATE = 0.05;

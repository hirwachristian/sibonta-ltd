/**
 * Site feature switches.
 *
 * SHOW_LOAN_PLANNER — the Loan Planner (repayment calculator) and every link to it.
 * Hidden until real SIBONTA rates, loan limits and terms (in RWF) are added to
 * LOAN_ESTIMATOR_PRESETS in src/data/sibontaData.ts. Set to `true` to show it again.
 */
export const SHOW_LOAN_PLANNER = false;

/**
 * SHOW_IT_PORTAL_LINKS — the "IT Solutions" links in the menu, homepage banner and footer.
 * The portal itself always works at /it-services; while this is false it is simply not linked,
 * so it can be tested privately (www.sibontafinance.com/it-services?test=1) before launch.
 */
export const SHOW_IT_PORTAL_LINKS = false;

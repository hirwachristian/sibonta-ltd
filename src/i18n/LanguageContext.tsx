import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { RW } from './rw';

/**
 * Website language (English or Kinyarwanda).
 *
 * How it works: all text in the code is written in English. `t('English text')` returns the
 * matching Kinyarwanda line from `rw.ts` when Kinyarwanda is selected. So every English sentence
 * has exactly one Kinyarwanda partner, and values sent to SIBONTA (form answers, service names)
 * always stay in English.
 */
export type Lang = 'en' | 'rw';

const STORAGE_KEY = 'sibonta-lang';

type Vars = Record<string, string | number>;
export type Translate = (english: string, vars?: Vars) => string;

interface LanguageValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translate;
}

const fill = (text: string, vars?: Vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : text;

const reported = new Set<string>();

/**
 * Lines with a changing part, e.g. "A Rwandan National ID has 16 digits (you entered {count})."
 * When a finished English message like "... (you entered 12)." arrives, it is matched against
 * these patterns and the number is carried over into the Kinyarwanda line.
 */
const PATTERNS = Object.entries(RW)
  .filter(([en]) => /\{\w+\}/.test(en))
  .map(([en, rw]) => {
    const names: string[] = [];
    const source = en
      .split(/(\{\w+\})/)
      .map((part) => {
        const m = /^\{(\w+)\}$/.exec(part);
        if (m) {
          names.push(m[1]);
          return '(.+?)';
        }
        return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      })
      .join('');
    return { re: new RegExp(`^${source}$`), names, rw };
  });

function fromPattern(english: string): string | undefined {
  for (const { re, names, rw } of PATTERNS) {
    const m = re.exec(english);
    if (m) return fill(rw, Object.fromEntries(names.map((n, i) => [n, m[i + 1]])));
  }
  return undefined;
}

export function translate(lang: Lang, english: string, vars?: Vars): string {
  if (lang === 'en' || !english) return fill(english, vars);
  const rw = RW[english] ?? (vars ? undefined : fromPattern(english));
  if (rw === undefined) {
    // Shows up in the browser console during development, so no line is forgotten.
    // Numbers, phone numbers and similar (fewer than two letters in a row) need no translation.
    if (import.meta.env?.DEV && /[A-Za-z]{2}/.test(english) && !reported.has(english)) {
      reported.add(english);
      console.warn(`[i18n] Missing Kinyarwanda for: "${english}"`);
    }
    return fill(english, vars);
  }
  return fill(rw, vars);
}

function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'rw' || fromUrl === 'en') return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'rw' || saved === 'en') return saved;
  } catch {
    /* private browsing: fall back to English */
  }
  return 'en';
}

const LanguageContext = createContext<LanguageValue>({
  lang: 'en',
  setLang: () => {},
  t: (s, v) => fill(s, v),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'rw' ? 'rw' : 'en';
  }, [lang]);

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, t: (english, vars) => translate(lang, english, vars) }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
export const useT = () => useContext(LanguageContext).t;

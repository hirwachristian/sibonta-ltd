import { useEffect, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { LOGO_SRC as logo } from '../config/images';
import { COMPANY_CONTACT } from '../data/sibontaData';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  /** Shown in the browser tab. */
  documentTitle: string;
  lastUpdated: string;
  /** Short plain-language summary shown in a box at the top. */
  summary: ReactNode;
  sections: LegalSection[];
}

/** Shared layout for the Privacy Policy and Terms of Use pages. */
export function LegalPage({ title, documentTitle, lastUpdated, summary, sections }: LegalPageProps) {
  useEffect(() => {
    document.title = documentTitle;
    window.scrollTo(0, 0);
  }, [documentTitle]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FB] text-slate-900">
      <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 min-w-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#082E43]">
            <img src={logo} alt="" width={44} height={44} className="w-11 h-11 shrink-0" />
            <span className="font-display text-lg font-semibold text-[#082E43] truncate">SIBONTA Finance Ltd</span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-[#082E43] border border-slate-300 hover:border-[#082E43] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082E43]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden min-[420px]:inline">Back to website</span>
            <span className="min-[420px]:hidden">Back</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-[14rem_1fr] gap-10 lg:gap-14">
          {/* Contents (sticky on wide screens) */}
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start order-2 lg:order-1 hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C27803]">On this page</p>
            <ol className="mt-3 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2 text-slate-600 hover:text-[#082E43] transition-colors">
                    <span className="font-mono text-xs text-slate-400 tabular-nums pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="order-1 lg:order-2 min-w-0">
            <p className="text-sm font-medium text-[#C27803] tracking-wide">SIBONTA Finance Ltd</p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-[#082E43] tracking-tight text-balance">
              {title}
            </h1>
            <p className="mt-3 text-sm text-slate-500">Last updated: {lastUpdated}</p>

            <div className="mt-8 p-5 sm:p-6 rounded-xl bg-[#FFFDF7] border border-slate-200 border-l-4 border-l-[#082E43]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C27803]">In short</p>
              <div className="mt-2 text-base text-slate-700 leading-relaxed space-y-2">{summary}</div>
            </div>

            <div className="mt-10 space-y-10">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24">
                  <h2 id={`${s.id}-title`} className="flex items-baseline gap-3 font-display text-2xl font-semibold text-slate-900 tracking-tight">
                    <span className="font-mono text-sm text-[#C27803] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s.title}</span>
                  </h2>
                  <div className="legal-body mt-3 text-base text-slate-700 leading-relaxed space-y-3 max-w-[68ch]">{s.body}</div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>

      <footer className="bg-[#134A66] text-[#C9DFEA]/90">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-24 lg:pb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <p>
            © {new Date().getFullYear()} SIBONTA Finance Ltd · {COMPANY_CONTACT.addressLines.join(', ')}
          </p>
          <p className="flex gap-4">
            <a href="/privacy" className="hover:text-white underline-offset-4 hover:underline">Privacy Policy</a>
            <a href="/terms" className="hover:text-white underline-offset-4 hover:underline">Terms of Use</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

/** Small helpers so the policy text stays readable in code. */
export const P = ({ children }: { children: ReactNode }) => <p>{children}</p>;
export const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="space-y-2 pl-5 list-disc marker:text-[#C27803]">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);
export const Contact = () => (
  <div className="p-4 rounded-lg bg-[#FFFDF7] border border-slate-200 text-sm leading-relaxed">
    <strong className="text-[#082E43]">SIBONTA Finance Ltd</strong>
    <br />
    {COMPANY_CONTACT.addressLines.join(', ')}
    <br />
    Phone / WhatsApp: {COMPANY_CONTACT.phone}
    <br />
    Email: {COMPANY_CONTACT.email}
  </div>
);

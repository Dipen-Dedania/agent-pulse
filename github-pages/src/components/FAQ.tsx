import { useLayoutEffect, useRef } from 'react';
import { faqItems } from '../data/faq';
import { ISSUES_URL } from '../hooks/useLatestRelease';

export default function FAQ() {
  const list = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    function openHashTarget() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement && list.current?.contains(target)) {
        target.open = true;
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        return true;
      }
      return false;
    }

    const first = list.current?.querySelector('details');
    if (first && !openHashTarget()) first.open = true;
    window.addEventListener('hashchange', openHashTarget);
    return () => window.removeEventListener('hashchange', openHashTarget);
  }, []);

  return (
    <section id="faq" className="scroll-mt-16 py-20" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-[2fr_3fr] md:gap-12">
        <header>
          <h2 id="faq-heading" className="text-heading-sm font-bold text-midnight-navy md:text-heading">
            Questions, answered
          </h2>
          <p className="mt-4 text-body-sm text-slate-blue">
            Have another question?{' '}
            <a href={ISSUES_URL} className="text-info-blue underline underline-offset-4">Ask on GitHub</a>
          </p>
        </header>
        <div ref={list} className="min-w-0 border-t border-mist-border">
          {faqItems.map((item) => (
            <details key={item.question} id={item.id} className="faq-item group scroll-mt-24 border-b border-mist-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-body-sm font-semibold text-midnight-navy focus-visible:outline-2 focus-visible:outline-signal-blue [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-mist-border bg-paper transition-colors duration-200 group-open:border-signal-blue group-open:bg-signal-blue group-open:text-white">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4 transition-transform duration-200 group-open:rotate-45">
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </span>
              </summary>
              <div className="min-h-0 overflow-hidden">
                <div className="max-w-prose pb-6 pr-4 text-body-sm text-slate-blue">
                  <p>{item.answer}</p>
                  {item.link && (
                    <a href={item.link.href} className="mt-3 inline-block text-info-blue underline underline-offset-2">
                      {item.link.label}
                    </a>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

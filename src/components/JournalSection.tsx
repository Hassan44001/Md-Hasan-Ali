import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { JOURNAL_ESSAYS, JournalEssay } from '../data/portfolioData';

export function JournalSection() {
  const [activeEssay, setActiveEssay] = useState<JournalEssay | null>(null);

  useEffect(() => {
    if (!activeEssay) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEssay(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeEssay]);

  return (
    <section id="journal" className="py-20 md:py-24 border-t border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#2563EB] mb-2">
              Field Notes
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111113]"
              style={{ textWrap: 'balance' }}
            >
              Essays on proportion, light, and software.
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-[38ch]">
            Occasional monographs written between client commissions and darkroom print sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNAL_ESSAYS.map((essay) => (
            <article
              key={essay.id}
              className="rounded-2xl bg-white border border-[#E4E4E7] hover:border-[#111113]/40 transition-colors duration-150 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveEssay(essay)}
                className="p-6 text-left flex-1 flex flex-col justify-between gap-6 cursor-pointer group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB] rounded-2xl"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#52525B] mb-3">
                    <span className="font-mono text-[#111113]">{essay.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{essay.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{essay.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#111113] group-hover:text-[#2563EB] transition-colors">
                    {essay.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                    {essay.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4F4F5] flex items-center justify-between text-xs font-medium text-[#111113]">
                  <span className="text-[#71717A]">{essay.date}</span>
                  <span className="inline-flex items-center gap-1.5 group-hover:text-[#2563EB] transition-colors">
                    <span>Read Note</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Monograph Essay Reader Modal */}
      {activeEssay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="essay-reader-title"
          className="fixed inset-0 z-50 bg-[#111113]/75 backdrop-blur-xs flex justify-end"
          onClick={() => setActiveEssay(null)}
        >
          <div
            className="w-full max-w-[640px] h-full bg-[#FAFAFA] border-l border-[#E4E4E7] overflow-y-auto p-6 md:p-12 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-2 text-xs text-[#52525B]">
                  <span className="font-mono text-[#111113]">{activeEssay.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEssay.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEssay.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEssay.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveEssay(null)}
                  aria-label="Close essay reader"
                  className="w-10 h-10 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#111113] flex items-center justify-center text-[#111113] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2
                id="essay-reader-title"
                className="mt-8 font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#111113]"
                style={{ textWrap: 'balance' }}
              >
                {activeEssay.title}
              </h2>

              <div className="mt-6 space-y-5 text-base leading-[1.7] text-[#3F3F46] max-w-[65ch]">
                {activeEssay.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#E4E4E7] flex items-center justify-between text-xs text-[#52525B]">
              <span>Written by Hassan</span>
              <button
                type="button"
                onClick={() => setActiveEssay(null)}
                className="font-medium text-[#111113] hover:text-[#2563EB] cursor-pointer py-2 px-3"
              >
                Return to Portfolio
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

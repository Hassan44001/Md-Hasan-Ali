import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/portfolioData';

export function PracticeSection() {
  const [expandedIndex, setExpandedIndex] = useState<string>('01.');

  return (
    <section id="practice" className="py-20 md:py-24 border-t border-[#E4E4E7] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Studio Philosophy + Attributable Endorsement */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div>
            <p className="text-sm font-medium text-[#2563EB] mb-2">
              Practice &amp; Method
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111113]"
              style={{ textWrap: 'balance' }}
            >
              Disciplined craft from concept sketch to shipped code.
            </h2>
            <p className="mt-5 text-base leading-[1.65] text-[#52525B] max-w-[46ch]">
              Operating independently between Tokyo and London, Hassan partners
              directly with founders, cultural curators, and engineering teams.
              No account layers—every project is designed, photographed, and
              architected first-hand.
            </p>
          </div>

          {/* Attributable Testimonial adjacent to capability claims */}
          <figure className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7]">
            <blockquote className="text-sm md:text-[15px] leading-relaxed text-[#111113]">
              “Before collaborating with Hassan, our coastal pavilion guide was
              fragmented across four disconnected PDFs and slow web pages.
              Within ten weeks, he unified our spatial wayfinding and digital
              exhibition archive—lifting visitor guide engagement by 38% across
              our first two seasons.”
            </blockquote>
            <figcaption className="mt-4 pt-4 border-t border-[#E4E4E7] text-xs text-[#52525B]">
              <span className="font-semibold text-[#111113]">Kenji Takahashi</span>
              <span aria-hidden="true"> · </span>
              <span>Curatorial Director, Setouchi Architecture Trust</span>
            </figcaption>
          </figure>
        </div>

        {/* Right Column: Editorial Numbered Capabilities Accordion */}
        <div className="lg:col-span-7 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
          {PRACTICE_AREAS.map((area) => {
            const isExpanded = expandedIndex === area.number;
            return (
              <div key={area.number} className="py-6">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedIndex(isExpanded ? '' : area.number)
                  }
                  className="w-full text-left flex items-start justify-between gap-6 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#111113] group-hover:text-[#2563EB] transition-colors">
                      <span className="font-mono text-base font-normal text-[#71717A] mr-3">
                        {area.number}
                      </span>
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#52525B] max-w-[58ch]">
                      {area.summary}
                    </p>
                  </div>

                  <span
                    className="w-9 h-9 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] flex items-center justify-center text-[#111113] shrink-0 mt-0.5 group-hover:border-[#111113] transition-colors"
                    aria-hidden="true"
                  >
                    {isExpanded ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="mt-5 pl-0 md:pl-10 space-y-4">
                    <p className="text-sm leading-[1.65] text-[#3F3F46] max-w-[60ch]">
                      {area.detail}
                    </p>
                    <p className="text-xs font-medium text-[#52525B]">
                      {area.capabilities.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectWork, WorkCategory } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectWork) => void;
  customImages?: Record<string, string>;
}

const CATEGORIES: WorkCategory[] = [
  'All Works',
  'Digital Systems',
  'Editorial',
  'Photography',
];

function SpecimenVisual({ type }: { type: 'grid-specimen' | 'acoustic-diagram' }) {
  if (type === 'grid-specimen') {
    return (
      <div className="w-full h-full bg-[#111113] text-white p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
          <span>SCALE 1 : 1.250</span>
          <span>MEASURE 65CH</span>
        </div>
        <svg
          viewBox="0 0 400 210"
          className="w-full h-auto my-4"
          role="img"
          aria-label="Swiss modular grid geometric proportion diagram"
        >
          <rect x="8" y="8" width="384" height="194" fill="none" stroke="#27272A" strokeWidth="1" />
          <line x1="136" y1="8" x2="136" y2="202" stroke="#27272A" strokeWidth="1" />
          <line x1="264" y1="8" x2="264" y2="202" stroke="#27272A" strokeWidth="1" />
          <line x1="8" y1="74" x2="392" y2="74" stroke="#27272A" strokeWidth="1" />
          <line x1="8" y1="138" x2="392" y2="138" stroke="#27272A" strokeWidth="1" />
          <line x1="8" y1="202" x2="392" y2="8" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="24" y="24" width="96" height="98" fill="#18181B" stroke="#3F3F46" strokeWidth="1" />
          <rect x="152" y="24" width="224" height="34" fill="#2563EB" fillOpacity="0.16" stroke="#2563EB" strokeWidth="1" />
          <text x="164" y="45" fill="#FAFAFA" fontSize="12" fontFamily="monospace">
            Aa Bb Cc — Major Third Ratio
          </text>
          <rect x="152" y="90" width="96" height="96" fill="none" stroke="#52525B" strokeWidth="1" />
          <circle cx="200" cy="138" r="32" fill="none" stroke="#FAFAFA" strokeWidth="1.25" />
        </svg>
        <div className="flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
          <span>BASELINE 8PX</span>
          <span>12-COLUMN CANON</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F4F4F5] text-[#111113] p-8 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono text-[#52525B]">
        <span>RT60 DECAY PROFILE</span>
        <span>63HZ — 8KHZ</span>
      </div>
      <svg
        viewBox="0 0 640 220"
        className="w-full h-auto my-4"
        role="img"
        aria-label="Architectural auditorium acoustic resonance decay waveform diagram"
      >
        <line x1="20" y1="185" x2="620" y2="185" stroke="#D4D4D8" strokeWidth="1" />
        <line x1="20" y1="130" x2="620" y2="130" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="20" y1="75" x2="620" y2="75" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 3" />
        <path
          d="M 20 155 Q 95 25, 175 110 T 330 120 T 485 152 T 620 176"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        <path
          d="M 20 165 Q 110 70, 200 130 T 360 142 T 510 166 T 620 180"
          fill="none"
          stroke="#111113"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        {[80, 160, 240, 320, 400, 480, 560].map((x, idx) => (
          <g key={x}>
            <line x1={x} y1="185" x2={x} y2="192" stroke="#71717A" strokeWidth="1" />
            <text x={x - 10} y="208" fill="#52525B" fontSize="11" fontFamily="monospace">
              {['125', '250', '500', '1k', '2k', '4k', '8k'][idx]}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex items-center justify-between text-xs font-mono text-[#52525B]">
        <span>TARGET 1.42S</span>
        <span>BARBICAN ACOUSTIC LAB</span>
      </div>
    </div>
  );
}

export function WorkShowcase({ onSelectProject, customImages = {} }: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All Works');

  const filteredProjects =
    activeCategory === 'All Works'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#2563EB] mb-2">
              Selected Archive
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111113]"
              style={{ textWrap: 'balance' }}
            >
              Work across systems, print, and space.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] rounded-xl border border-[#E4E4E7] self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isWide =
              project.featuredSpan === 'wide' && activeCategory === 'All Works';
            return (
              <article
                key={project.id}
                className={`group rounded-2xl bg-white border border-[#E4E4E7] overflow-hidden transition-colors duration-150 hover:border-[#111113]/40 flex flex-col ${
                  isWide ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
                >
                  <div
                    className={`w-full overflow-hidden bg-[#F4F4F5] border-b border-[#E4E4E7] ${
                      isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    {(customImages[project.id] || project.imageUrl) ? (
                      <ResilientImage
                        src={customImages[project.id] || project.imageUrl}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    ) : project.svgType ? (
                      <SpecimenVisual type={project.svgType} />
                    ) : null}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <div className="flex items-center gap-2 text-xs text-[#52525B]">
                          <span className="font-mono text-[#111113]">{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{project.year}</span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#71717A] group-hover:text-[#2563EB] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#111113] group-hover:text-[#2563EB] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-[#71717A] pt-3 border-t border-[#F4F4F5]">
                      {project.client} · {project.location}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

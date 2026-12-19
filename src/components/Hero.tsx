import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight, RefreshCw, RotateCcw, Upload } from 'lucide-react';
import { HERO_PORTRAITS, PORTFOLIO_METRICS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onOpenInquiry: () => void;
}

const STORAGE_KEY_PORTRAIT_IDX = 'hassan_hero_portrait_idx';
const STORAGE_KEY_CUSTOM_PHOTO = 'hassan_hero_custom_photo';

const MARQUEE_ITEMS = [
  'Selected Works',
  'Spatial Architecture',
  'Visual Essays',
  'Interactive Systems',
  'Monograph Archive',
  'Tokyo & London',
];

export function Hero({ onOpenInquiry }: HeroProps) {
  const [portraitIndex, setPortraitIndex] = useState(0);
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const savedCustom = localStorage.getItem(STORAGE_KEY_CUSTOM_PHOTO);
      const savedIdx = localStorage.getItem(STORAGE_KEY_PORTRAIT_IDX);
      if (savedCustom) {
        setCustomPhoto(savedCustom);
      } else if (savedIdx !== null) {
        const parsed = Number(savedIdx);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed < HERO_PORTRAITS.length) {
          setPortraitIndex(parsed);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleCyclePortrait = () => {
    const nextIdx = (portraitIndex + 1) % HERO_PORTRAITS.length;
    setCustomPhoto(null);
    setPortraitIndex(nextIdx);
    try {
      localStorage.removeItem(STORAGE_KEY_CUSTOM_PHOTO);
      localStorage.setItem(STORAGE_KEY_PORTRAIT_IDX, String(nextIdx));
    } catch {
      // Ignore storage errors
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomPhoto(reader.result);
        try {
          localStorage.setItem(STORAGE_KEY_CUSTOM_PHOTO, reader.result);
        } catch {
          // Ignore quota exceeded if image is large
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleResetCustom = () => {
    setCustomPhoto(null);
    try {
      localStorage.removeItem(STORAGE_KEY_CUSTOM_PHOTO);
    } catch {
      // Ignore storage errors
    }
  };

  const currentPortrait = HERO_PORTRAITS[portraitIndex];
  const displaySrc = customPhoto || currentPortrait.src;
  const displayAlt = customPhoto
    ? 'Custom uploaded portrait for Hassan'
    : currentPortrait.alt;

  return (
    <section id="top" className="pt-12 md:pt-16">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#52525B] mb-5">
                Creative Direction · Digital Architecture · Tokyo &amp; London
              </p>

              <h1
                className="font-display text-[clamp(2.35rem,4.2vw,3.75rem)] font-semibold tracking-tight leading-[1.06] text-[#111113] max-w-xl"
                style={{ textWrap: 'balance' }}
              >
                Designing quiet systems and visual stories with lasting precision.
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.65] text-[#52525B] max-w-[54ch]">
                Hassan is an independent creative director and product architect
                building enduring digital interfaces, architectural monographs,
                and documentary photography for cultural institutions and design-led studios.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#111113] bg-white border border-[#E4E4E7] hover:border-[#111113] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Commission Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Matching-height Studio Portrait with Photo Controls */}
          <div className="lg:col-span-6">
            <div className="h-[340px] sm:h-[420px] lg:h-full lg:min-h-[460px] w-full rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5] relative group">
              <ResilientImage
                src={displaySrc}
                alt={displayAlt}
                fallbackTitle="Hassan Atelier — Studio Portrait"
                className="w-full h-full object-cover object-center"
              />

              {/* Subtle Photo Controls */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-white/90 truncate">
                  {customPhoto ? 'Custom Portrait' : currentPortrait.label}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCyclePortrait}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111113] bg-white/95 hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Switch Photo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#111113]/85 hover:bg-[#2563EB] border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload</span>
                  </button>

                  {customPhoto && (
                    <button
                      type="button"
                      onClick={handleResetCustom}
                      aria-label="Reset to studio portrait"
                      className="inline-flex items-center justify-center w-9 h-9 text-white bg-[#111113]/85 hover:bg-[#2563EB] border border-white/20 rounded-lg transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    aria-label="Upload custom portrait photo"
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip Below Hero Split */}
        <div className="mt-12 pt-8 pb-10 border-t border-[#E4E4E7] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PORTFOLIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-mono text-2xl md:text-3xl font-medium tracking-tight text-[#111113] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm text-[#52525B]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        className="border-y border-[#E4E4E7] bg-white overflow-hidden py-3.5 select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee text-xs font-medium tracking-wide text-[#52525B]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="flex items-center gap-8 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-[#D4D4D8]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

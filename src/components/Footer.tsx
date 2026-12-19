import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

interface FooterProps {
  onOpenInquiry: () => void;
}

const CONTACT_EMAIL = 'hassan@atelierhassan.com';

export function Footer({ onOpenInquiry }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-[#E4E4E7] bg-white pt-16 pb-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#E4E4E7]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-medium text-[#2563EB]">
              Commissions &amp; Collaborations
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111113] max-w-lg"
              style={{ textWrap: 'balance' }}
            >
              Available for select 2027 digital architecture and editorial commissions.
            </h2>
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#111113] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Open Project Brief</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#111113] bg-[#FAFAFA] border border-[#E4E4E7] hover:border-[#111113] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="text-xs font-medium text-[#71717A]">Index</h3>
              <ul className="space-y-2.5 text-[#111113]">
                <li>
                  <a href="#work" className="hover:text-[#2563EB] transition-colors">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="#practice" className="hover:text-[#2563EB] transition-colors">
                    Practice &amp; Method
                  </a>
                </li>
                <li>
                  <a href="#journal" className="hover:text-[#2563EB] transition-colors">
                    Field Notes
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-medium text-[#71717A]">Studios</h3>
              <ul className="space-y-2.5 text-[#52525B]">
                <li>Tokyo · Shibuya-ku</li>
                <li>London · Clerkenwell</li>
                <li className="font-mono text-xs text-[#111113] pt-1">
                  UTC+9 / UTC+0
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© 2026 Hassan. All works &amp; monographs reserved.</p>
          <p>Designed and engineered in React &amp; TypeScript.</p>
        </div>
      </div>
    </footer>
  );
}

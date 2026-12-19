import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SCOPES = [
  'Digital Product',
  'Art Direction',
  'Monograph / Print',
  'Photography',
];

export function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Digital Product');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setBrief('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      className="fixed inset-0 z-50 bg-[#111113]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-[540px] bg-white rounded-2xl border border-[#E4E4E7] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4E4E7]">
          <div>
            <h2
              id="inquiry-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#111113]"
            >
              Start a Conversation
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              Booking select commissions for Q1 and Q2 2027.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close inquiry modal"
            className="w-10 h-10 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] hover:border-[#111113] flex items-center justify-center text-[#111113] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-11 h-11 rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#111113]">
              Brief Prepared for Hassan
            </h3>
            <p className="text-sm text-[#52525B] max-w-[40ch] mx-auto leading-relaxed">
              Thank you, {name}. Your {scope.toLowerCase()} note has been logged for review. Direct correspondence can also be sent to{' '}
              <a
                href="mailto:hassan@atelierhassan.com"
                className="text-[#2563EB] underline underline-offset-4"
              >
                hassan@atelierhassan.com
              </a>
              .
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#111113] hover:bg-[#2563EB] rounded-lg transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <span className="block text-xs font-medium text-[#52525B] mb-2">
                Discipline Focus
              </span>
              <div className="grid grid-cols-2 gap-2">
                {SCOPES.map((item) => {
                  const active = scope === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'bg-[#111113] text-white border-[#111113]'
                          : 'bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7] hover:border-[#111113]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-[#52525B] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-medium text-[#52525B] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@studio.org"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-brief"
                className="block text-xs font-medium text-[#52525B] mb-1.5"
              >
                Project Context &amp; Timeline
              </label>
              <textarea
                id="inquiry-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share a brief overview of what you are building, key dates, and goals."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#2563EB] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#111113] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer min-h-[42px]"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

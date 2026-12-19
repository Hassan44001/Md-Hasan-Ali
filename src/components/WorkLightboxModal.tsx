import { ChangeEvent, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Upload, X } from 'lucide-react';
import { PROJECTS, ProjectWork } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface WorkLightboxModalProps {
  project: ProjectWork | null;
  customImage?: string;
  onUpdateProjectImage: (projectId: string, dataUrl: string | null) => void;
  onClose: () => void;
  onSelectProject: (project: ProjectWork) => void;
}

export function WorkLightboxModal({
  project,
  customImage,
  onUpdateProjectImage,
  onClose,
  onSelectProject,
}: WorkLightboxModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        const next = PROJECTS[(idx + 1) % PROJECTS.length];
        onSelectProject(next);
      } else if (event.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const activeImage = customImage || project.imageUrl;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateProjectImage(project.id, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-[#111113]/85 backdrop-blur-xs flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1060px] bg-white rounded-2xl border border-[#E4E4E7] overflow-hidden my-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Lightbox Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E4E4E7] bg-[#FAFAFA]">
          <div className="flex items-center gap-2 text-xs text-[#52525B] truncate">
            <span className="font-mono text-[#111113]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.client}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 h-10 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#111113] text-xs font-medium text-[#111113] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Change Photo</span>
            </button>
            {customImage && (
              <button
                type="button"
                onClick={() => onUpdateProjectImage(project.id, null)}
                aria-label="Reset project photo"
                className="w-10 h-10 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#111113] flex items-center justify-center text-[#111113] transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              aria-label="Upload project photo"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              aria-label={`Previous work: ${prevProject.title}`}
              className="w-10 h-10 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#111113] flex items-center justify-center text-[#111113] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              aria-label={`Next work: ${nextProject.title}`}
              className="w-10 h-10 rounded-lg border border-[#E4E4E7] bg-white hover:border-[#111113] flex items-center justify-center text-[#111113] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project viewer"
              className="w-10 h-10 rounded-lg bg-[#111113] hover:bg-[#2563EB] text-white flex items-center justify-center transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Media Stage */}
        {activeImage && (
          <div className="w-full max-h-[54vh] overflow-hidden bg-[#111113] border-b border-[#E4E4E7]">
            <ResilientImage
              src={activeImage}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full max-h-[54vh] object-cover"
            />
          </div>
        )}

        {/* Case Study Details */}
        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2
                id="lightbox-title"
                className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#111113]"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-base text-[#52525B]">{project.subtitle}</p>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#3F3F46]">
              <p>{project.summary}</p>
              <div>
                <h3 className="font-semibold text-[#111113] mb-1">Context &amp; Problem</h3>
                <p>{project.challenge}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#111113] mb-1">Measured Outcome</h3>
                <p>{project.outcome}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[#E4E4E7] lg:pl-8">
            <div>
              <h3 className="text-xs font-medium text-[#71717A] mb-3">
                Technical &amp; Archive Specs
              </h3>
              <dl className="divide-y divide-[#F4F4F5] border-y border-[#F4F4F5]">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#52525B]">{spec.label}</dt>
                    <dd className="font-mono text-xs text-[#111113] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[#71717A] mb-2">
                Deliverables
              </h3>
              <p className="text-sm text-[#111113] leading-relaxed">
                {project.deliverables.join(' · ')}
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs text-[#71717A]">
                {project.client} · {project.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InquiryModal } from './components/InquiryModal';
import { JournalSection } from './components/JournalSection';
import { PracticeSection } from './components/PracticeSection';
import { WorkLightboxModal } from './components/WorkLightboxModal';
import { WorkShowcase } from './components/WorkShowcase';
import { ProjectWork } from './data/portfolioData';

const STORAGE_KEY_PROJECT_IMAGES = 'hassan_custom_project_images';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [customProjectImages, setCustomProjectImages] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PROJECT_IMAGES);
      if (raw) {
        setCustomProjectImages(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleUpdateProjectImage = (projectId: string, dataUrl: string | null) => {
    setCustomProjectImages((prev) => {
      const next = { ...prev };
      if (dataUrl) {
        next[projectId] = dataUrl;
      } else {
        delete next[projectId];
      }
      try {
        localStorage.setItem(STORAGE_KEY_PROJECT_IMAGES, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111113]">
      <Header onOpenInquiry={() => setInquiryOpen(true)} />

      <main className="flex-1">
        <Hero onOpenInquiry={() => setInquiryOpen(true)} />
        <WorkShowcase
          onSelectProject={setSelectedProject}
          customImages={customProjectImages}
        />
        <PracticeSection />
        <JournalSection />
      </main>

      <Footer onOpenInquiry={() => setInquiryOpen(true)} />

      <WorkLightboxModal
        project={selectedProject}
        customImage={selectedProject ? customProjectImages[selectedProject.id] : undefined}
        onUpdateProjectImage={handleUpdateProjectImage}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}

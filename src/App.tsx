import React from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { AnnouncementBar } from './components/AnnouncementBar.tsx';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { AdvantagesSection } from './components/AdvantagesSection.tsx';
import { TahfizhSection } from './components/TahfizhSection.tsx';
import { ProgramsSection } from './components/ProgramsSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { TeachersSection } from './components/TeachersSection.tsx';
import { GallerySection } from './components/GallerySection.tsx';
import { ScheduleSection } from './components/ScheduleSection.tsx';
import { PaymentInfoSection } from './components/PaymentInfoSection.tsx';
import { PpdbSection } from './components/PpdbSection.tsx';
import { NewsSection } from './components/NewsSection.tsx';
import { TestimonialsSection } from './components/TestimonialsSection.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { StudentProgressPortal } from './components/StudentProgressPortal.tsx';
import { ArticleModal } from './components/ArticleModal.tsx';
import { CmsLoginModal } from './components/cms/CmsLoginModal.tsx';
import { CmsLayout } from './components/cms/CmsLayout.tsx';
import { ToastContainer } from './components/ToastContainer.tsx';
import { PwaInstallModal } from './components/PwaInstallModal.tsx';
import { PwaFloatingBanner } from './components/PwaFloatingBanner.tsx';

function MainAppContent() {
  const { isLoading, isPwaModalOpen, setIsPwaModalOpen } = useApp();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFFBEB] via-[#FEF9C3]/50 to-[#F0FDF4] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#16423C] flex items-center justify-center shadow-xl border-2 border-amber-400 p-2 mb-4 animate-bounce">
          <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
            <rect width="64" height="64" rx="14" fill="#16423C"/>
            <path d="M 14 44 C 22 38 28 40 32 42 C 36 40 42 38 50 44 L 50 24 C 42 18 36 20 32 22 C 28 20 22 18 14 24 Z" fill="#ffffff" stroke="#C7A351" strokeWidth="2"/>
            <polygon points="32,9 34,13 38,13 35,16 36,20 32,17 28,20 29,16 26,13 30,13" fill="#C7A351"/>
          </svg>
        </div>
        <h2 className="text-lg font-serif font-bold text-[#16423C] tracking-wide">TK QUR'AN PARA SAHABAT</h2>
        <p className="text-xs text-amber-700 font-bold mt-1">Memuat Data Sekolah & Kurikulum Ceria...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#1E293B]">
      {/* Top Notification / Announcement Bar */}
      <AnnouncementBar />

      {/* Main Sticky Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection />
        <AdvantagesSection />
        <TahfizhSection />
        <ProgramsSection />
        <AboutSection />
        <TeachersSection />
        <GallerySection />
        <ScheduleSection />
        <PaymentInfoSection />
        <PpdbSection />
        <NewsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      {/* School Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />

      {/* PWA Floating Install Prompt */}
      <PwaFloatingBanner onOpenModal={() => setIsPwaModalOpen(true)} />

      {/* Interactive Modals & Portals */}
      <StudentProgressPortal />
      <ArticleModal />
      <PwaInstallModal isOpen={isPwaModalOpen} onClose={() => setIsPwaModalOpen(false)} />
      <CmsLoginModal />
      <CmsLayout />

      {/* Floating Toast Notification Container */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

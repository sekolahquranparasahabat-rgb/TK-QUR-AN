import React, { useState, useEffect } from 'react';
import { Download, Smartphone, X, Sparkles } from 'lucide-react';
import { usePwaInstall } from '../hooks/usePwaInstall.ts';

interface PwaFloatingBannerProps {
  onOpenModal: () => void;
}

export const PwaFloatingBanner: React.FC<PwaFloatingBannerProps> = ({ onOpenModal }) => {
  const { isInstalled, isStandalone } = usePwaInstall();
  const [dismissed, setDismissed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Show banner after 3 seconds if not in standalone and not dismissed
    const timer = setTimeout(() => {
      const isDismissedSession = sessionStorage.getItem('pwa_banner_dismissed');
      if (!isDismissedSession && !isStandalone && !isInstalled) {
        setShowPrompt(true);
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, [isStandalone, isInstalled]);

  if (dismissed || !showPrompt || isStandalone || isInstalled) {
    return null;
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDismissed(true);
    sessionStorage.setItem('pwa_banner_dismissed', 'true');
  };

  return (
    <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 animate-in slide-in-from-bottom-5 duration-300">
      <div
        onClick={onOpenModal}
        className="bg-[#16423C] text-white p-3.5 sm:p-4 rounded-2xl border-2 border-[#C7A351] shadow-2xl flex items-center justify-between gap-3 cursor-pointer hover:bg-[#1A4B44] transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0F2F2B] border border-[#C7A351]/50 flex items-center justify-center text-[#C7A351] p-1.5 shrink-0 group-hover:scale-105 transition-transform">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-serif font-bold text-white">
                Download Aplikasi TK
              </span>
              <span className="bg-[#C7A351] text-[#16423C] text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">
                GRATIS
              </span>
            </div>
            <p className="text-[11px] text-white/80 leading-tight">
              Pasang di HP / Laptop agar mudah dibuka offline.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal();
            }}
            className="bg-[#C7A351] hover:bg-[#b59344] text-[#16423C] font-bold text-xs px-3 py-1.5 rounded-full shadow-xs transition-colors flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Pasang</span>
          </button>
          <button
            onClick={handleDismiss}
            className="p-1 text-white/60 hover:text-white rounded-full transition-colors"
            title="Tutup banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Bell, Sparkles, X, Shield, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const AnnouncementBar: React.FC = () => {
  const { publicData, setIsLoginModalOpen, isLoggedIn, setIsCmsOpen, showToast } = useApp();
  const [isVisible, setIsVisible] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(false);

  const settings = publicData?.settings;
  if (!isVisible || !settings?.announcementActive) return null;

  const handleEnablePush = () => {
    setPushEnabled(true);
    showToast('Notifikasi info sekolah berhasil diaktifkan! Anda akan menerima update kegiatan dan PPDB.', 'success');
  };

  return (
    <div id="announcement-bar" className="bg-[#16423C] text-[#F9F7F2] text-xs sm:text-sm py-2 px-3 sm:px-6 relative z-50 border-b border-[#C7A351]/30 shadow-xs font-sans">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-[280px]">
          <span className="inline-flex items-center gap-1 bg-[#C7A351]/20 text-[#C7A351] font-bold px-2.5 py-0.5 rounded-full text-[11px] border border-[#C7A351]/40 whitespace-nowrap">
            <Sparkles className="w-3 h-3 text-[#C7A351]" />
            INFO RESMI
          </span>
          <p className="text-[#F9F7F2] font-medium truncate text-xs sm:text-sm">
            {settings.announcementText}
          </p>
        </div>

        <div className="flex items-center gap-3 ml-auto text-xs">
          {!pushEnabled ? (
            <button
              onClick={handleEnablePush}
              className="hidden md:inline-flex items-center gap-1 text-[#C7A351] hover:text-[#FDF3E6] bg-[#1E5D53]/60 hover:bg-[#1E5D53] px-2.5 py-1 rounded-md transition-colors border border-[#C7A351]/30 font-medium"
              title="Aktifkan Notifikasi Info Penting"
            >
              <Bell className="w-3.5 h-3.5" />
              Aktifkan Notifikasi
            </button>
          ) : (
            <span className="hidden md:inline-flex items-center gap-1 text-[#C7A351] text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-[#C7A351] animate-pulse"></span>
              Notifikasi Aktif
            </span>
          )}

          <a
            href={`https://wa.me/6285840829386?text=${encodeURIComponent("Assalamu'alaikum Ustadzah Eka, saya ingin konsultasi pendaftaran PPDB TK Qur'an Para Sahabat Kampung Baru.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[#E8E2D6] hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3 text-[#C7A351]" />
            <span>WA: 0858-4082-9386</span>
          </a>

          {isLoggedIn ? (
            <button
              onClick={() => setIsCmsOpen(true)}
              className="inline-flex items-center gap-1 bg-[#C7A351] hover:bg-[#B3903F] text-[#16423C] font-bold px-2.5 py-0.5 rounded-md text-xs transition-colors shadow-xs"
            >
              <Shield className="w-3 h-3" />
              Buka CMS
            </button>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="text-[#E8E2D6]/80 hover:text-white transition-colors underline decoration-[#C7A351]/50 text-xs"
            >
              Login Admin
            </button>
          )}

          <button
            onClick={() => setIsVisible(false)}
            aria-label="Tutup Pengumuman"
            className="text-[#E8E2D6] hover:text-white p-0.5 rounded-sm hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

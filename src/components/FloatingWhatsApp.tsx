import React, { useState } from 'react';
import { MessageCircle, X, Phone, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Popup Menu */}
      {isOpen && (
        <div className="bg-white rounded-3xl p-5 shadow-2xl border border-[#E8E2D6] mb-3 w-72 sm:w-80 animate-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D6] mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#16423C] text-white flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-[#C7A351]" />
              </div>
              <div>
                <h4 className="text-xs font-serif font-bold text-[#16423C]">Konsultasi WhatsApp</h4>
                <span className="text-[10px] text-[#C7A351] font-bold font-sans">Online • Respon Cepat</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#6A7171] hover:text-[#16423C] p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#6A7171] mb-3 leading-relaxed font-sans">
            Silakan pilih kontak asatidz kami untuk konsultasi PPDB dan info sekolah:
          </p>

          <div className="space-y-2 font-sans">
            {/* Ustadzah Eka */}
            <a
              href={`https://wa.me/6285840829386?text=${encodeURIComponent("Assalamu'alaikum Ustadzah Eka, saya ingin konsultasi pendaftaran PPDB TK Qur'an Para Sahabat Kampung Baru.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F9F7F2] hover:bg-[#E7F0ED] border border-[#E8E2D6] transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#16423C] text-white flex items-center justify-center font-bold text-xs">
                EL
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-bold text-[#16423C] truncate">Ustadzah Eka Lusiana</h5>
                <span className="text-[11px] text-[#6A7171]">Kepala Sekolah & PPDB</span>
              </div>
            </a>

            {/* Ustadz Ilyas */}
            <a
              href={`https://wa.me/6281261757985?text=${encodeURIComponent("Assalamu'alaikum Ustadz Ilyas, saya ingin konsultasi mengenai program tahfizh Al-Qur'an TK Qur'an Para Sahabat Kampung Baru.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#FDF3E6] hover:bg-[#FCECD7] border border-[#E8DCC2] transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#C7A351] text-white flex items-center justify-center font-bold text-xs">
                IY
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-bold text-[#16423C] truncate">Ustadz Ilyas Hasim Yusuf</h5>
                <span className="text-[11px] text-[#C7A351] font-bold">Pengelola & Pembina Tahfizh</span>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#16423C] hover:bg-[#1E5D53] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 border-2 border-white focus:outline-none"
        aria-label="Chat WhatsApp Sekolah"
        title="Chat WhatsApp Sekolah"
      >
        {isOpen ? (
          <X className="w-7 h-7" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-7 h-7 text-[#C7A351]" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#C7A351] border-2 border-[#16423C]"></span>
          </div>
        )}
      </button>
    </div>
  );
};

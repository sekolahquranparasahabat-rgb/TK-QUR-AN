import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const FaqSection: React.FC = () => {
  const { publicData } = useApp();
  const faqs = publicData?.faqs || [];
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-[#E8E2D6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            TANYA JAWAB UMUM
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Temukan jawaban lengkap seputar sistem pembelajaran, hafalan tahfizh, biaya PPDB, dan fasilitas di TK Qur'an Para Sahabat Kampung Baru.
          </p>
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-4 mb-12">
          {faqs.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#F9F7F2] rounded-2xl border border-[#E8E2D6] overflow-hidden transition-all duration-200 shadow-2xs"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left gap-4 hover:bg-white/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-[#C7A351] bg-[#FDF3E6] px-3 py-1 rounded-full border border-[#E8DCC2] shrink-0 hidden sm:inline font-sans">
                      {item.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#16423C] leading-snug">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#16423C] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-[#6A7171] leading-relaxed border-t border-[#E8E2D6] bg-white/60 font-sans">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="bg-[#16423C] text-white rounded-3xl p-6 sm:p-8 text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-[#1E5D53]">
          <div className="text-left">
            <h4 className="text-lg font-serif font-bold text-white mb-1">
              Masih Ada Pertanyaan yang Belum Terjawab?
            </h4>
            <p className="text-xs sm:text-sm text-[#E7F0ED]/90 font-sans">
              Tim panitia PPDB kami siap membantu dan memberikan penjelasan ramah kepada Ayah & Bunda.
            </p>
          </div>

          <a
            href={`https://wa.me/6285840829386?text=${encodeURIComponent("Assalamu'alaikum Ustadzah Eka, saya ingin bertanya lebih lanjut mengenai pendaftaran siswa baru.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold px-6 py-3 rounded-full shadow-md transition-colors text-xs sm:text-sm font-sans"
          >
            <Phone className="w-4 h-4" />
            <span>Chat Langsung via WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};

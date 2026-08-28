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
    <section id="faq" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0F9FF] via-white to-[#F0FDF4] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Cheerful background ambient glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-sky-800 bg-sky-100 border border-sky-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            💡 TANYA JAWAB UMUM
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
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
                className="bg-white rounded-3xl border-2 border-sky-100 hover:border-amber-300 overflow-hidden transition-all duration-200 shadow-xs hover:shadow-md"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left gap-4 hover:bg-amber-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 shrink-0 hidden sm:inline font-sans shadow-2xs">
                      {item.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#16423C] leading-snug">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-slate-100 bg-sky-50/40 font-sans">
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

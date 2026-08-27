import React, { useState } from 'react';
import { BookOpen, Ear, MessageSquare, Brain, RotateCcw, CheckCircle2, Award, Volume2, Sparkles, Check, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const TahfizhSection: React.FC = () => {
  const { publicData, setIsPpdbModalOpen } = useApp();
  const tahfizhTracks = publicData?.tahfizh || [];
  const [selectedTrackId, setSelectedTrackId] = useState<string>(tahfizhTracks[0]?.id || 'tahfizh-1');
  const [isPlayingTalaqqi, setIsPlayingTalaqqi] = useState(false);

  const activeTrack = tahfizhTracks.find(t => t.id === selectedTrackId) || tahfizhTracks[0];

  const journeySteps = [
    { step: 1, label: "Mendengar", sublabel: "(Sima'i)", desc: "Mendengarkan lantunan ayat dengan makhraj fasih dari ustadzah.", icon: Ear, color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
    { step: 2, label: "Menirukan", sublabel: "(Talaqqi)", desc: "Menirukan lafadz ayat berulang-ulang bersama kawan sekelas.", icon: MessageSquare, color: "text-teal-700 bg-teal-50 border-teal-200" },
    { step: 3, label: "Menghafal", sublabel: "(Hifdz)", desc: "Menyimpan ayat dalam memori melalui ritme nada menyenangkan.", icon: Brain, color: "text-amber-700 bg-amber-50 border-amber-200" },
    { step: 4, label: "Murajaah", sublabel: "(Pengulangan)", desc: "Mengulang hafalan surat kemarin sebelum memulai ayat baru.", icon: RotateCcw, color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
    { step: 5, label: "Evaluasi", sublabel: "(Simakan)", desc: "Menyimak hafalan santri secara privat dengan senyum & kasih sayang.", icon: CheckCircle2, color: "text-teal-700 bg-teal-50 border-teal-200" },
    { step: 6, label: "Apresiasi", sublabel: "(Bintang Prestasi)", desc: "Pemberian mahkota/bintang mutaba'ah untuk motivasi ananda.", icon: Award, color: "text-amber-700 bg-amber-50 border-amber-200" }
  ];

  const handleToggleAudio = () => {
    setIsPlayingTalaqqi(!isPlayingTalaqqi);
  };

  return (
    <section id="tahfizh" className="py-16 sm:py-24 bg-[#16423C] text-white relative overflow-hidden">
      {/* Background Subtle Elements */}
      <div className="absolute inset-0 bg-pine-pattern opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-[#C7A351]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#1E5D53]/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C7A351]/20 text-[#C7A351] text-xs sm:text-sm font-bold border border-[#C7A351]/40 mb-4 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#C7A351]" />
            <span>PROGRAM UNGGULAN UTAMA</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Tahfizh Al-Qur'an Usia Dini
          </h2>
          
          <p className="text-base sm:text-lg text-[#E8E2D6] font-normal font-sans">
            Dekat dengan Al-Qur'an Sejak Kecil — Membangun fitrah cinta Al-Qur'an melalui metode bertahap, mudah, dan penuh kegembiraan.
          </p>
        </div>

        {/* 6 Steps Visual Journey */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C7A351]">
              ALUR METODOLOGI BELAJAR
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              Visual Perjalanan Tahfizh Santri
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {journeySteps.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#1E5D53]/40 backdrop-blur-xs border border-[#BBD0CA]/30 hover:border-[#C7A351]/60 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-7 h-7 rounded-full bg-[#C7A351] text-[#16423C] text-xs font-extrabold flex items-center justify-center mb-3 shadow-xs">
                    {step.step}
                  </div>
                  
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 border ${step.color} group-hover:scale-105 transition-transform`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h4 className="text-sm font-bold text-white mb-0.5">
                    {step.label}
                  </h4>
                  <span className="text-[11px] font-semibold text-[#C7A351] mb-2">
                    {step.sublabel}
                  </span>
                  
                  <p className="text-[11px] text-[#E8E2D6]/85 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tahfizh Level Selector Tabs & Track Card */}
        {tahfizhTracks.length > 0 && (
          <div className="bg-[#F9F7F2] text-[#2C3333] rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-xl">
            
            {/* Level Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-[#E8E2D6]">
              {tahfizhTracks.map((track) => (
                <button
                  key={track.id}
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                    (selectedTrackId === track.id || (!selectedTrackId && track.id === tahfizhTracks[0].id))
                      ? 'bg-[#16423C] text-white shadow-sm'
                      : 'bg-white text-[#2C3333] border border-[#E8E2D6] hover:bg-[#E7F0ED]'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{track.title}</span>
                </button>
              ))}
            </div>

            {/* Active Track Details Grid */}
            {activeTrack && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Col: Info & Methodology */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#E7F0ED] text-[#16423C] border border-[#BBD0CA] text-xs font-bold mb-2">
                      Jenjang: {activeTrack.targetLevel}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#16423C] leading-snug">
                      {activeTrack.title}
                    </h3>
                    <p className="text-sm text-[#6A7171] mt-2 leading-relaxed font-sans">
                      {activeTrack.description}
                    </p>
                  </div>

                  {/* Daily Methods */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E2D6]">
                    <h4 className="text-xs font-bold uppercase text-[#16423C] tracking-wider mb-3 flex items-center gap-1.5 font-sans">
                      <Sparkles className="w-3.5 h-3.5 text-[#C7A351]" />
                      Metode & Pembiasaan Harian:
                    </h4>
                    <div className="space-y-2">
                      {activeTrack.dailyMethods.map((m, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-2 text-xs sm:text-sm text-[#2C3333]">
                          <Check className="w-4 h-4 text-[#16423C] shrink-0 stroke-[3]" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Schedule */}
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-[#2C3333] bg-white border border-[#E8E2D6] px-4 py-3 rounded-xl">
                    <span className="font-bold text-[#16423C]">Jadwal Kelas:</span>
                    <span>{activeTrack.schedule}</span>
                  </div>
                </div>

                {/* Right Col: Target Surahs Box */}
                <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#E8E2D6] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-bold text-[#16423C] uppercase tracking-wide flex items-center gap-2 font-sans">
                        <Award className="w-4 h-4 text-[#C7A351]" />
                        Target Surat Hafalan:
                      </h4>
                      <span className="text-xs font-bold text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-3 py-0.5 rounded-full">
                        {activeTrack.targetSurahs.length} Surat
                      </span>
                    </div>

                    {/* Surah Pills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {activeTrack.targetSurahs.map((surah, sIdx) => (
                        <span
                          key={sIdx}
                          className="bg-[#F9F7F2] px-3 py-1.5 rounded-full text-xs font-medium text-[#2C3333] border border-[#E8E2D6] flex items-center gap-1.5"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#16423C]"></span>
                          <span>{surah}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Box */}
                  <div className="pt-4 border-t border-[#E8E2D6] flex flex-col sm:flex-row items-center gap-3">
                    <button
                      onClick={() => setIsPpdbModalOpen(true)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white text-xs font-bold px-4 py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all font-sans"
                    >
                      <span>Daftarkan Ananda ke Program Ini</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
};

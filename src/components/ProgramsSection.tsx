import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  HeartHandshake,
  Sun,
  Languages,
  Palette,
  Compass,
  GraduationCap,
  TreePine,
  Check,
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import type { ProgramItem } from '../types/index.ts';

const iconMap: Record<string, any> = {
  BookOpen,
  Sparkles,
  HeartHandshake,
  Sun,
  Languages,
  Palette,
  Compass,
  GraduationCap,
  TreePine
};

export const ProgramsSection: React.FC = () => {
  const { publicData, setIsPpdbModalOpen } = useApp();
  const programs = publicData?.programs || [];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Program' },
    { id: 'quran', label: "Qur'an & Tahsin" },
    { id: 'adab', label: 'Adab & Ibadah' },
    { id: 'akademik', label: 'Sains & Bahasa' },
    { id: 'kreativitas', label: 'Seni & Kreativitas' },
    { id: 'motorik', label: 'Outdoor & Motorik' }
  ];

  const filteredPrograms = activeCategory === 'all'
    ? programs
    : programs.filter(p => p.category === activeCategory);

  return (
    <section id="program" className="py-16 sm:py-24 bg-[#F9F7F2] border-b border-[#E8E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            KURIKULUM & AKTIVITAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Program Pendidikan Terpadu
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Menyelaraskan pendidikan nilai Qur'ani, pembentukan adab, kematangan kognitif, stimulasi motorik, dan kebahagiaan anak usia dini.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#16423C] text-white shadow-sm'
                  : 'bg-white text-[#2C3333] hover:bg-[#E7F0ED] hover:text-[#16423C] border border-[#E8E2D6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Programs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((prog) => {
            const IconComp = iconMap[prog.iconName] || BookOpen;
            return (
              <div
                key={prog.id}
                className="bg-white rounded-2xl p-6 border border-[#E8E2D6] hover:border-[#BBD0CA] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#E7F0ED] text-[#16423C] border border-[#BBD0CA] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-3 py-1 rounded-full">
                      {prog.ageGroup}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#16423C] mb-2 group-hover:text-[#1E5D53] transition-colors">
                    {prog.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed mb-4 font-sans">
                    {prog.shortDesc}
                  </p>
                </div>

                <div>
                  {/* Objectives Checklist */}
                  <div className="pt-3 border-t border-[#E8E2D6] space-y-1.5 mb-4">
                    {prog.objectives.slice(0, 3).map((obj, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-2 text-xs text-[#2C3333]">
                        <Check className="w-3.5 h-3.5 text-[#16423C] shrink-0 stroke-[3]" />
                        <span className="truncate">{obj}</span>
                      </div>
                    ))}
                  </div>

                  {/* Trigger Detail Modal */}
                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#16423C] bg-[#E7F0ED] hover:bg-[#D3E4DF] py-2.5 rounded-full border border-[#BBD0CA] transition-colors"
                  >
                    <span>Lihat Rincian Program</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Program Detail Modal */}
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-[#F9F7F2] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D6] relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-3 py-1 rounded-full">
                  Usia: {selectedProgram.ageGroup}
                </span>
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="text-slate-400 hover:text-slate-700 text-sm font-bold bg-white border border-[#E8E2D6] w-8 h-8 rounded-full flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-2xl font-serif font-bold text-[#16423C] mb-2">
                {selectedProgram.title}
              </h3>
              
              <p className="text-sm text-[#6A7171] leading-relaxed mb-6 font-sans">
                {selectedProgram.fullDesc || selectedProgram.shortDesc}
              </p>

              <div className="bg-white rounded-2xl p-4 border border-[#E8E2D6] mb-6">
                <h4 className="text-xs font-bold uppercase text-[#16423C] tracking-wider mb-2.5 font-sans">
                  Target Capaian Pembelajaran:
                </h4>
                <div className="space-y-2">
                  {selectedProgram.objectives.map((obj, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#2C3333]">
                      <div className="w-4 h-4 rounded-full bg-[#E7F0ED] text-[#16423C] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedProgram(null);
                    setIsPpdbModalOpen(true);
                  }}
                  className="flex-1 bg-[#C7A351] hover:bg-[#B3903F] text-white text-xs font-bold py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-colors"
                >
                  Daftar PPDB Sekarang
                </button>
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="px-5 py-3 rounded-full border border-[#E8E2D6] bg-white text-[#2C3333] text-xs font-bold hover:bg-[#E7F0ED] transition-colors"
                >
                  Tutup
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

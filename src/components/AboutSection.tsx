import React from 'react';
import { Award, CheckCircle, Heart, Building, Shield, FileCheck, Quote } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const AboutSection: React.FC = () => {
  const { publicData } = useApp();
  const settings = publicData?.settings;

  return (
    <section id="tentang" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0F9FF] via-white to-[#FFFDF7] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Cheerful background decorative ambient glows */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-amber-100/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold uppercase tracking-widest text-sky-800 bg-sky-100 border border-sky-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            🌸 PROFIL & LEGALITAS RESMI
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Tentang TK Qur'an Para Sahabat
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Mengenal lebih dekat visi mulia, sejarah pendirian, nilai-nilai pembinaan, dan komitmen kami dalam mencetak generasi Qur'ani di Batang Hari, Jambi.
          </p>
        </div>

        {/* Headmaster Welcome Card */}
        <div className="bg-gradient-to-br from-[#16423C] via-[#1E5D53] to-[#16423C] text-white rounded-3xl p-6 sm:p-10 mb-16 shadow-2xl border-2 border-amber-300/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Headmaster Photo */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-4 border-amber-400/90 shadow-2xl mb-4 bg-[#1E5D53]">
                <img
                  src={settings?.headmasterPhoto || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"}
                  alt={settings?.headmasterName || "Kepala Sekolah"}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {settings?.headmasterName || "Ustadzah Eka Lusiana, S.Pd., C,EQT."}
              </h3>
              <p className="text-xs text-amber-300 font-bold font-sans">
                {settings?.headmasterTitle || "Kepala Sekolah TK Qur'an Para Sahabat"}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#E8E2D6] bg-black/25 px-3 py-1 rounded-full border border-amber-300/30 font-sans">
                <span>Admin : Ustadz Ilyas Hasim Yusuf, S.Pd., C,EQT.</span>
              </div>
            </div>

            {/* Welcome Speech Text */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="flex items-center gap-2 text-amber-300 font-arabic text-xl sm:text-2xl">
                <span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
              </div>
              
              <div className="relative">
                <Quote className="w-8 h-8 text-amber-300/40 absolute -top-4 -left-2 pointer-events-none" />
                <p className="text-sm sm:text-base text-[#F9F7F2] leading-relaxed pl-6 italic font-sans">
                  "{settings?.headmasterWelcome || "Selamat datang di TK Qur'an Para Sahabat Kampung Baru. Kami mendampingi ananda dengan penuh cinta, keteladanan akhlak, dan suasana bermain yang sarat nilai-nilai Qur'ani."}"
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-700/50 flex flex-wrap gap-4 text-xs text-[#E8E2D6] font-sans">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-amber-300" />
                  <span>Lingkungan Aman & Ramah Anak</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>Pendidikan Adab Nabawiyah</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-amber-300" />
                  <span>Kurikulum Terintegrasi</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Vision, Mission, and History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* History & Profile */}
          <div className="bg-sky-50/70 rounded-3xl p-6 sm:p-8 border-2 border-sky-200 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center border border-sky-300">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#16423C]">
                  Sejarah & Profil Sekolah
                </h3>
              </div>
              
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4 font-sans">
                {settings?.history}
              </p>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-sans">
                {settings?.profileText}
              </p>
            </div>

            {/* Legal Status Pill */}
            <div className="mt-6 pt-4 border-t border-sky-200/80 flex flex-wrap items-center gap-2 text-xs font-bold text-[#16423C] bg-white p-3 rounded-2xl border border-sky-200 font-sans shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>{settings?.legalityNpsn}</span>
              <span className="text-sky-300">•</span>
              <span>{settings?.legalityDecree}</span>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="bg-amber-50/70 rounded-3xl p-6 sm:p-8 border-2 border-amber-200 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300">
                  <Heart className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#16423C]">
                  Visi & Misi Sekolah
                </h3>
              </div>

              {/* Vision */}
              <div className="bg-white rounded-2xl p-4 border border-amber-200 mb-4 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block mb-1 font-sans">
                  🌟 VISI KAMI:
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#1E293B] leading-relaxed font-sans">
                  "{settings?.vision}"
                </p>
              </div>

              {/* Mission */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900/70 block mb-2 font-sans">
                  🎯 MISI KAMI:
                </span>
                <div className="space-y-2">
                  {settings?.mission.map((m, mIdx) => (
                    <div key={mIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] font-sans">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-300">
                        <CheckCircle className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { Award, CheckCircle, Heart, Building, Shield, FileCheck, Quote } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const AboutSection: React.FC = () => {
  const { publicData } = useApp();
  const settings = publicData?.settings;

  return (
    <section id="tentang" className="py-16 sm:py-24 bg-white border-b border-[#E8E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            PROFIL & LEGALITAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Tentang TK Qur'an Para Sahabat
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Mengenal lebih dekat visi mulia, sejarah pendirian, nilai-nilai pembinaan, dan komitmen kami dalam mencetak generasi Qur'ani di Batang Hari, Jambi.
          </p>
        </div>

        {/* Headmaster Welcome Card */}
        <div className="bg-[#16423C] text-white rounded-3xl p-6 sm:p-10 mb-16 shadow-xl border border-[#BBD0CA]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C7A351]/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Headmaster Photo */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-4 border-[#C7A351]/80 shadow-2xl mb-4 bg-[#1E5D53]">
                <img
                  src={settings?.headmasterPhoto || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"}
                  alt={settings?.headmasterName || "Kepala Sekolah"}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {settings?.headmasterName || "Ustadzah Eka Lusiana, S.Pd., C,EQT."}
              </h3>
              <p className="text-xs text-[#C7A351] font-medium font-sans">
                {settings?.headmasterTitle || "Kepala Sekolah TK Qur'an Para Sahabat"}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#E8E2D6] bg-[#1E5D53]/80 px-3 py-1 rounded-full border border-[#BBD0CA]/30 font-sans">
                <span>Admin : Ustadz Ilyas Hasim Yusuf, S.Pd., C,EQT.</span>
              </div>
            </div>

            {/* Welcome Speech Text */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="flex items-center gap-2 text-[#C7A351] font-arabic text-xl sm:text-2xl">
                <span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
              </div>
              
              <div className="relative">
                <Quote className="w-8 h-8 text-[#C7A351]/30 absolute -top-4 -left-2 pointer-events-none" />
                <p className="text-sm sm:text-base text-[#F9F7F2] leading-relaxed pl-6 italic font-sans">
                  "{settings?.headmasterWelcome || "Selamat datang di TK Qur'an Para Sahabat Kampung Baru. Kami mendampingi ananda dengan penuh cinta, keteladanan akhlak, dan suasana bermain yang sarat nilai-nilai Qur'ani."}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#BBD0CA]/30 flex flex-wrap gap-4 text-xs text-[#E8E2D6] font-sans">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#C7A351]" />
                  <span>Lingkungan Aman & Ramah Anak</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#C7A351]" />
                  <span>Pendidikan Adab Nabawiyah</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-[#C7A351]" />
                  <span>Kurikulum Terintegrasi</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Vision, Mission, and History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* History & Profile */}
          <div className="bg-[#F9F7F2] rounded-3xl p-6 sm:p-8 border border-[#E8E2D6] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#E7F0ED] text-[#16423C] flex items-center justify-center border border-[#BBD0CA]">
                  <Building className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#16423C]">
                  Sejarah & Profil Sekolah
                </h3>
              </div>
              
              <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed mb-4 font-sans">
                {settings?.history}
              </p>
              <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed font-sans">
                {settings?.profileText}
              </p>
            </div>

            {/* Legal Status Pill */}
            <div className="mt-6 pt-4 border-t border-[#E8E2D6] flex flex-wrap items-center gap-2 text-xs font-semibold text-[#16423C] bg-white p-3 rounded-xl border border-[#E8E2D6] font-sans">
              <span className="w-2 h-2 rounded-full bg-[#16423C]"></span>
              <span>{settings?.legalityNpsn}</span>
              <span className="text-[#6A7171]">•</span>
              <span>{settings?.legalityDecree}</span>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="bg-[#F9F7F2] rounded-3xl p-6 sm:p-8 border border-[#E8E2D6] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#FDF3E6] text-[#C7A351] flex items-center justify-center border border-[#E8DCC2]">
                  <Heart className="w-5 h-5 text-[#C7A351]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#16423C]">
                  Visi & Misi Sekolah
                </h3>
              </div>

              {/* Vision */}
              <div className="bg-white rounded-2xl p-4 border border-[#E8E2D6] mb-4 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#16423C] block mb-1 font-sans">
                  VISI KAMI:
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#2C3333] leading-relaxed font-sans">
                  "{settings?.vision}"
                </p>
              </div>

              {/* Mission */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6A7171] block mb-2 font-sans">
                  MISI KAMI:
                </span>
                <div className="space-y-2">
                  {settings?.mission.map((m, mIdx) => (
                    <div key={mIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2C3333] font-sans">
                      <div className="w-4 h-4 rounded-full bg-[#E7F0ED] text-[#16423C] flex items-center justify-center shrink-0 mt-0.5">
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

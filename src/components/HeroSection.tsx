import React from 'react';
import { Sparkles, BookOpen, Heart, ShieldCheck, Smile, ArrowRight, Phone, Award, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const HeroSection: React.FC = () => {
  const { publicData, setIsPpdbModalOpen } = useApp();
  const settings = publicData?.settings;
  const stats = publicData?.stats;

  const defaultBadges = [
    { label: "Tahfizh Qur'an", icon: BookOpen, color: "bg-[#E7F0ED] text-[#16423C] border-[#BBD0CA]" },
    { label: "Pendidikan Adab", icon: Heart, color: "bg-[#FDF3E6] text-[#C7A351] border-[#E8DCC2]" },
    { label: "Pembiasaan Ibadah", icon: ShieldCheck, color: "bg-[#E7F0ED] text-[#16423C] border-[#BBD0CA]" },
    { label: "Belajar Menyenangkan", icon: Smile, color: "bg-[#FDF3E6] text-[#C7A351] border-[#E8DCC2]" }
  ];

  return (
    <section id="beranda" className="relative overflow-hidden bg-islamic-pattern pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#E8E2D6]">
      {/* Subtle decorative background blur */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#16423C]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-[#C7A351]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Hero Content & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* School Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F0ED] border border-[#BBD0CA] text-[#16423C] text-xs sm:text-sm font-bold mb-4 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#16423C] animate-ping"></span>
              <span>{settings?.tagline || "Tumbuh Bersama Al-Qur'an, Beradab Sejak Dini"}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] font-serif font-bold text-[#16423C] leading-[1.18] tracking-tight mb-4">
              {settings?.heroHeadline || "Menumbuhkan Generasi Qur'ani Sejak Usia Dini"}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#6A7171] leading-relaxed mb-6 font-normal max-w-2xl font-sans">
              {settings?.heroSubheadline || "Mendampingi ananda mencintai Al-Qur'an, menghafalnya, membiasakan ibadah, membangun adab, serta belajar melalui pengalaman yang menyenangkan."}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
              {defaultBadges.map((badge, idx) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={idx}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border shadow-2xs ${badge.color}`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
              {/* CTA 1: PPDB Online (Gold Theme Button) */}
              <button
                onClick={() => setIsPpdbModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-[#C7A351]/25 transition-all transform hover:-translate-y-0.5 text-sm sm:text-base border border-[#C7A351]"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>{settings?.primaryCtaText || "Daftar PPDB Online"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* CTA 2: Konsultasi Sekolah */}
              <a
                href={`https://wa.me/6285840829386?text=${encodeURIComponent("Assalamu'alaikum Ustadzah Eka, saya orang tua calon siswa ingin berkonsultasi mengenai program TK Qur'an Para Sahabat Kampung Baru.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E7F0ED] text-[#16423C] font-bold px-6 py-3.5 rounded-full border-2 border-[#16423C] shadow-xs transition-all text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 text-[#16423C]" />
                <span>{settings?.secondaryCtaText || "Konsultasi Sekolah"}</span>
              </a>

              {/* CTA 3: Program Unggulan */}
              <a
                href="#tahfizh"
                className="inline-flex items-center justify-center gap-1 text-[#6A7171] hover:text-[#16423C] font-semibold px-4 py-3.5 text-xs sm:text-sm underline decoration-[#C7A351] underline-offset-4 transition-colors"
              >
                <span>{settings?.thirdCtaText || "Lihat Program Unggulan"}</span>
                <span>↓</span>
              </a>
            </div>

            {/* Quick Trust Highlights */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#E8E2D6] w-full max-w-xl">
              <div>
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#16423C]">
                  {stats?.tahfizhSurahTarget || 20}+
                </span>
                <span className="text-xs text-[#6A7171] font-medium">Target Hafalan Juz 30</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#C7A351]">1 : 8</span>
                <span className="text-xs text-[#6A7171] font-medium">Rasio Guru & Murid</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#16423C]">100%</span>
                <span className="text-xs text-[#6A7171] font-medium">Metode Ramah Anak</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Photo Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#16423C]">
                <img
                  src={settings?.heroImage || "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80"}
                  alt="Aktivitas Belajar Santri TK Qur'an Para Sahabat Kampung Baru"
                  className="w-full h-80 sm:h-96 object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                
                {/* Gradient overlay on bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#16423C]/90 via-transparent to-transparent"></div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-[#C7A351] text-[#16423C] font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full">
                      Penerimaan Santri Baru
                    </span>
                    <span className="text-xs text-[#E8E2D6] font-medium">
                      T.A {settings?.academicYear || "2025/2026"}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-serif font-bold text-white leading-snug">
                    Desa Kampung Baru, Muara Tembesi, Batang Hari
                  </h2>
                </div>
              </div>

              {/* Floating Badge 1: Tahfizh Bertahap */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white rounded-2xl p-3.5 shadow-xl border border-[#E8E2D6] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E7F0ED] text-[#16423C] flex items-center justify-center">
                  <Award className="w-6 h-6 text-[#16423C]" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#16423C]">Metode Talaqqi</span>
                  <span className="text-[11px] text-[#C7A351] font-medium">Menyenangkan & Tartil</span>
                </div>
              </div>

              {/* Floating Badge 2: Quota & Status */}
              <div className="absolute -bottom-5 -right-4 sm:-bottom-6 sm:-right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-xl border border-[#E8DCC2] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FDF3E6] text-[#C7A351] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#C7A351]" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#16423C]">Status PPDB: {settings?.ppdbStatus || "BUKA"}</span>
                  <span className="text-[11px] text-[#6A7171] font-medium">
                    Kuota Tersedia: {settings?.ppdbQuota || 40} Santri
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

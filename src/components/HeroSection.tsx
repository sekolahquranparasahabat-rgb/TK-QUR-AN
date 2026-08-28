import React from 'react';
import { Sparkles, BookOpen, Heart, ShieldCheck, Smile, ArrowRight, Phone, Award, CheckCircle2, Sun, Cloud, Star } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const HeroSection: React.FC = () => {
  const { publicData, setIsPpdbModalOpen } = useApp();
  const settings = publicData?.settings;
  const stats = publicData?.stats;

  const defaultBadges = [
    { label: "Tahfizh Qur'an", icon: BookOpen, color: "bg-emerald-50 text-emerald-800 border-emerald-200" },
    { label: "Pendidikan Adab", icon: Heart, color: "bg-amber-50 text-amber-800 border-amber-200" },
    { label: "Pembiasaan Ibadah", icon: ShieldCheck, color: "bg-sky-50 text-sky-800 border-sky-200" },
    { label: "Belajar Menyenangkan", icon: Smile, color: "bg-orange-50 text-orange-800 border-orange-200" }
  ];

  return (
    <section id="beranda" className="relative overflow-hidden bg-gradient-to-b from-[#FFFBEB] via-[#FEF9C3]/40 to-[#F0FDF4] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#FDE68A]">
      {/* Cheerful Playful Ambient Glows & Elements */}
      <div className="absolute top-0 right-10 -mt-10 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-sky-200/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating Child-Friendly Cute Elements */}
      <div className="hidden lg:block absolute top-12 left-8 text-amber-400/80 animate-float-slow pointer-events-none">
        <Sun className="w-12 h-12 text-amber-400 drop-shadow-sm animate-spin" style={{ animationDuration: '25s' }} />
      </div>
      <div className="hidden lg:block absolute top-20 right-16 text-sky-300/80 animate-float-slow pointer-events-none" style={{ animationDelay: '1.5s' }}>
        <Cloud className="w-14 h-14 text-sky-300 drop-shadow-sm" />
      </div>
      <div className="hidden sm:block absolute bottom-12 left-1/4 text-amber-300/80 animate-bounce pointer-events-none" style={{ animationDuration: '4s' }}>
        <Star className="w-6 h-6 fill-amber-300 text-amber-400" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Hero Content & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* School Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-[#16423C] text-xs sm:text-sm font-bold mb-4 shadow-xs">
              <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-ping"></span>
              <span className="text-amber-900 font-bold">✨ {settings?.tagline || "Tumbuh Bersama Al-Qur'an, Beradab Sejak Dini"}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] font-serif font-bold text-[#16423C] leading-[1.18] tracking-tight mb-4">
              {settings?.heroHeadline || "Menumbuhkan Generasi Qur'ani Sejak Usia Dini"}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#334155] leading-relaxed mb-6 font-normal max-w-2xl font-sans">
              {settings?.heroSubheadline || "Mendampingi ananda mencintai Al-Qur'an, menghafalnya, membiasakan ibadah, membangun adab, serta belajar melalui pengalaman yang menyenangkan dan penuh kasih sayang."}
            </p>

            {/* Badges with bright, cheerful playful tones */}
            <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
              {defaultBadges.map((badge, idx) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={idx}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border shadow-xs transition-transform hover:scale-105 ${badge.color}`}
                  >
                    <IconComponent className="w-4 h-4 shrink-0" />
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
              {/* CTA 1: PPDB Online (Bright Warm Sun Amber Theme Button) */}
              <button
                onClick={() => setIsPpdbModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-amber-500/30 transition-all transform hover:-translate-y-0.5 text-sm sm:text-base border border-amber-400"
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
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-[#16423C] font-bold px-6 py-3.5 rounded-full border-2 border-[#16423C] shadow-xs transition-all text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 text-[#16423C]" />
                <span>{settings?.secondaryCtaText || "Konsultasi Sekolah"}</span>
              </a>

              {/* CTA 3: Program Unggulan */}
              <a
                href="#tahfizh"
                className="inline-flex items-center justify-center gap-1 text-[#475569] hover:text-[#16423C] font-bold px-4 py-3.5 text-xs sm:text-sm underline decoration-amber-400 underline-offset-4 transition-colors"
              >
                <span>{settings?.thirdCtaText || "Lihat Program Unggulan"}</span>
                <span>↓</span>
              </a>
            </div>

            {/* Quick Trust Highlights with Cheerful Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-amber-200/80 w-full max-w-xl">
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-amber-200 shadow-2xs text-center">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#16423C]">
                  {stats?.tahfizhSurahTarget || 20}+
                </span>
                <span className="text-[11px] text-[#475569] font-semibold">Target Hafalan Juz 30</span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-amber-200 shadow-2xs text-center">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-amber-600">1 : 8</span>
                <span className="text-[11px] text-[#475569] font-semibold">Rasio Guru & Murid</span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-amber-200 shadow-2xs text-center">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-emerald-700">100%</span>
                <span className="text-[11px] text-[#475569] font-semibold">Metode Ramah Anak</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Photo Card with Cheerful Border */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#16423C]">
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
                    <span className="bg-amber-400 text-[#16423C] font-black text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                      Penerimaan Santri Baru
                    </span>
                    <span className="text-xs text-amber-100 font-medium">
                      T.A {settings?.academicYear || "2025/2026"}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-serif font-bold text-white leading-snug">
                    Desa Kampung Baru, Muara Tembesi, Batang Hari
                  </h2>
                </div>
              </div>

              {/* Floating Badge 1: Tahfizh Bertahap */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white rounded-2xl p-3.5 shadow-xl border border-emerald-100 flex items-center gap-3 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Award className="w-6 h-6 text-emerald-700" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#16423C]">Metode Talaqqi</span>
                  <span className="text-[11px] text-emerald-600 font-bold">Menyenangkan & Tartil ⭐</span>
                </div>
              </div>

              {/* Floating Badge 2: Quota & Status */}
              <div className="absolute -bottom-5 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-3.5 shadow-xl border border-amber-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#16423C]">Status PPDB: {settings?.ppdbStatus || "BUKA"}</span>
                  <span className="text-[11px] text-amber-700 font-bold">
                    Kuota: {settings?.ppdbQuota || 40} Calon Santri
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

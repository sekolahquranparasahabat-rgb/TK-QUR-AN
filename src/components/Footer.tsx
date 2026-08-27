import React from 'react';
import { BookOpen, Shield, Heart, Phone, Mail, MapPin, Sparkles, Download } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const Footer: React.FC = () => {
  const { publicData, setIsLoginModalOpen, isLoggedIn, setIsCmsOpen, setIsPpdbModalOpen, setIsPwaModalOpen } = useApp();
  const settings = publicData?.settings;

  return (
    <footer className="bg-[#16423C] text-white pt-16 pb-12 border-t border-[#1E5D53]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1E5D53]">
          
          {/* Col 1: School Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E5D53] flex items-center justify-center border border-[#C7A351]/40">
                <BookOpen className="w-5 h-5 text-[#C7A351]" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#C7A351] uppercase block font-sans">
                  PENDIDIKAN ISLAM USIA DINI
                </span>
                <span className="text-base font-serif font-bold text-white">
                  {settings?.name || "TK QUR'AN PARA SAHABAT"}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#E7F0ED]/80 leading-relaxed font-sans">
              {settings?.tagline || "Tumbuh Bersama Al-Qur'an, Beradab Sejak Dini"} — Lembaga pendidikan anak usia dini berbasis Tahfizh Qur'an Juz 30 dan Adab Nabawiyah di Desa Kampung Baru, Kec. Muara Tembesi, Batang Hari, Jambi.
            </p>

            <div className="pt-2 text-xs text-[#C7A351] font-semibold space-y-1 font-sans">
              <p>• NPSN: 69987214 (Terdaftar Resmi)</p>
              <p>• Admin : Ustadz Ilyas Hasim Yusuf, S.Pd., C,EQT.</p>
              <p>• Kepala Sekolah: Ustadzah Eka Lusiana, S.Pd., C,EQT.</p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-serif font-bold uppercase text-[#C7A351] tracking-wider">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs text-[#E7F0ED]/80 font-sans">
              <li><a href="#beranda" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#keunggulan" className="hover:text-white transition-colors">Keunggulan</a></li>
              <li><a href="#tentang" className="hover:text-white transition-colors">Profil & Legalitas</a></li>
              <li><a href="#tahfizh" className="hover:text-white transition-colors">Program Tahfizh</a></li>
              <li><a href="#program" className="hover:text-white transition-colors">Kurikulum Terpadu</a></li>
              <li><a href="#guru" className="hover:text-white transition-colors">Asatidz & Pendidik</a></li>
            </ul>
          </div>

          {/* Col 3: Layanan & Informasi */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-serif font-bold uppercase text-[#C7A351] tracking-wider">
              Layanan & PPDB
            </h4>
            <ul className="space-y-2 text-xs text-[#E7F0ED]/80 font-sans">
              <li>
                <button
                  onClick={() => setIsPpdbModalOpen(true)}
                  className="hover:text-[#FDF3E6] transition-colors text-left flex items-center gap-1 font-bold text-[#C7A351]"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Daftar PPDB Online</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPwaModalOpen(true)}
                  className="hover:text-[#FDF3E6] transition-colors text-left flex items-center gap-1 font-bold text-emerald-300"
                >
                  <Download className="w-3 h-3" />
                  <span>Download / Pasang Aplikasi (PWA)</span>
                </button>
              </li>
              <li><a href="#pembayaran" className="hover:text-white transition-colors">Biaya & Rekening Resmi</a></li>
              <li><a href="#jadwal" className="hover:text-white transition-colors">Kalender Agenda Santri</a></li>
              <li><a href="#galeri" className="hover:text-white transition-colors">Dokumentasi Aktivitas</a></li>
              <li><a href="#berita" className="hover:text-white transition-colors">Artikel Parenting</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Pertanyaan Umum (FAQ)</a></li>
            </ul>
          </div>

          {/* Col 4: Kontak Cepat & Admin CMS */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-serif font-bold uppercase text-[#C7A351] tracking-wider">
              Sekretariat Sekolah
            </h4>
            <div className="space-y-2 text-xs text-[#E7F0ED]/80 font-sans">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C7A351] shrink-0 mt-0.5" />
                <span>Desa Kampung Baru, Kec. Muara Tembesi, Kab. Batang Hari, Jambi 36653</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C7A351] shrink-0" />
                <span>0858-4082-9386 (Ustdz. Eka)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C7A351] shrink-0" />
                <span>0812-6175-7985 (Ustdz. Ilyas)</span>
              </p>
            </div>

            <div className="pt-3">
              {isLoggedIn ? (
                <button
                  onClick={() => setIsCmsOpen(true)}
                  className="inline-flex items-center gap-1.5 bg-[#C7A351] hover:bg-[#B3903F] text-[#16423C] font-bold px-4 py-2 rounded-full text-xs transition-colors font-sans shadow-sm"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Buka Panel CMS Admin</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="text-xs text-[#C7A351] hover:text-white underline decoration-[#C7A351]/50 font-sans"
                >
                  Area Khusus Admin & Asatidz
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E7F0ED]/70 font-sans">
          <p>© {new Date().getFullYear()} TK Qur'an Para Sahabat Kampung Baru. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-1 text-[11px] text-[#C7A351]">
            <span>Membangun Generasi Qur'ani, Beradab, dan Berprestasi</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

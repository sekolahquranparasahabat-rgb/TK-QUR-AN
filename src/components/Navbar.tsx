import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, UserCheck, Calendar, Shield, Phone, Sparkles, Search, Download } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const Navbar: React.FC = () => {
  const { publicData, setIsPpdbModalOpen, setIsStudentPortalOpen, isLoggedIn, setIsCmsOpen, setIsPwaModalOpen } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const settings = publicData?.settings;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Keunggulan', href: '#keunggulan' },
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Tahfizh Qur\'an', href: '#tahfizh' },
    { label: 'Program', href: '#program' },
    { label: 'Guru & Tenaga', href: '#guru' },
    { label: 'Galeri', href: '#galeri' },
    { label: 'Jadwal', href: '#jadwal' },
    { label: 'Berita', href: '#berita' },
    { label: 'Biaya & Rekening', href: '#pembayaran' },
    { label: 'Kontak', href: '#kontak' },
  ];

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-2.5 border-b border-[#E8E2D6]'
          : 'bg-[#F9F7F2]/90 backdrop-blur-xs py-3.5 border-b border-[#E8E2D6]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#beranda" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-[#16423C] flex items-center justify-center shadow-md p-1.5 border border-[#C7A351]/50 transition-transform group-hover:scale-105">
            <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
              <rect width="64" height="64" rx="14" fill="#16423C"/>
              <path d="M 14 44 C 22 38 28 40 32 42 C 36 40 42 38 50 44 L 50 24 C 42 18 36 20 32 22 C 28 20 22 18 14 24 Z" fill="#ffffff" stroke="#C7A351" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M 32 22 L 32 42" stroke="#16423C" strokeWidth="2"/>
              <polygon points="32,9 34,13 38,13 35,16 36,20 32,17 28,20 29,16 26,13 30,13" fill="#C7A351"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-widest text-[#C7A351] uppercase">
              SEKOLAH TAHFIZH USIA DINI
            </span>
            <span className="text-base sm:text-lg font-serif font-bold text-[#16423C] tracking-tight leading-tight group-hover:text-[#1E5D53] transition-colors">
              {settings?.name || "TK QUR'AN PARA SAHABAT"}
            </span>
            <span className="text-[11px] font-medium text-[#6A7171] hidden sm:block">
              {settings?.village || "Desa Kampung Baru"}, {settings?.district || "Kec. Muara Tembesi"}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {navLinks.slice(0, 7).map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-[#2C3333] hover:text-[#16423C] hover:bg-[#E7F0ED] px-2.5 py-1.5 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#berita"
            className="text-xs font-semibold text-[#2C3333] hover:text-[#16423C] hover:bg-[#E7F0ED] px-2.5 py-1.5 rounded-lg transition-colors"
          >
            Berita
          </a>
          <a
            href="#kontak"
            className="text-xs font-semibold text-[#2C3333] hover:text-[#16423C] hover:bg-[#E7F0ED] px-2.5 py-1.5 rounded-lg transition-colors"
          >
            Kontak
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Download App Button */}
          <button
            onClick={() => setIsPwaModalOpen(true)}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#16423C] bg-[#FDF3E6] hover:bg-[#F5E6CC] border border-[#E8DCC2] px-3 py-2 rounded-full transition-all shadow-xs"
            title="Download / Pasang Aplikasi di HP atau Laptop"
          >
            <Download className="w-3.5 h-3.5 text-[#C7A351]" />
            <span className="hidden md:inline">Download App</span>
          </button>

          {/* Cek Progres Button */}
          <button
            onClick={() => setIsStudentPortalOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16423C] bg-[#E7F0ED] hover:bg-[#D3E4DF] border border-[#BBD0CA] px-3.5 py-2 rounded-full transition-all shadow-xs"
            title="Portal Wali Murid: Cek Hafalan Ananda"
          >
            <Search className="w-3.5 h-3.5 text-[#16423C]" />
            <span>Cek Progres Santri</span>
          </button>

          {/* Primary CTA PPDB */}
          <button
            onClick={() => setIsPpdbModalOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#16423C] hover:bg-[#1E5D53] border border-[#16423C] px-4.5 py-2 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C7A351]" />
            <span>DAFTAR PPDB</span>
          </button>

          {isLoggedIn && (
            <button
              onClick={() => setIsCmsOpen(true)}
              className="p-2 rounded-full text-[#C7A351] bg-[#FDF3E6] hover:bg-[#F5E6CC] border border-[#E8DCC2]"
              title="Panel CMS Sekolah"
            >
              <Shield className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-[#16423C] hover:bg-[#E7F0ED] transition-colors"
          aria-label="Buka Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F9F7F2] border-b border-[#E8E2D6] shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1 mb-4">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-[#2C3333] hover:text-[#16423C] hover:bg-[#E7F0ED] px-3 py-2.5 rounded-lg transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#C7A351] text-xs">›</span>
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-[#E8E2D6]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsPwaModalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 text-sm font-bold text-[#16423C] bg-[#FDF3E6] hover:bg-[#F5E6CC] border border-[#E8DCC2] py-2.5 rounded-xl transition-colors"
            >
              <Download className="w-4 h-4 text-[#C7A351]" />
              <span>Download / Pasang Aplikasi di HP</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsStudentPortalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 text-sm font-bold text-[#16423C] bg-[#E7F0ED] hover:bg-[#D3E4DF] border border-[#BBD0CA] py-2.5 rounded-xl transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Cek Hafalan & Progres Santri</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsPpdbModalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#16423C] hover:bg-[#1E5D53] py-3 rounded-xl shadow-md transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#C7A351]" />
              <span>DAFTAR PPDB ONLINE (2025/2026)</span>
            </button>

            <a
              href={`https://wa.me/6285840829386?text=${encodeURIComponent("Assalamu'alaikum Ustadzah Eka, saya ingin konsultasi PPDB TK Qur'an Para Sahabat Kampung Baru.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#2C3333] bg-white border border-[#E8E2D6] hover:bg-[#E7F0ED] py-2.5 rounded-xl transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#16423C]" />
              <span>Konsultasi WA: 0858-4082-9386</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

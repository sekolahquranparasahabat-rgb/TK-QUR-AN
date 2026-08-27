import React, { useState } from 'react';
import {
  Download,
  Smartphone,
  Laptop,
  Share2,
  X,
  Check,
  Sparkles,
  Zap,
  WifiOff,
  ShieldCheck,
  Copy,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { usePwaInstall } from '../hooks/usePwaInstall.ts';
import { useApp } from '../context/AppContext.tsx';

interface PwaInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PwaInstallModal: React.FC<PwaInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, isIos, isStandalone, triggerInstall } = usePwaInstall();
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'android' | 'ios' | 'desktop'>('android');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://tkquranparasahabat.sch.id';

  const handleInstallClick = async () => {
    if (isInstallable) {
      const success = await triggerInstall();
      if (success) {
        showToast('Aplikasi berhasil dipasang di perangkat Anda!', 'success');
        onClose();
      }
    } else {
      showToast('Gunakan petunjuk di bawah untuk memasang aplikasi.', 'info');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    showToast('Tautan aplikasi berhasil disalin!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleShareWa = () => {
    const text = encodeURIComponent(
      `Assalamu'alaikum. Download aplikasi resmi TK Qur'an Para Sahabat Kampung Baru: ${currentUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#F9F7F2] rounded-3xl max-w-xl w-full border-2 border-[#E8E2D6] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header with Emerald & Gold Accent */}
        <div className="bg-[#16423C] text-white p-5 sm:p-6 relative border-b border-[#2D5A53]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white bg-[#0F2F2B] hover:bg-[#1E5D53] rounded-full transition-colors"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#0F2F2B] flex items-center justify-center p-2.5 border-2 border-[#C7A351] shadow-md shrink-0">
              <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                <rect width="64" height="64" rx="14" fill="#16423C"/>
                <path d="M 14 44 C 22 38 28 40 32 42 C 36 40 42 38 50 44 L 50 24 C 42 18 36 20 32 22 C 28 20 22 18 14 24 Z" fill="#ffffff" stroke="#C7A351" strokeWidth="2"/>
                <polygon points="32,9 34,13 38,13 35,16 36,20 32,17 28,20 29,16 26,13 30,13" fill="#C7A351"/>
              </svg>
            </div>
            <div>
              <div className="inline-flex items-center gap-1 bg-[#C7A351]/20 text-[#C7A351] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#C7A351]/40 mb-1">
                <Sparkles className="w-3 h-3" />
                <span>PWA Ready & Offline Supported</span>
              </div>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-white">
                Download & Pasang Aplikasi
              </h2>
              <p className="text-xs text-white/80">
                TK Qur'an Para Sahabat Kampung Baru
              </p>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 font-sans">
          
          {/* Main 1-Click Action for Android / Chrome / Desktop */}
          {isInstallable && (
            <div className="bg-[#16423C] text-white p-4 rounded-2xl border border-[#C7A351]/40 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div>
                <h4 className="text-sm font-serif font-bold text-[#C7A351] flex items-center gap-1.5 justify-center sm:justify-start">
                  <Zap className="w-4 h-4" />
                  <span>Perangkat Anda Siap Pasang</span>
                </h4>
                <p className="text-xs text-white/80 mt-0.5">
                  Klik tombol di samping untuk memasang langsung di layar beranda.
                </p>
              </div>
              <button
                onClick={handleInstallClick}
                className="inline-flex items-center gap-2 bg-[#C7A351] hover:bg-[#b59344] text-[#16423C] font-bold text-xs px-5 py-3 rounded-full shadow-md transition-transform active:scale-95 shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Pasang Sekarang</span>
              </button>
            </div>
          )}

          {isInstalled && (
            <div className="bg-[#E7F0ED] text-[#16423C] p-4 rounded-2xl border border-[#B8D5CC] flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#16423C] shrink-0" />
              <div className="text-xs">
                <span className="font-bold block">Aplikasi Sudah Terpasang!</span>
                <span>Anda dapat membukanya langsung dari layar utama atau daftar aplikasi perangkat Anda.</span>
              </div>
            </div>
          )}

          {/* Advantages list */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="bg-white p-3 rounded-xl border border-[#E8E2D6] shadow-xs">
              <Zap className="w-5 h-5 text-[#C7A351] mx-auto mb-1" />
              <span className="text-[11px] font-bold text-[#16423C] block leading-tight">Super Cepat</span>
              <span className="text-[10px] text-[#6A7171]">Ukuran &lt; 2 MB</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E8E2D6] shadow-xs">
              <WifiOff className="w-5 h-5 text-[#16423C] mx-auto mb-1" />
              <span className="text-[11px] font-bold text-[#16423C] block leading-tight">Bisa Offline</span>
              <span className="text-[10px] text-[#6A7171]">Tetap Bisa Dibuka</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E8E2D6] shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#C7A351] mx-auto mb-1" />
              <span className="text-[11px] font-bold text-[#16423C] block leading-tight">Tanpa Iklan</span>
              <span className="text-[10px] text-[#6A7171]">Resmi Sekolah</span>
            </div>
          </div>

          {/* Device Tabs Instructions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#16423C] uppercase tracking-wider">
              Petunjuk Pemasangan Sesuai Perangkat:
            </h4>

            {/* Device Switcher */}
            <div className="flex bg-[#E8E2D6]/60 p-1 rounded-full text-xs font-bold">
              <button
                onClick={() => setActiveTab('android')}
                className={`flex-1 py-1.5 rounded-full flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'android' ? 'bg-[#16423C] text-white shadow-xs' : 'text-[#6A7171] hover:text-[#16423C]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>HP Android</span>
              </button>
              <button
                onClick={() => setActiveTab('ios')}
                className={`flex-1 py-1.5 rounded-full flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'ios' ? 'bg-[#16423C] text-white shadow-xs' : 'text-[#6A7171] hover:text-[#16423C]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iPhone / iPad</span>
              </button>
              <button
                onClick={() => setActiveTab('desktop')}
                className={`flex-1 py-1.5 rounded-full flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'desktop' ? 'bg-[#16423C] text-white shadow-xs' : 'text-[#6A7171] hover:text-[#16423C]'
                }`}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Laptop / PC</span>
              </button>
            </div>

            {/* Step-by-step content based on active tab */}
            <div className="bg-white p-4 rounded-2xl border border-[#E8E2D6] text-xs space-y-2.5">
              {activeTab === 'android' && (
                <ol className="space-y-2 list-decimal list-inside text-[#2C3333]">
                  <li>
                    Buka website ini menggunakan <strong>Google Chrome</strong> atau browser bawaan HP Anda.
                  </li>
                  <li>
                    Tekan tombol <strong>"Pasang Sekarang"</strong> di atas atau menu titik tiga <strong>(⋮)</strong> di pojok kanan atas browser.
                  </li>
                  <li>
                    Pilih menu <strong>"Instal aplikasi"</strong> atau <strong>"Tambahkan ke Layar Utama" (Add to Home screen)</strong>.
                  </li>
                  <li>
                    Ikon TK Qur'an Para Sahabat akan muncul di layar utama HP Anda layaknya aplikasi Play Store.
                  </li>
                </ol>
              )}

              {activeTab === 'ios' && (
                <ol className="space-y-2 list-decimal list-inside text-[#2C3333]">
                  <li>
                    Buka website ini melalui browser <strong>Safari</strong> di iPhone atau iPad Anda.
                  </li>
                  <li>
                    Ketuk tombol <strong>Bagikan / Share</strong> (ikon kotak dengan panah ke atas <span className="font-mono font-bold text-[#16423C]">📤</span> di bilah bawah).
                  </li>
                  <li>
                    Geser menu ke bawah dan pilih <strong>"Tambahkan ke Layar Utama" (Add to Home Screen ➕)</strong>.
                  </li>
                  <li>
                    Ketuk <strong>"Tambah" (Add)</strong> di pojok kanan atas. Ikon aplikasi siap digunakan kapan saja!
                  </li>
                </ol>
              )}

              {activeTab === 'desktop' && (
                <ol className="space-y-2 list-decimal list-inside text-[#2C3333]">
                  <li>
                    Buka website ini menggunakan browser <strong>Google Chrome</strong> atau <strong>Microsoft Edge</strong>.
                  </li>
                  <li>
                    Lihat pada <strong>bilah alamat (address bar)</strong> di sebelah kanan, klik ikon <strong>Install / Komputer dengan Panah Bawah 📥</strong>.
                  </li>
                  <li>
                    Klik tombol <strong>"Install"</strong> pada jendela konfirmasi.
                  </li>
                  <li>
                    Aplikasi akan terbuka dalam jendela mandiri tanpa address bar browser.
                  </li>
                </ol>
              )}
            </div>
          </div>

          {/* Share with parents & friends */}
          <div className="bg-[#FDF3E6] p-4 rounded-2xl border border-[#E8DCC2] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[#8C6D23] block">
                Bagikan ke Orang Tua / Kerabat
              </span>
              <span className="text-[11px] text-[#6A7171]">
                Ajak keluarga lain merasakan kemudahan portal sekolah.
              </span>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyLink}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-xs font-bold text-[#16423C] border border-[#E8DCC2] hover:bg-slate-50 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin Link'}</span>
              </button>
              <button
                onClick={handleShareWa}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold shadow-xs transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F9F7F2] border-t border-[#E8E2D6] flex items-center justify-between text-xs text-[#6A7171]">
          <span>Versi PWA: 2.1.0 • Offline Ready</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold rounded-full transition-colors"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};

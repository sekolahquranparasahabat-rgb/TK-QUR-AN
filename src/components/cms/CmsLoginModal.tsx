import React, { useState } from 'react';
import { Lock, User, Shield, X, KeyRound, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';

export const CmsLoginModal: React.FC = () => {
  const { isLoginModalOpen, setIsLoginModalOpen, login, showToast } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      showToast('Mohon masukkan nama pengguna dan kata sandi.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await login(username.trim(), password);
    } catch (err: any) {
      showToast(err.message || 'Gagal login. Periksa username dan password.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const setDemoCreds = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
  };

  return (
    <div
      onClick={() => setIsLoginModalOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F9F7F2] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D6] relative animate-in zoom-in-95 duration-200"
      >
        {/* Close */}
        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-white border border-[#E8E2D6] hover:bg-[#E7F0ED] w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#16423C] text-[#C7A351] flex items-center justify-center mx-auto mb-3 shadow-md border border-[#C7A351]/40">
            <Shield className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#16423C]">
            Masuk Panel CMS Sekolah
          </h3>
          <p className="text-xs text-[#6A7171] mt-1 font-sans">
            Area khusus pengurus & asatidz TK Qur'an Para Sahabat Kampung Baru
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6 font-sans">
          <div>
            <label className="block text-xs font-bold text-[#16423C] mb-1">
              Nama Pengguna (Username)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#6A7171] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin / editor"
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#16423C] mb-1">
              Kata Sandi (Password)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#6A7171] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs sm:text-sm py-3 rounded-full shadow-md shadow-[#16423C]/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4 text-[#C7A351]" />
            <span>{isSubmitting ? 'Memverifikasi...' : 'Masuk ke Sistem'}</span>
          </button>
        </form>

        {/* Demo Quick Fill Buttons */}
        <div className="pt-4 border-t border-[#E8E2D6] text-center font-sans">
          <p className="text-[11px] text-[#6A7171] mb-2 font-medium">Akun Demo Cepat Pengujian:</p>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setDemoCreds('admin', 'admin123')}
              className="text-[11px] font-bold text-[#16423C] bg-[#E7F0ED] hover:bg-[#D3E4DF] border border-[#BBD0CA] px-3.5 py-1.5 rounded-full transition-colors"
            >
              👑 Login Super Admin
            </button>
            <button
              type="button"
              onClick={() => setDemoCreds('editor', 'editor123')}
              className="text-[11px] font-bold text-[#8C6D23] bg-[#FDF3E6] hover:bg-[#FCECD7] border border-[#E8DCC2] px-3.5 py-1.5 rounded-full transition-colors"
            >
              ✏️ Login Asatidz/Editor
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

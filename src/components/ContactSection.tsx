import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const ContactSection: React.FC = () => {
  const { publicData, showToast } = useApp();
  const settings = publicData?.settings;

  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [subject, setSubject] = useState('Informasi PPDB');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim() || !message.trim()) {
      showToast('Mohon lengkapi semua kolom pesan.', 'error');
      return;
    }

    // Direct redirection to WhatsApp
    const waText = encodeURIComponent(
      `Assalamu'alaikum Warahmatullahi Wabarakatuh,\n\nNama: ${senderName}\nNo. HP: ${senderPhone}\nPerihal: ${subject}\n\nPesan:\n${message}\n\n(Dikirim melalui website resmi TK Qur'an Para Sahabat Kampung Baru)`
    );
    window.open(`https://wa.me/6285840829386?text=${waText}`, '_blank');
    setSent(true);
    showToast('Membuka WhatsApp untuk mengirim pesan...', 'success');
  };

  return (
    <section id="kontak" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0FDF4] via-[#FFFDF7] to-[#FFFBEB] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Cheerful background ambient glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            📍 LAYANAN INFORMASI & LOKASI
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Hubungi & Kunjungi Kami
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Silakan berkunjung langsung ke sekolah atau hubungi asatidz kami untuk informasi pendaftaran, kurikulum, dan silaturahim.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards & Asatidz Contacts */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* NAP Info Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-100/80 space-y-4 shadow-md">
              <h3 className="text-base font-serif font-bold text-[#16423C] pb-3 border-b border-slate-100">
                Informasi Kantor & Sekolah
              </h3>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#1E293B] font-sans">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#16423C] block">Alamat Resmi:</span>
                  <span className="text-[#64748B]">{settings?.address || "Jl. Lintas Jambi - Muara Tembesi, Desa Kampung Baru, Kec. Muara Tembesi, Kab. Batang Hari, Prov. Jambi 36653"}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#1E293B] font-sans">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#16423C] block">Jam Operasional:</span>
                  <span className="text-[#6A7171]">{settings?.operationalHours || "Senin - Jum'at: 07.30 - 11.30 WIB"}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#2C3333] font-sans">
                <Mail className="w-5 h-5 text-[#16423C] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#16423C] block">Email Sekolah:</span>
                  <span className="text-[#6A7171]">{settings?.email || "info@tkparasahabat.sch.id"}</span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Hotlines Cards */}
            <div className="bg-[#E7F0ED] rounded-2xl p-6 border border-[#BBD0CA] space-y-3">
              <h3 className="text-xs font-bold uppercase text-[#16423C] tracking-wider mb-2 font-sans">
                Hotline WhatsApp Resmi:
              </h3>

              {/* Ustadzah Eka Lusiana */}
              <a
                href={`https://wa.me/6285840829386?text=${encodeURIComponent("Assalamu'alaikum Ustadzah Eka, saya ingin menanyakan informasi PPDB TK Qur'an Para Sahabat.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-[#BBD0CA] hover:border-[#16423C] shadow-2xs hover:shadow-sm transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F0ED] text-[#16423C] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5 text-[#16423C]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#16423C] leading-tight font-sans">
                      Ustadzah Eka Lusiana
                    </h4>
                    <p className="text-[11px] text-[#6A7171]">Kepala Sekolah & PPDB</p>
                    <span className="text-xs font-bold text-[#C7A351]">0858-4082-9386</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#16423C] bg-[#E7F0ED] px-3 py-1 rounded-full font-sans">
                  Chat WA ›
                </span>
              </a>

              {/* Ustadz Ilyas Hasim Yusuf */}
              <a
                href={`https://wa.me/6281261757985?text=${encodeURIComponent("Assalamu'alaikum Ustadz Ilyas, saya ingin bersilaturahim mengenai program tahfizh TK Qur'an Para Sahabat.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-[#BBD0CA] hover:border-[#16423C] shadow-2xs hover:shadow-sm transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF3E6] text-[#C7A351] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5 text-[#C7A351]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#16423C] leading-tight font-sans">
                      Ustadz Ilyas Hasim Yusuf, S.Pd., C.EQT
                    </h4>
                    <p className="text-[11px] text-[#6A7171]">Pengelola & Pembina Tahfizh</p>
                    <span className="text-xs font-bold text-[#C7A351]">0812-6175-7985</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#C7A351] bg-[#FDF3E6] px-3 py-1 rounded-full font-sans">
                  Chat WA ›
                </span>
              </a>

            </div>

          </div>

          {/* Right Column: Google Maps & Message Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Interactive Map Embed */}
            <div className="bg-slate-100 rounded-2xl overflow-hidden border border-[#E8E2D6] shadow-sm aspect-16/9 relative">
              <iframe
                title="Peta Lokasi TK Qur'an Para Sahabat Kampung Baru"
                src="https://maps.google.com/maps?q=Desa%20Kampung%20Baru,%20Muara%20Tembesi,%20Batang%20Hari,%20Jambi&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full text-xs font-bold text-[#16423C] border border-[#E8E2D6] shadow-sm font-sans">
                📍 Desa Kampung Baru, Muara Tembesi
              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E2D6] shadow-xs">
              <h3 className="text-base font-serif font-bold text-[#16423C] mb-1">
                Kirim Pesan Langsung ke Asatidz
              </h3>
              <p className="text-xs text-[#6A7171] mb-4 font-sans">
                Pesan akan langsung terhubung ke nomor WhatsApp resmi sekolah.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3 font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1">
                      Nama Lengkap Anda
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Nama Ayah/Bunda"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs outline-none bg-[#F9F7F2]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1">
                      No. WhatsApp Anda
                    </label>
                    <input
                      type="tel"
                      required
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="0812..."
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs outline-none bg-[#F9F7F2]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1">
                    Topik Pertanyaan
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs outline-none bg-[#F9F7F2]"
                  >
                    <option value="Informasi PPDB Online">Informasi PPDB Online</option>
                    <option value="Program Tahfizh & Metode">Program Tahfizh & Metode</option>
                    <option value="Jadwal Kunjungan / Survei Sekolah">Jadwal Kunjungan / Survei Sekolah</option>
                    <option value="Biaya Pendidikan & SPP">Biaya Pendidikan & SPP</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1">
                    Tuliskan Pertanyaan Anda
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan atau rencana kunjungan Ayah & Bunda..."
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs outline-none bg-[#F9F7F2] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold text-xs sm:text-sm py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan via WhatsApp</span>
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

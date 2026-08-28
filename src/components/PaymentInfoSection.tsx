import React, { useState } from 'react';
import { CreditCard, QrCode, Copy, Check, ShieldCheck, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { submitPaymentConfirmation } from '../services/api.ts';

export const PaymentInfoSection: React.FC = () => {
  const { publicData, showToast, isPaymentModalOpen, setIsPaymentModalOpen } = useApp();
  const bankAccounts = publicData?.bankAccounts || [];
  const settings = publicData?.settings;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form confirmation state
  const [regNumber, setRegNumber] = useState('');
  const [parentName, setParentName] = useState('');
  const [amount, setAmount] = useState('');
  const [bankDestination, setBankDestination] = useState(bankAccounts[0]?.bankName || 'BSI');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  const handleCopy = (accountNumber: string, id: string) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedId(id);
    showToast(`Nomor rekening ${accountNumber} disalin ke clipboard!`, 'info');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleConfirmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !amount.trim()) {
      showToast('Mohon lengkapi nama orang tua dan jumlah transfer.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitPaymentConfirmation({
        registrationNumber: regNumber || 'Belum Ada',
        parentName,
        amount,
        bankDestination,
        notes
      });
      setIsSubmittedSuccess(true);
      showToast('Konfirmasi pembayaran berhasil dikirimkan!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal mengirim konfirmasi', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="pembayaran" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0FDF4] via-white to-[#FFFBEB] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Cheerful background ambient glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            💳 BIAYA & TRANSAKSI RESMI
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Informasi Pembayaran & Rekening Sekolah
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Semua pembayaran pendaftaran PPDB, infak gedung, dan SPP bulanan disalurkan secara aman dan transparan melalui rekening resmi institusi dan QRIS.
          </p>
        </div>

        {/* Bank & QRIS Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {bankAccounts.map((bank) => (
            <div
              key={bank.id}
              className={`rounded-3xl p-6 sm:p-7 border-2 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl transform hover:-translate-y-1 ${
                bank.isQris
                  ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300'
                  : 'bg-white hover:bg-emerald-50/40 border-emerald-100 hover:border-emerald-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-[#16423C] shadow-2xs font-sans">
                    {bank.bankName}
                  </span>
                  {bank.isQris ? (
                    <QrCode className="w-6 h-6 text-amber-600" />
                  ) : (
                    <CreditCard className="w-6 h-6 text-emerald-600" />
                  )}
                </div>

                {bank.isQris && bank.qrisImageUrl ? (
                  <div className="text-center mb-4">
                    <div className="w-36 h-36 mx-auto bg-white p-2 rounded-2xl border border-[#E8DCC2] shadow-xs mb-2">
                      <img
                        src={bank.qrisImageUrl}
                        alt="QRIS TK Qur'an Para Sahabat"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-[11px] font-bold text-[#C7A351] font-sans">
                      Scan via Semua Dompet Digital / Mobile Banking
                    </span>
                  </div>
                ) : (
                  <div className="mb-4">
                    <span className="text-xs text-[#6A7171] block mb-1 font-sans">Nomor Rekening:</span>
                    <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] shadow-2xs">
                      <span className="text-base sm:text-lg font-mono font-bold text-[#16423C] tracking-wider">
                        {bank.accountNumber}
                      </span>
                      <button
                        onClick={() => handleCopy(bank.accountNumber, bank.id)}
                        className="text-[#16423C] hover:text-[#1E5D53] p-1 rounded-md hover:bg-[#E7F0ED] transition-colors"
                        title="Salin Nomor Rekening"
                      >
                        {copiedId === bank.id ? (
                          <Check className="w-4 h-4 text-[#16423C]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-1 text-xs font-sans">
                  <div>
                    <span className="text-[#6A7171]">Atas Nama: </span>
                    <span className="font-bold text-[#2C3333]">{bank.accountHolder}</span>
                  </div>
                  {bank.branch && (
                    <div>
                      <span className="text-[#6A7171]">Cabang: </span>
                      <span className="font-semibold text-[#2C3333]">{bank.branch}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Secure guarantee text */}
              <div className="mt-5 pt-3 border-t border-[#E8E2D6] flex items-center gap-1.5 text-[11px] text-[#16423C] font-semibold font-sans">
                <ShieldCheck className="w-3.5 h-3.5 text-[#16423C] shrink-0" />
                <span>Rekening Resmi Terverifikasi</span>
              </div>

            </div>
          ))}
        </div>

        {/* Payment Confirmation CTA Button Box */}
        <div className="max-w-xl mx-auto text-center bg-[#F9F7F2] rounded-2xl p-6 border border-[#E8E2D6]">
          <h3 className="text-base font-serif font-bold text-[#16423C] mb-2">
            Sudah Melakukan Transfer Pembayaran PPDB?
          </h3>
          <p className="text-xs text-[#6A7171] mb-4 leading-relaxed font-sans">
            Kirimkan konfirmasi pembayaran agar staf administrasi sekolah dapat segera memverifikasi formulir ananda.
          </p>
          <button
            onClick={() => setIsPaymentModalOpen(true)}
            className="inline-flex items-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all font-sans"
          >
            <Send className="w-4 h-4" />
            <span>Kirim Bukti Konfirmasi Pembayaran</span>
          </button>
        </div>

        {/* Payment Confirmation Modal */}
        {isPaymentModalOpen && (
          <div
            onClick={() => setIsPaymentModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F9F7F2] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D6] relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-serif font-bold text-[#16423C]">
                  Formulir Konfirmasi Transfer
                </h3>
                <button
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 bg-white border border-[#E8E2D6] w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {isSubmittedSuccess ? (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-[#E7F0ED] text-[#16423C] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#16423C] mb-1">
                    Konfirmasi Berhasil Terkirim!
                  </h4>
                  <p className="text-xs text-[#6A7171] mb-6 leading-relaxed font-sans">
                    Staf bendahara kami akan segera memeriksa mutasi dan memperbarui status pendaftaran ananda dalam waktu 1x24 jam.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmittedSuccess(false);
                      setIsPaymentModalOpen(false);
                    }}
                    className="bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-6 py-2.5 rounded-full"
                  >
                    Selesai
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConfirmSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                      Nomor Registrasi PPDB (Jika Ada)
                    </label>
                    <input
                      type="text"
                      value={regNumber}
                      onChange={(e) => setRegNumber(e.target.value)}
                      placeholder="Contoh: PPDB-2025-001"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] focus:ring-2 focus:ring-[#16423C]/10 text-xs outline-none font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                      Nama Orang Tua / Pengirim Transfer <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Nama pemilik rekening pengirim"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] focus:ring-2 focus:ring-[#16423C]/10 text-xs outline-none font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                        Jumlah Transfer (Rp) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Contoh: 150000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] focus:ring-2 focus:ring-[#16423C]/10 text-xs outline-none font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                        Bank Tujuan
                      </label>
                      <select
                        value={bankDestination}
                        onChange={(e) => setBankDestination(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs outline-none bg-white font-sans"
                      >
                        {bankAccounts.map((b) => (
                          <option key={b.id} value={b.bankName}>
                            {b.bankName} - {b.accountHolder}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                      Catatan / Keterangan (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Misal: Pembayaran formulir pendaftaran ananda Fatih"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs outline-none resize-none font-sans"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold text-xs sm:text-sm py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2 font-sans"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Mengirim Data...' : 'Kirim Bukti Konfirmasi'}</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

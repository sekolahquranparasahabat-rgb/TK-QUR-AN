import React, { useState } from 'react';
import { Sparkles, User, Users, FileText, CheckCircle2, Phone, Download, Printer, Shield, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { submitPpdbApplication } from '../services/api.ts';
import type { PpdbApplication } from '../types/index.ts';

export const PpdbSection: React.FC = () => {
  const { publicData, isPpdbModalOpen, setIsPpdbModalOpen, showToast } = useApp();
  const settings = publicData?.settings;

  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedPpdb, setCompletedPpdb] = useState<PpdbApplication | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    studentFullName: '',
    studentNickname: '',
    gender: 'L' as 'L' | 'P',
    birthPlace: 'Batang Hari',
    birthDate: '',
    selectedClass: 'Kelompok A (Usia 3.5 - 4.5 Tahun)',
    address: '',
    fatherName: '',
    fatherPhone: '',
    fatherJob: '',
    motherName: '',
    motherPhone: '',
    motherJob: '',
    whatsappNumber: '',
    email: '',
    healthNotes: '',
    previousSchool: '',
    referralSource: 'Media Sosial / Banner Poster'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.studentFullName.trim() || !formData.birthDate || !formData.address.trim()) {
        showToast('Mohon lengkapi data santri yang bertanda bintang (*)', 'error');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.fatherName.trim() || !formData.motherName.trim() || !formData.whatsappNumber.trim()) {
        showToast('Mohon lengkapi data orang tua dan No WhatsApp aktif', 'error');
        return;
      }
      setStep(3);
    }
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await submitPpdbApplication(formData);
      setCompletedPpdb(res.data);
      setStep(4);
      showToast('Alhamdulillah, formulir PPDB berhasil dikirimkan!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal mengirim formulir PPDB', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      studentFullName: '',
      studentNickname: '',
      gender: 'L',
      birthPlace: 'Batang Hari',
      birthDate: '',
      selectedClass: 'Kelompok A (Usia 3.5 - 4.5 Tahun)',
      address: '',
      fatherName: '',
      fatherPhone: '',
      fatherJob: '',
      motherName: '',
      motherPhone: '',
      motherJob: '',
      whatsappNumber: '',
      email: '',
      healthNotes: '',
      previousSchool: '',
      referralSource: 'Media Sosial / Banner Poster'
    });
    setCompletedPpdb(null);
    setStep(1);
  };

  const printForm = () => {
    window.print();
  };

  return (
    <section id="ppdb" className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFBEB] via-[#FEF9C3]/30 to-[#F0F9FF] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Cheerful background decorative glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-sky-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-800 bg-amber-100 border border-amber-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            📝 PENDAFTARAN ONLINE T.A {settings?.academicYear || "2025/2026"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Formulir Pendaftaran Santri Baru
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Daftarkan putra-putri tercinta dengan mudah melalui sistem formulir online resmi TK Qur'an Para Sahabat Kampung Baru.
          </p>
        </div>

        {/* Step Indicator */}
        {step < 4 && (
          <div className="flex items-center justify-between mb-8 max-w-lg mx-auto">
            <div className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ${step >= 1 ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                1
              </div>
              <span className="text-xs font-bold text-[#1E293B] hidden sm:inline font-sans">Data Santri</span>
            </div>
            <div className={`flex-1 h-1 mx-3 rounded-full ${step >= 2 ? 'bg-amber-500' : 'bg-slate-200'}`}></div>

            <div className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ${step >= 2 ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                2
              </div>
              <span className="text-xs font-bold text-[#1E293B] hidden sm:inline font-sans">Data Orang Tua</span>
            </div>
            <div className={`flex-1 h-1 mx-3 rounded-full ${step >= 3 ? 'bg-amber-500' : 'bg-slate-200'}`}></div>

            <div className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ${step >= 3 ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                3
              </div>
              <span className="text-xs font-bold text-[#1E293B] hidden sm:inline font-sans">Konfirmasi</span>
            </div>
          </div>
        )}

        {/* Form Container Card */}
        <div className="bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-emerald-100 relative">
          
          {/* STEP 1: DATA CALON SANTRI */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8E2D6]">
                <User className="w-5 h-5 text-[#16423C]" />
                <h3 className="text-base font-serif font-bold text-[#16423C]">
                  Langkah 1: Data Calon Santri
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Nama Lengkap Calon Santri <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="studentFullName"
                    required
                    value={formData.studentFullName}
                    onChange={handleChange}
                    placeholder="Contoh: Muhammad Fatih Al-Faruq"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] focus:ring-2 focus:ring-[#16423C]/10 text-xs sm:text-sm outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Nama Panggilan
                  </label>
                  <input
                    type="text"
                    name="studentNickname"
                    value={formData.studentNickname}
                    onChange={handleChange}
                    placeholder="Contoh: Fatih"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] focus:ring-2 focus:ring-[#16423C]/10 text-xs sm:text-sm outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Jenis Kelamin <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none bg-white font-sans"
                  >
                    <option value="L">Laki-Laki (Ikhwan)</option>
                    <option value="P">Perempuan (Akhwat)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Tempat Lahir <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="birthPlace"
                    required
                    value={formData.birthPlace}
                    onChange={handleChange}
                    placeholder="Batang Hari"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Tanggal Lahir <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="birthDate"
                    required
                    value={formData.birthDate}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Pilihan Kelompok / Kelas <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="selectedClass"
                    value={formData.selectedClass}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none bg-white font-sans"
                  >
                    <option value="Kelompok A (Usia 3.5 - 4.5 Tahun)">Kelompok A (Usia 3.5 - 4.5 Tahun)</option>
                    <option value="Kelompok B (Usia 5 - 6 Tahun)">Kelompok B (Usia 5 - 6 Tahun)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Alamat Lengkap Domisili <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="RT/RW, Dusun, Desa Kampung Baru..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold px-6 py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all text-xs sm:text-sm font-sans"
                >
                  <span>Lanjut ke Data Orang Tua</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: DATA ORANG TUA / WALI */}
          {step === 2 && (
            <form onSubmit={handleNextStep} className="space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8E2D6]">
                <Users className="w-5 h-5 text-[#16423C]" />
                <h3 className="text-base font-serif font-bold text-[#16423C]">
                  Langkah 2: Data Orang Tua / Wali
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Nama Lengkap Ayah / Wali <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fatherName"
                    required
                    value={formData.fatherName}
                    onChange={handleChange}
                    placeholder="Nama Ayah"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Pekerjaan Ayah
                  </label>
                  <input
                    type="text"
                    name="fatherJob"
                    value={formData.fatherJob}
                    onChange={handleChange}
                    placeholder="PNS / Wiraswasta / Petani / Karyawan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Nama Lengkap Ibu <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="motherName"
                    required
                    value={formData.motherName}
                    onChange={handleChange}
                    placeholder="Nama Ibu"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Pekerjaan Ibu
                  </label>
                  <input
                    type="text"
                    name="motherJob"
                    value={formData.motherJob}
                    onChange={handleChange}
                    placeholder="IRT / Guru / Wiraswasta"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    No. WhatsApp Aktif (Untuk Notifikasi) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    required
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    placeholder="Contoh: 081234567890"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Alamat Email (Opsional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="orangtua@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-[#6A7171] hover:text-[#16423C] font-bold px-4 py-2.5 rounded-full border border-[#E8E2D6] text-xs sm:text-sm font-sans"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold px-6 py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all text-xs sm:text-sm font-sans"
                >
                  <span>Lanjut ke Riwayat & Konfirmasi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: RIWAYAT & FINAL SUBMIT */}
          {step === 3 && (
            <form onSubmit={handleFinalSubmit} className="space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8E2D6]">
                <FileText className="w-5 h-5 text-[#16423C]" />
                <h3 className="text-base font-serif font-bold text-[#16423C]">
                  Langkah 3: Informasi Tambahan & Kirim
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Pernah PAUD / Playgroup Sebelumnya?
                  </label>
                  <input
                    type="text"
                    name="previousSchool"
                    value={formData.previousSchool}
                    onChange={handleChange}
                    placeholder="Nama PAUD asal atau tulis Belum Ada"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                    Tahu Info Sekolah Dari Mana?
                  </label>
                  <select
                    name="referralSource"
                    value={formData.referralSource}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none bg-white font-sans"
                  >
                    <option value="Media Sosial / Banner Poster">Poster & Banner Sekolah</option>
                    <option value="Rekomendasi Keluarga / Tetangga">Rekomendasi Alumni / Tetangga</option>
                    <option value="Website Resmi Sekolah">Website Resmi Sekolah</option>
                    <option value="Sosialisasi Ustadzah">Sosialisasi Ustadzah</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                  Catatan Riwayat Kesehatan / Alergi Makanan / Kebiasaan Khusus Ananda
                </label>
                <textarea
                  name="healthNotes"
                  rows={3}
                  value={formData.healthNotes}
                  onChange={handleChange}
                  placeholder="Contoh: Alergi udang, terbiasa minum air hangat, dll..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs sm:text-sm outline-none resize-none font-sans"
                ></textarea>
              </div>

              {/* Summary Preview Box */}
              <div className="bg-[#F9F7F2] rounded-2xl p-4 border border-[#E8E2D6] text-xs text-[#2C3333] space-y-1 font-sans">
                <p className="font-bold text-[#16423C]">Ringkasan Pendaftaran:</p>
                <p>• Calon Santri: <strong>{formData.studentFullName}</strong> ({formData.gender === 'L' ? 'Laki-Laki' : 'Perempuan'})</p>
                <p>• Pilihan: <strong>{formData.selectedClass}</strong></p>
                <p>• Orang Tua: <strong>Ayah {formData.fatherName} & Ibu {formData.motherName}</strong></p>
                <p>• WhatsApp: <strong>{formData.whatsappNumber}</strong></p>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-[#6A7171] hover:text-[#16423C] font-bold px-4 py-2.5 rounded-full border border-[#E8E2D6] text-xs sm:text-sm font-sans"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold px-7 py-3 rounded-full shadow-lg shadow-[#C7A351]/20 transition-all text-xs sm:text-sm disabled:opacity-50 font-sans"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>{isSubmitting ? 'Mengirim Formulir...' : 'KIRIM FORMULIR PPDB SEKARANG'}</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: SUCCESS SLIP & WA NOTIFICATION */}
          {step === 4 && completedPpdb && (
            <div className="text-center py-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#E7F0ED] text-[#16423C] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <span className="text-xs font-bold text-[#16423C] uppercase bg-[#E7F0ED] px-3 py-1 rounded-full font-sans">
                PENDAFTARAN BERHASIL TERCATAT
              </span>

              <h3 className="text-2xl font-serif font-bold text-[#16423C] mt-2 mb-1">
                Alhamdulillah! Formulir Diterima
              </h3>
              
              <p className="text-xs sm:text-sm text-[#6A7171] max-w-md mx-auto mb-6 font-sans">
                Terima kasih atas kepercayaan Ayah & Bunda mendaftarkan ananda ke TK Qur'an Para Sahabat Kampung Baru.
              </p>

              {/* Official Registration Slip Card */}
              <div id="ppdb-slip" className="bg-[#F9F7F2] border-2 border-[#C7A351]/60 rounded-3xl p-6 text-left max-w-lg mx-auto mb-6 shadow-xs font-sans">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D6]">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-xs text-[#16423C]">TK QUR'AN PARA SAHABAT</span>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#FDF3E6] text-[#C7A351] px-2.5 py-0.5 rounded-full border border-[#E8DCC2]">
                    {completedPpdb.registrationNumber}
                  </span>
                </div>

                <div className="py-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6A7171]">Nama Calon Santri:</span>
                    <span className="font-bold text-[#2C3333]">{completedPpdb.studentFullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6A7171]">Kelas Dipilih:</span>
                    <span className="font-semibold text-[#16423C]">{completedPpdb.selectedClass}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6A7171]">Nama Orang Tua:</span>
                    <span className="font-semibold text-[#2C3333]">{completedPpdb.fatherName} / {completedPpdb.motherName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6A7171]">Tanggal Daftar:</span>
                    <span className="font-semibold text-[#2C3333]">{completedPpdb.submissionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6A7171]">Status Awal:</span>
                    <span className="font-bold text-[#C7A351] bg-[#FDF3E6] px-2 py-0.5 rounded-full border border-[#E8DCC2]">Menunggu Konfirmasi</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E8E2D6] text-[11px] text-[#6A7171] italic">
                  * Harap simpan bukti pendaftaran ini untuk keperluan verifikasi berkas dan observasi ananda.
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {/* Send WA Confirmation */}
                <a
                  href={`https://wa.me/6285840829386?text=${encodeURIComponent(
                    `Assalamu'alaikum Ustadzah Eka, saya telah mengisi formulir PPDB Online di website:\n\n*No. Registrasi:* ${completedPpdb.registrationNumber}\n*Nama Santri:* ${completedPpdb.studentFullName}\n*Kelas:* ${completedPpdb.selectedClass}\n*Orang Tua:* ${completedPpdb.fatherName}\n\nMohon konfirmasi langkah selanjutnya untuk observasi santri. Terima kasih.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold px-6 py-3 rounded-full shadow-md transition-colors text-xs sm:text-sm font-sans"
                >
                  <Phone className="w-4 h-4 text-[#C7A351]" />
                  <span>Kirim Notifikasi ke WA Ustadzah Eka</span>
                </a>

                <button
                  onClick={printForm}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F9F7F2] text-[#2C3333] font-bold px-5 py-3 rounded-full border border-[#E8E2D6] text-xs sm:text-sm transition-colors font-sans"
                >
                  <Printer className="w-4 h-4 text-[#6A7171]" />
                  <span>Cetak / Simpan Bukti</span>
                </button>

                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto text-[#6A7171] hover:text-[#16423C] text-xs font-semibold py-2 px-3 font-sans"
                >
                  Daftar Calon Santri Lain
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};

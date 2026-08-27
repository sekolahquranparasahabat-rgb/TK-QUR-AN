import React, { useState } from 'react';
import { Search, Star, Award, BookOpen, Heart, User, CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { searchStudentProgress } from '../services/api.ts';
import type { StudentProgress } from '../types/index.ts';

export const StudentProgressPortal: React.FC = () => {
  const { isStudentPortalOpen, setIsStudentPortalOpen, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<StudentProgress[] | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<StudentProgress | null>(null);

  if (!isStudentPortalOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const data = await searchStudentProgress(searchQuery.trim());
      setResults(data);
      if (data.length > 0) {
        setSelectedStudent(data[0]);
      }
    } catch (err: any) {
      setResults([]);
      setSelectedStudent(null);
      showToast(err.message || 'Data santri tidak ditemukan.', 'error');
    } finally {
      setIsSearching(false);
    }
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= count ? 'text-[#C7A351] fill-[#C7A351]' : 'text-slate-200'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div
      onClick={() => setIsStudentPortalOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F9F7F2] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D6] relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsStudentPortalOpen(false)}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-white border border-[#E8E2D6] hover:bg-[#E7F0ED] w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
          aria-label="Tutup"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#E7F0ED] text-[#16423C] flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-[#16423C]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
            Portal Capaian & Mutaba'ah Santri
          </h2>
          <p className="text-xs sm:text-sm text-[#6A7171] mt-1 font-sans">
            Ayah & Bunda dapat memeriksa progres hafalan Al-Qur'an dan perkembangan adab ananda secara berkala.
          </p>
        </div>

        {/* Search Input Box */}
        <form onSubmit={handleSearch} className="mb-6 font-sans">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6A7171] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik Nama Lengkap / NIS (contoh: Fatih atau 2024001)..."
                className="w-full pl-10 pr-4 py-3 rounded-full border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs sm:text-sm outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all shrink-0 disabled:opacity-50"
            >
              {isSearching ? 'Mencari...' : 'Cari Data'}
            </button>
          </div>
          <p className="text-[11px] text-[#6A7171] mt-2 ml-2">
            * Coba kata kunci contoh: <strong className="text-[#16423C]">Fatih</strong>, <strong className="text-[#16423C]">Aisyah</strong>, atau <strong className="text-[#16423C]">Zaid</strong>
          </p>
        </form>

        {/* Results List if multiple */}
        {results && results.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-4 pb-3 border-b border-[#E8E2D6] font-sans">
            {results.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedStudent(item)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedStudent?.id === item.id
                    ? 'bg-[#16423C] text-white shadow-sm'
                    : 'bg-white text-[#2C3333] hover:bg-[#E7F0ED] border border-[#E8E2D6]'
                }`}
              >
                {item.fullName} ({item.nis})
              </button>
            ))}
          </div>
        )}

        {/* Student Progress Detail Card */}
        {selectedStudent ? (
          <div className="bg-white rounded-2xl p-6 border border-[#E8E2D6] shadow-sm space-y-5">
            
            {/* Student Bio Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8E2D6]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#16423C] text-white flex items-center justify-center font-bold text-lg font-serif">
                  {selectedStudent.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#16423C] leading-tight">
                    {selectedStudent.fullName}
                  </h3>
                  <p className="text-xs text-[#C7A351] font-bold font-sans">
                    NIS: {selectedStudent.nis} • {selectedStudent.className}
                  </p>
                </div>
              </div>

              <div className="text-right font-sans">
                <span className="text-[10px] text-[#6A7171] uppercase block">Diperbarui Pada:</span>
                <span className="text-xs font-bold text-[#2C3333]">{selectedStudent.updatedDate}</span>
              </div>
            </div>

            {/* Tahfizh Progress Block */}
            <div className="bg-[#F9F7F2] rounded-xl p-4 border border-[#E8E2D6]">
              <div className="flex items-center justify-between mb-2 font-sans">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#16423C]" />
                  <h4 className="text-xs font-bold uppercase text-[#16423C] tracking-wider">
                    Capaian Hafalan Al-Qur'an:
                  </h4>
                </div>
                <span className="text-xs font-bold text-[#16423C] bg-[#E7F0ED] px-3 py-1 rounded-full border border-[#BBD0CA]">
                  {selectedStudent.totalSurahsMemorized} / {selectedStudent.targetSurahsTotal} Surat
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-white h-2.5 rounded-full overflow-hidden mb-3 border border-[#E8E2D6]">
                <div
                  className="bg-[#C7A351] h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, (selectedStudent.totalSurahsMemorized / selectedStudent.targetSurahsTotal) * 100)}%`
                  }}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-white p-3 rounded-xl border border-[#E8E2D6] font-sans">
                <div>
                  <span className="text-[#6A7171] block text-[11px]">Surat Terakhir:</span>
                  <span className="font-bold text-[#16423C]">{selectedStudent.lastMemorizedSurah}</span>
                </div>
                <div>
                  <span className="text-[#6A7171] block text-[11px]">Status Ayat:</span>
                  <span className="font-bold text-[#C7A351]">{selectedStudent.lastMemorizedAyah}</span>
                </div>
              </div>
            </div>

            {/* Adab & Character Stars */}
            <div className="bg-[#F9F7F2] rounded-xl p-4 border border-[#E8E2D6] space-y-3 font-sans">
              <h4 className="text-xs font-bold uppercase text-[#16423C] tracking-wider flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#C7A351]" />
                Penilaian Karakter & Pembiasaan:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white p-2.5 rounded-xl text-center border border-[#E8E2D6]">
                  <span className="text-[11px] font-bold text-[#2C3333] block mb-1">Adab Islami</span>
                  <div className="flex justify-center">{renderStars(selectedStudent.adabRating)}</div>
                </div>

                <div className="bg-white p-2.5 rounded-xl text-center border border-[#E8E2D6]">
                  <span className="text-[11px] font-bold text-[#2C3333] block mb-1">Wudhu & Shalat</span>
                  <div className="flex justify-center">{renderStars(selectedStudent.wuduPrayerRating)}</div>
                </div>

                <div className="bg-white p-2.5 rounded-xl text-center border border-[#E8E2D6]">
                  <span className="text-[11px] font-bold text-[#2C3333] block mb-1">Kemandirian Sosial</span>
                  <div className="flex justify-center">{renderStars(selectedStudent.socialSkillRating)}</div>
                </div>
              </div>
            </div>

            {/* Teacher Notes */}
            <div className="bg-[#E7F0ED] rounded-xl p-4 border border-[#BBD0CA] text-xs text-[#16423C] leading-relaxed font-sans">
              <span className="font-bold uppercase text-[10px] block mb-1">
                Catatan Ustadzah Pembimbing:
              </span>
              <p className="italic">"{selectedStudent.teacherNotes}"</p>
            </div>

          </div>
        ) : (
          <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-[#E8E2D6] text-[#6A7171] text-xs font-sans">
            <User className="w-8 h-8 mx-auto text-[#6A7171] mb-2" />
            <p>Silakan ketik nama atau NIS ananda untuk melihat rapor mutaba'ah.</p>
          </div>
        )}

      </div>
    </div>
  );
};

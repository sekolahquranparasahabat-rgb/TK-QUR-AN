import React from 'react';
import { BookOpen, Sparkles, HeartHandshake, Sun, UserCheck, Smile, Check } from 'lucide-react';

export const AdvantagesSection: React.FC = () => {
  const advantages = [
    {
      icon: BookOpen,
      title: "Tahfizh Al-Qur'an",
      desc: "Program hafalan Al-Qur'an Juz 30 yang disesuaikan dengan kapasitas alami dan daya ingat usia emas anak.",
      color: "bg-emerald-100 text-emerald-800 border-emerald-300",
      accent: "text-emerald-700",
      cardBg: "bg-emerald-50/60 hover:bg-emerald-50 border-emerald-200",
      highlights: ["Metode talaqqi berirama ceria", "Pengulangan (murajaah) harian", "Tanpa tekanan & apresiasi bintang"]
    },
    {
      icon: Sparkles,
      title: "Tahsin Al-Qur'an",
      desc: "Membiasakan anak melafalkan makhraj huruf hijaiyah dan membaca Al-Qur'an dengan baik dan benar secara bertahap.",
      color: "bg-amber-100 text-amber-800 border-amber-300",
      accent: "text-amber-700",
      cardBg: "bg-amber-50/60 hover:bg-amber-50 border-amber-200",
      highlights: ["Kartu peraga warna hijaiyah", "Pelafalan tartil sejak dini", "Pengenalan hukum bacaan dasar"]
    },
    {
      icon: HeartHandshake,
      title: "Pendidikan Adab",
      desc: "Menanamkan adab islami kepada Allah, Rasulullah, orang tua, guru, teman sebaya, serta adab terhadap lingkungan.",
      color: "bg-rose-100 text-rose-800 border-rose-300",
      accent: "text-rose-700",
      cardBg: "bg-rose-50/60 hover:bg-rose-50 border-rose-200",
      highlights: ["Adab makan & minum sunnah", "Budaya salam, tolong, & maaf", "Menghormati orang tua & guru"]
    },
    {
      icon: Sun,
      title: "Pembiasaan Ibadah",
      desc: "Membiasakan doa harian, shalat dhuha berjamaah, dzikir pagi, dan aktivitas ibadah praktis sejak usia dini.",
      color: "bg-sky-100 text-sky-800 border-sky-300",
      accent: "text-sky-700",
      cardBg: "bg-sky-50/60 hover:bg-sky-50 border-sky-200",
      highlights: ["Praktik wudhu mandiri", "Simulasi shalat berjamaah", "Hafal 20+ doa kegiatan sehari-hari"]
    },
    {
      icon: UserCheck,
      title: "Pendidikan Karakter",
      desc: "Menumbuhkan kemandirian, kedisiplinan, rasa tanggung jawab, keberanian tampil, serta kepedulian sosial.",
      color: "bg-teal-100 text-teal-800 border-teal-300",
      accent: "text-teal-700",
      cardBg: "bg-teal-50/60 hover:bg-teal-50 border-teal-200",
      highlights: ["Kemandirian merapikan barang", "Keberanian berbicara santun", "Toleransi & berbagi dengan kawan"]
    },
    {
      icon: Smile,
      title: "Pembelajaran Menyenangkan",
      desc: "Pembelajaran berbasis aktivitas bermain yang bermakna, eksplorasi sains, kreativitas seni, dan pengalaman langsung.",
      color: "bg-orange-100 text-orange-800 border-orange-300",
      accent: "text-orange-700",
      cardBg: "bg-orange-50/60 hover:bg-orange-50 border-orange-200",
      highlights: ["Alat Peraga Edukatif (APE)", "Outbound & games motorik", "Eksperimen sains sederhana"]
    }
  ];

  return (
    <section id="keunggulan" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0FDF4] via-white to-[#FFFBEB] border-b border-[#FDE68A] relative overflow-hidden">
      {/* Decorative cheerful bubbles */}
      <div className="absolute top-10 right-8 w-48 h-48 bg-amber-100/60 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-8 w-48 h-48 bg-sky-100/60 rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-800 bg-amber-100 border border-amber-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            ✨ NILAI & KEUNGGULAN SEKOLAH
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Mengapa Memilih TK Qur'an Para Sahabat?
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Kami mengintegrasikan pondasi Al-Qur'an dan pembiasaan adab nabawiyah dengan kurikulum usia dini yang ceria, aman, dan mendidik ananda secara menyeluruh.
          </p>
        </div>

        {/* 6 Advantages Cards Grid with Bright Cheerful Colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {advantages.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className={`${item.cardBg} rounded-3xl p-6 sm:p-7 border shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1`}
              >
                <div>
                  {/* Icon with playful bounce */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border-2 ${item.color} shadow-xs group-hover:scale-110 transition-transform`}>
                    <IconComp className={`w-7 h-7 ${item.accent}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#16423C] mb-2.5 group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5 font-sans">
                    {item.desc}
                  </p>
                </div>

                {/* Highlights list with cheerful badges */}
                <div className="pt-4 border-t border-black/5 space-y-2">
                  {item.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs font-medium text-[#1E293B]">
                      <div className="w-4 h-4 rounded-full bg-white text-emerald-600 shadow-2xs flex items-center justify-center shrink-0 border border-emerald-200">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

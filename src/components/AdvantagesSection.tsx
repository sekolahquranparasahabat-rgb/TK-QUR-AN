import React from 'react';
import { BookOpen, Sparkles, HeartHandshake, Sun, UserCheck, Smile, Check } from 'lucide-react';

export const AdvantagesSection: React.FC = () => {
  const advantages = [
    {
      icon: BookOpen,
      title: "Tahfizh Al-Qur'an",
      desc: "Program hafalan Al-Qur'an Juz 30 yang disesuaikan dengan kapasitas alami dan daya ingat usia emas anak.",
      color: "bg-[#E7F0ED] text-[#16423C] border-[#BBD0CA]",
      accent: "text-[#16423C]",
      highlights: ["Metode talaqqi berirama ceria", "Pengulangan (murajaah) harian", "Tanpa tekanan & apresiasi bintang"]
    },
    {
      icon: Sparkles,
      title: "Tahsin Al-Qur'an",
      desc: "Membiasakan anak melafalkan makhraj huruf hijaiyah dan membaca Al-Qur'an dengan baik dan benar secara bertahap.",
      color: "bg-[#FDF3E6] text-[#C7A351] border-[#E8DCC2]",
      accent: "text-[#C7A351]",
      highlights: ["Kartu peraga warna hijaiyah", "Pelafalan tartil sejak dini", "Pengenalan hukum bacaan dasar"]
    },
    {
      icon: HeartHandshake,
      title: "Pendidikan Adab",
      desc: "Menanamkan adab islami kepada Allah, Rasulullah, orang tua, guru, teman sebaya, serta adab terhadap lingkungan.",
      color: "bg-[#E7F0ED] text-[#16423C] border-[#BBD0CA]",
      accent: "text-[#16423C]",
      highlights: ["Adab makan & minum sunnah", "Budaya salam, tolong, & maaf", "Menghormati orang tua & guru"]
    },
    {
      icon: Sun,
      title: "Pembiasaan Ibadah",
      desc: "Membiasakan doa harian, shalat dhuha berjamaah, dzikir pagi, dan aktivitas ibadah praktis sejak usia dini.",
      color: "bg-[#FDF3E6] text-[#C7A351] border-[#E8DCC2]",
      accent: "text-[#C7A351]",
      highlights: ["Praktik wudhu mandiri", "Simulasi shalat berjamaah", "Hafal 20+ doa kegiatan sehari-hari"]
    },
    {
      icon: UserCheck,
      title: "Pendidikan Karakter",
      desc: "Menumbuhkan kemandirian, kedisiplinan, rasa tanggung jawab, keberanian tampil, serta kepedulian sosial.",
      color: "bg-[#E7F0ED] text-[#16423C] border-[#BBD0CA]",
      accent: "text-[#16423C]",
      highlights: ["Kemandirian merapikan barang", "Keberanian berbicara santun", "Toleransi & berbagi dengan kawan"]
    },
    {
      icon: Smile,
      title: "Pembelajaran Menyenangkan",
      desc: "Pembelajaran berbasis aktivitas bermain yang bermakna, eksplorasi sains, kreativitas seni, dan pengalaman langsung.",
      color: "bg-[#FDF3E6] text-[#C7A351] border-[#E8DCC2]",
      accent: "text-[#C7A351]",
      highlights: ["Alat Peraga Edukatif (APE)", "Outbound & games motorik", "Eksperimen sains sederhana"]
    }
  ];

  return (
    <section id="keunggulan" className="py-16 sm:py-24 bg-white border-b border-[#E8E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            NILAI & KEUNGGULAN SEKOLAH
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Mengapa Memilih TK Qur'an Para Sahabat?
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Kami mengintegrasikan pondasi Al-Qur'an dan pembiasaan adab nabawiyah dengan kurikulum usia dini yang ceria, aman, dan mendidik ananda secara menyeluruh.
          </p>
        </div>

        {/* 6 Advantages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {advantages.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#F9F7F2] rounded-2xl p-6 sm:p-7 border border-[#E8E2D6] hover:border-[#BBD0CA] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${item.color} group-hover:scale-105 transition-transform`}>
                    <IconComp className={`w-6 h-6 ${item.accent}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#16423C] mb-2.5 group-hover:text-[#1E5D53] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed mb-5 font-sans">
                    {item.desc}
                  </p>
                </div>

                {/* Highlights list */}
                <div className="pt-4 border-t border-[#E8E2D6] space-y-2">
                  {item.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs text-[#2C3333]">
                      <div className="w-4 h-4 rounded-full bg-[#E7F0ED] text-[#16423C] flex items-center justify-center shrink-0">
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

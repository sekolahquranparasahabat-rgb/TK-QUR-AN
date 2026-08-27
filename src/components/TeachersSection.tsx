import React from 'react';
import { GraduationCap, Award, Phone, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const TeachersSection: React.FC = () => {
  const { publicData } = useApp();
  const teachers = publicData?.teachers || [];

  return (
    <section id="guru" className="py-16 sm:py-24 bg-[#F9F7F2] border-b border-[#E8E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            ASATIDZ & PENDIDIK
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Guru & Tenaga Kependidikan
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Didukung oleh para pendidik yang sabar, bersertifikasi, berakhlak mulia, dan berdedikasi tinggi membimbing ananda dengan keteladanan Qur'ani.
          </p>
        </div>

        {/* Teachers Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#E8E2D6] hover:border-[#BBD0CA] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Photo Box */}
              <div className="relative aspect-4/5 overflow-hidden bg-[#16423C]">
                <img
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Gradient bottom bar */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#16423C]/90 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block bg-[#C7A351] text-white font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full mb-1">
                    {teacher.role}
                  </span>
                </div>
              </div>

              {/* Info Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#16423C] group-hover:text-[#1E5D53] transition-colors leading-snug mb-1">
                    {teacher.name}
                  </h3>
                  
                  {/* Specialty */}
                  <p className="text-xs font-medium text-[#1E5D53] mb-3 flex items-center gap-1.5 font-sans">
                    <Award className="w-3.5 h-3.5 shrink-0 text-[#C7A351]" />
                    <span>{teacher.specialty}</span>
                  </p>

                  {/* Education */}
                  <div className="flex items-center gap-1.5 text-[11px] text-[#6A7171] mb-3 font-sans">
                    <GraduationCap className="w-3.5 h-3.5 text-[#6A7171] shrink-0" />
                    <span>{teacher.education}</span>
                  </div>

                  {/* Short Bio */}
                  <p className="text-xs text-[#6A7171] leading-relaxed mb-4 font-sans">
                    {teacher.bio}
                  </p>
                </div>

                {/* Direct WA Contact Button if available */}
                {teacher.phone && (
                  <div className="pt-3 border-t border-[#E8E2D6]">
                    <a
                      href={`https://wa.me/62${teacher.phone.replace(/^0/, '')}?text=${encodeURIComponent(`Assalamu'alaikum ${teacher.name}, saya ingin bersilaturahim mengenai TK Qur'an Para Sahabat.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#16423C] bg-[#E7F0ED] hover:bg-[#D3E4DF] py-2 rounded-full border border-[#BBD0CA] transition-colors font-sans"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#16423C]" />
                      <span>Hubungi Pengajar</span>
                    </a>
                  </div>
                )}

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

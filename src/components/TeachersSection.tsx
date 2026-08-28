import React from 'react';
import { GraduationCap, Award, Phone, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const TeachersSection: React.FC = () => {
  const { publicData } = useApp();
  const teachers = publicData?.teachers || [];

  return (
    <section id="guru" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0FDF4] via-[#FFFDF7] to-[#FFFBEB] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Decorative ambient glows */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            🌻 ASATIDZ & PENDIDIK TERCINTA
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Guru & Tenaga Kependidikan
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Didukung oleh para pendidik yang sabar, bersertifikasi, berakhlak mulia, dan berdedikasi tinggi membimbing ananda dengan keteladanan Qur'ani.
          </p>
        </div>

        {/* Teachers Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-3xl overflow-hidden border-2 border-emerald-100/80 hover:border-amber-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group transform hover:-translate-y-1"
            >
              {/* Photo Box */}
              <div className="relative aspect-4/5 overflow-hidden bg-emerald-900">
                <img
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Gradient bottom bar */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-[10px] uppercase px-3 py-1 rounded-full mb-1 shadow-xs">
                    {teacher.role}
                  </span>
                </div>
              </div>

              {/* Info Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#16423C] group-hover:text-emerald-800 transition-colors leading-snug mb-1">
                    {teacher.name}
                  </h3>
                  
                  {/* Specialty */}
                  <p className="text-xs font-bold text-amber-700 mb-3 flex items-center gap-1.5 font-sans">
                    <Award className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                    <span>{teacher.specialty}</span>
                  </p>

                  {/* Education */}
                  <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] mb-3 font-sans">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{teacher.education}</span>
                  </div>

                  {/* Short Bio */}
                  <p className="text-xs text-[#64748B] leading-relaxed mb-4 font-sans">
                    {teacher.bio}
                  </p>
                </div>

                {/* Direct WA Contact Button if available */}
                {teacher.phone && (
                  <div className="pt-3 border-t border-slate-100">
                    <a
                      href={`https://wa.me/62${teacher.phone.replace(/^0/, '')}?text=${encodeURIComponent(`Assalamu'alaikum ${teacher.name}, saya ingin bersilaturahim mengenai TK Qur'an Para Sahabat.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#16423C] bg-emerald-50 hover:bg-amber-100 hover:text-amber-900 py-2.5 rounded-full border border-emerald-200 hover:border-amber-300 transition-all font-sans shadow-2xs"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-700" />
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

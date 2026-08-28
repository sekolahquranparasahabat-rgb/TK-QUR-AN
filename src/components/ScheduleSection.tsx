import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, ChevronRight, BellRing } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const ScheduleSection: React.FC = () => {
  const { publicData, setIsPpdbModalOpen, showToast } = useApp();
  const schedules = publicData?.schedules || [];

  const handleReminder = (title: string) => {
    showToast(`Pengingat untuk agenda "${title}" berhasil disetel. Notifikasi akan dikirim menjelang hari H.`, 'info');
  };

  return (
    <section id="jadwal" className="py-16 sm:py-20 bg-gradient-to-b from-[#F0F9FF] via-white to-[#F0FDF4] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Playful background glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-5 right-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-sky-800 bg-sky-100 border border-sky-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            📅 AGENDA & KALENDER CERIA
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Jadwal Kegiatan Sekolah Real-Time
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Pantau rangkaian aktivitas akademik, parenting gathering, manasik haji cilik, dan wisuda tahfizh santri secara berkala.
          </p>
        </div>

        {/* Schedule Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {schedules.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-sky-100/80 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full shadow-2xs">
                    {item.category}
                  </span>
                  
                  {item.isUpcoming && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                      Akan Datang
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-serif font-bold text-[#16423C] mb-3 group-hover:text-emerald-800 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-5 font-sans">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#2C3333] font-sans">
                  <Calendar className="w-4 h-4 text-[#16423C] shrink-0" />
                  <span>{item.date}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#6A7171] font-sans">
                  <Clock className="w-4 h-4 text-[#6A7171] shrink-0" />
                  <span>{item.time}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#6A7171] font-sans">
                  <MapPin className="w-4 h-4 text-[#6A7171] shrink-0" />
                  <span>{item.location}</span>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <button
                    onClick={() => handleReminder(item.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16423C] hover:bg-[#D3E4DF] bg-[#E7F0ED] px-3.5 py-1.5 rounded-full border border-[#BBD0CA] transition-colors font-sans"
                  >
                    <BellRing className="w-3.5 h-3.5" />
                    <span>Ingatkan Saya</span>
                  </button>

                  <a
                    href={`https://wa.me/6285840829386?text=${encodeURIComponent(`Assalamu'alaikum, saya ingin bertanya info terkait agenda: ${item.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#6A7171] hover:text-[#16423C] flex items-center gap-0.5 font-sans"
                  >
                    <span>Tanya Panitia</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

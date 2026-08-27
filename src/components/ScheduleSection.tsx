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
    <section id="jadwal" className="py-16 sm:py-20 bg-[#F9F7F2] border-b border-[#E8E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            AGENDA & KALENDER
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Jadwal Kegiatan Sekolah Real-Time
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Pantau rangkaian aktivitas akademik, parenting gathering, manasik haji cilik, dan wisuda tahfizh santri secara berkala.
          </p>
        </div>

        {/* Schedule Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {schedules.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 border border-[#E8E2D6] hover:border-[#BBD0CA] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  
                  {item.isUpcoming && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16423C] bg-[#E7F0ED] px-2.5 py-0.5 rounded-full border border-[#BBD0CA]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16423C] animate-pulse"></span>
                      Akan Datang
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-serif font-bold text-[#16423C] mb-3">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed mb-5 font-sans">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E2D6] space-y-2">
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

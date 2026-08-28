import React, { useState } from 'react';
import { Star, Quote, MessageSquarePlus, CheckCircle2, User } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { submitTestimonial } from '../services/api.ts';

export const TestimonialsSection: React.FC = () => {
  const { publicData, showToast } = useApp();
  const testimonials = publicData?.testimonials || [];

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [roleDescription, setRoleDescription] = useState('Orang Tua Santri Kelompok A');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !content.trim()) {
      showToast('Mohon lengkapi nama dan ulasan testimoni Anda.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitTestimonial({
        parentName,
        childName,
        roleDescription,
        content,
        rating
      });
      setSubmitted(true);
      showToast('Jazakumullah khairan! Testimoni Anda berhasil dikirimkan.', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal mengirim testimoni', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="testimoni" className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF7] via-[#FFFBEB] to-[#F0F9FF] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Cheerful background glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-800 bg-amber-100 border border-amber-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            💬 PENGALAMAN ORANG TUA CERIA
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Kata Ayah & Bunda Santri
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Kisah nyata perkembangan hafalan, kemandirian shalat, dan perubahan adab ananda setelah bergabung di TK Qur'an Para Sahabat.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-amber-100 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1"
            >
              <div>
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= item.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-amber-400/60" />
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed italic mb-6 font-sans">
                  "{item.content}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#E8E2D6] font-sans">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-[#E7F0ED] flex items-center justify-center font-bold text-[#16423C] shrink-0">
                  {item.avatarUrl ? (
                    <img src={item.avatarUrl} alt={item.parentName} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-[#16423C]" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#16423C] leading-tight">
                    {item.parentName}
                  </h4>
                  <p className="text-[11px] text-[#C7A351] font-medium">
                    {item.childName ? `Orang Tua Ananda ${item.childName}` : item.roleDescription}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Submit Review CTA */}
        <div className="text-center">
          <button
            onClick={() => setIsFormOpen(true)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#16423C] bg-white hover:bg-[#E7F0ED] border border-[#E8E2D6] px-6 py-3 rounded-full transition-colors shadow-2xs font-sans"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#C7A351]" />
            <span>Bagikan Pengalaman Anda Bersama Kami</span>
          </button>
        </div>

        {/* Testimonial Form Modal */}
        {isFormOpen && (
          <div
            onClick={() => setIsFormOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F9F7F2] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D6] relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-serif font-bold text-[#16423C]">
                  Tulis Testimoni Ayah / Bunda
                </h3>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="text-slate-400 hover:text-slate-700 bg-white border border-[#E8E2D6] w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 rounded-full bg-[#E7F0ED] text-[#16423C] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#16423C] mb-1">
                    Jazakumullah Khairan Katsiran!
                  </h4>
                  <p className="text-xs text-[#6A7171] mb-4 font-sans">
                    Ulasan Anda telah kami terima dan akan ditampilkan setelah verifikasi admin.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setIsFormOpen(false);
                    }}
                    className="bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-5 py-2 rounded-full"
                  >
                    Tutup
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                      Nama Ayah / Bunda <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Contoh: Bunda Aisyah"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs outline-none font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                        Nama Ananda
                      </label>
                      <input
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="Contoh: Fatih"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs outline-none font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                        Rating Bintang
                      </label>
                      <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] text-xs outline-none bg-white font-sans"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Bintang)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Bintang)</option>
                        <option value={3}>⭐⭐⭐ (3 Bintang)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C3333] mb-1 font-sans">
                      Kisah & Ulasan Anda <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Bagaimana perubahan hafalan, adab, atau kemandirian ananda selama di TK Qur'an Para Sahabat?"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D6] bg-white focus:border-[#16423C] text-xs outline-none resize-none font-sans"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#C7A351] hover:bg-[#B3903F] text-white font-bold text-xs sm:text-sm py-3 rounded-full shadow-md shadow-[#C7A351]/20 transition-all disabled:opacity-50 font-sans"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Testimoni'}
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

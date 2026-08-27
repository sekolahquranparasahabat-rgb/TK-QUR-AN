import React from 'react';
import { X, Calendar, User, Clock, Share2, Tag, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const ArticleModal: React.FC = () => {
  const { activeArticle, setActiveArticle, showToast } = useApp();

  if (!activeArticle) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: activeArticle.title,
        text: activeArticle.excerpt,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${activeArticle.title} - ${window.location.href}`);
      showToast('Tautan artikel berhasil disalin!', 'info');
    }
  };

  return (
    <div
      onClick={() => setActiveArticle(null)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F9F7F2] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D6] relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={() => setActiveArticle(null)}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-white border border-[#E8E2D6] hover:bg-[#E7F0ED] w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
          aria-label="Tutup"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cover Image */}
        <div className="relative aspect-16/9 rounded-2xl overflow-hidden mb-6 bg-slate-100 border border-[#E8E2D6]">
          <img
            src={activeArticle.coverImage}
            alt={activeArticle.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3">
            <span className="bg-[#16423C] text-white font-bold text-xs uppercase px-3 py-1 rounded-full shadow-sm font-sans">
              {activeArticle.category}
            </span>
          </div>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6A7171] mb-3 pb-3 border-b border-[#E8E2D6] font-sans">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#16423C]" />
            <span className="font-bold text-[#16423C]">{activeArticle.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#6A7171]" />
            <span>{activeArticle.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#6A7171]" />
            <span>{activeArticle.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C] leading-snug mb-4">
          {activeArticle.title}
        </h2>

        {/* Content Body */}
        <div className="text-xs sm:text-sm text-[#2C3333] leading-relaxed space-y-4 mb-6 font-sans">
          {activeArticle.content.split('\n\n').map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E8E2D6] mb-6 font-sans">
          <Tag className="w-3.5 h-3.5 text-[#C7A351]" />
          {activeArticle.tags.map((t, idx) => (
            <span key={idx} className="text-[11px] font-bold text-[#16423C] bg-[#E7F0ED] px-3 py-1 rounded-full border border-[#BBD0CA]">
              #{t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 font-sans">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16423C] bg-white hover:bg-[#E7F0ED] px-4 py-2 rounded-full border border-[#E8E2D6] transition-colors shadow-2xs"
          >
            <Share2 className="w-3.5 h-3.5 text-[#C7A351]" />
            <span>Bagikan Artikel Ini</span>
          </button>

          <button
            onClick={() => setActiveArticle(null)}
            className="text-xs font-bold text-[#6A7171] hover:text-[#16423C] px-4 py-2"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};

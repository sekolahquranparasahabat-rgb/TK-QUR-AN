import React, { useState } from 'react';
import { Calendar, User, Clock, ArrowRight, Tag, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import type { ArticleItem } from '../types/index.ts';

export const NewsSection: React.FC = () => {
  const { publicData, setActiveArticle } = useApp();
  const articles = publicData?.articles || [];
  const [selectedTag, setSelectedTag] = useState<string>('Semua');

  const tags = ['Semua', 'Parenting Islami', 'Info PPDB', 'Kegiatan Sekolah', 'Tips Tahfizh'];

  const filteredArticles = selectedTag === 'Semua'
    ? articles
    : articles.filter(a => a.category === selectedTag || a.tags.includes(selectedTag));

  return (
    <section id="berita" className="py-16 sm:py-24 bg-gradient-to-b from-[#F0FDF4] via-white to-[#FFFDF7] border-b border-[#BAE6FD] relative overflow-hidden">
      {/* Playful background glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-full inline-block shadow-2xs">
            📰 KABAR & EDUKASI KELUARGA
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Berita & Artikel Parenting Islami
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
            Wawasan seputar stimulasi tumbuh kembang anak, kiat membersamai hafalan Qur'an di rumah, dan agenda sekolah terkini.
          </p>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all font-sans shadow-xs ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-amber-500/25'
                  : 'bg-white text-[#334155] hover:bg-amber-50 hover:text-amber-800 border border-amber-200/80'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="bg-white rounded-3xl overflow-hidden border-2 border-emerald-100/70 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group transform hover:-translate-y-1"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#16423C] text-white font-bold text-[10px] uppercase px-3 py-1 rounded-full shadow-sm font-sans">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  {/* Meta date & author */}
                  <div className="flex items-center gap-4 text-xs text-[#6A7171] mb-3 font-sans">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#16423C]" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#6A7171]" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#16423C] leading-snug group-hover:text-[#C7A351] transition-colors mb-2.5 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed line-clamp-3 mb-4 font-sans">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-[#E8E2D6] font-sans">
                <div className="flex items-center gap-2 text-xs text-[#2C3333] font-semibold">
                  <User className="w-3.5 h-3.5 text-[#6A7171]" />
                  <span className="truncate max-w-[140px]">{article.author}</span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C7A351] group-hover:translate-x-1 transition-transform">
                  <span>Baca</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

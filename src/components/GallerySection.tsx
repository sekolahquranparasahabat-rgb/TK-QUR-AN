import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, X, Calendar, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import type { GalleryItem } from '../types/index.ts';

export const GallerySection: React.FC = () => {
  const { publicData } = useApp();
  const galleryItems = publicData?.gallery || [];
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const categories = [
    'Semua',
    'Tahfizh',
    'Ibadah',
    'Pembelajaran',
    'Outdoor',
    'Kreativitas',
    'Kegiatan Sekolah',
    'PPDB'
  ];

  const filteredItems = selectedCategory === 'Semua'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="galeri" className="py-16 sm:py-24 bg-white border-b border-[#E8E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-4 py-1.5 rounded-full inline-block">
            DOKUMENTASI AKTIVITAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16423C] mt-3 mb-4">
            Galeri Kegiatan Santri
          </h2>
          <p className="text-sm sm:text-base text-[#6A7171] leading-relaxed font-sans">
            Momen kebersamaan, keceriaan menghafal Al-Qur'an, praktik ibadah, dan eksplorasi dunia anak di TK Qur'an Para Sahabat Kampung Baru.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#16423C] text-white shadow-sm'
                  : 'bg-[#F9F7F2] text-[#2C3333] border border-[#E8E2D6] hover:bg-[#E7F0ED]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group cursor-pointer bg-[#F9F7F2] rounded-2xl overflow-hidden border border-[#E8E2D6] hover:border-[#BBD0CA] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Image Thumbnail */}
              <div className="relative aspect-4/3 overflow-hidden bg-[#16423C]/10">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-[#16423C]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white text-[#16423C] flex items-center justify-center shadow-md">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>

                {/* Category Pill on Image */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="bg-[#F9F7F2]/90 backdrop-blur-xs text-[#16423C] font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow-xs border border-[#E8E2D6]">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Caption Box */}
              <div className="p-4 flex flex-col justify-between flex-1">
                <h3 className="text-sm font-serif font-bold text-[#16423C] line-clamp-1 group-hover:text-[#1E5D53] transition-colors mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6A7171] line-clamp-2 leading-relaxed font-sans">
                  {item.caption}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Lightbox Zoom Modal */}
        {activePhoto && (
          <div
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F9F7F2] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 border border-[#E8E2D6]"
            >
              {/* Image */}
              <div className="relative max-h-[65vh] bg-black flex items-center justify-center">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-[65vh] w-auto object-contain mx-auto"
                />
                <button
                  onClick={() => setActivePhoto(null)}
                  className="absolute top-3 right-3 bg-black/60 hover:bg-black text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors text-sm font-bold"
                  aria-label="Tutup"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Caption Detail */}
              <div className="p-6 bg-[#F9F7F2]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#C7A351] bg-[#FDF3E6] border border-[#E8DCC2] px-3 py-0.5 rounded-full font-sans">
                    {activePhoto.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-[#6A7171] font-sans">
                    <Calendar className="w-3.5 h-3.5 text-[#6A7171]" />
                    <span>{activePhoto.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-serif font-bold text-[#16423C] mb-2">
                  {activePhoto.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-[#6A7171] leading-relaxed font-sans">
                  {activePhoto.caption}
                </p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

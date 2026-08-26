// src/components/CampusGallery.jsx
import React, { useState } from 'react';
import { 
  Camera, 
  Eye, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import { galleryCategories, galleryData } from '../data/schoolData';

export default function CampusGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const filteredImages = activeCategory === 'All'
    ? galleryData
    : galleryData.filter(item => item.category === activeCategory);

  const handleOpenLightbox = (index) => {
    setActiveImageIndex(index);
  };

  const handleCloseLightbox = () => {
    setActiveImageIndex(null);
  };

  const handleNext = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % filteredImages.length);
    }
  };

  const handlePrev = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 text-amber-400" />
            Vibrant Campus Life
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore Our World-Class Infrastructure
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Immerse yourself in our 25-acre green academic sanctuary featuring high-tech smart suites, Olympic athletics, and inspiring creative spaces.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {galleryCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20 scale-105'
                    : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-amber-500/50 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Category Pill Tag */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-md text-[10px] font-bold text-amber-400 border border-slate-700 uppercase tracking-wide">
                  {item.category}
                </span>
              </div>

              {/* Quick View Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-amber-400/90 text-slate-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <Eye className="w-4 h-4" />
              </div>

              {/* Caption & Description */}
              <div className="absolute bottom-0 inset-x-0 p-4 text-left">
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeImageIndex !== null && filteredImages[activeImageIndex] && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors z-10"
              aria-label="Close image preview"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-slate-800/80 hover:bg-amber-400 hover:text-slate-950 text-white transition-all z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-slate-800/80 hover:bg-amber-400 hover:text-slate-950 text-white transition-all z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <div className="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-black">
                <img
                  src={filteredImages[activeImageIndex].image}
                  alt={filteredImages[activeImageIndex].title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
                    {filteredImages[activeImageIndex].category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                    {filteredImages[activeImageIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    {filteredImages[activeImageIndex].description}
                  </p>
                </div>

                <div className="text-xs text-slate-500 font-mono">
                  {activeImageIndex + 1} of {filteredImages.length}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

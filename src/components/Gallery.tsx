import React, { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryProps {
  imagesRef: { src: string; caption: string }[];
}

export default function Gallery({ imagesRef }: GalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActiveIdx(index);
  };

  const closeLightbox = () => {
    setActiveIdx(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx + 1) % imagesRef.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx - 1 + imagesRef.length) % imagesRef.length);
    }
  };

  return (
    <div className="py-12 px-6 flex flex-col items-center">
      <div className="text-center max-w-sm mb-10">
        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-pink-100 text-brand-pink mb-2">
          <Camera className="w-4 h-4 text-brand-pink-dark" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-gray-800 tracking-tight mb-2">
          Galeri Momen Indah
        </h2>
        <p className="text-xs text-gray-500 leading-relaxed">
          Kilas balik keindahan rangkaian kasih sayang yang terjalin dalam harmoni kesucian bunga melati.
        </p>
      </div>

      {/* Polaroid Elegant Grid */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {imagesRef.map((img, index) => (
          <div
            key={index}
            onClick={() => openLightbox(index)}
            className="bg-white border border-pink-100 rounded-2xl p-2.5 shadow-sm hover:shadow-md hover:scale-[1.02] cursor-zoom-in transition-all duration-300"
          >
            <div className="aspect-square w-full rounded-xl overflow-hidden relative mb-2">
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-900/10 to-transparent"></div>
            </div>
            <p className="text-[9px] font-semibold text-center text-gray-500 truncate font-sans px-1 uppercase tracking-wider">
              {img.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Fullscreen Interactive Lightbox Modal */}
      {activeIdx !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-55 flex flex-col items-center justify-center p-4"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Interactive slider container */}
          <div className="relative w-full max-w-lg max-h-[75vh] flex items-center justify-center">
            {/* Left navigation */}
            <button
              onClick={prevImage}
              className="absolute left-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all cursor-pointer z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={imagesRef[activeIdx].src}
              alt={imagesRef[activeIdx].caption}
              className="max-w-full max-h-[70vh] rounded-2xl object-contain shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />

            {/* Right navigation */}
            <button
              onClick={nextImage}
              className="absolute right-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all cursor-pointer z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Image caption */}
          <span className="text-sm font-medium text-white/90 tracking-wide mt-6 bg-black/40 px-5 py-1.5 rounded-full border border-white/5 font-serif">
            {imagesRef[activeIdx].caption}
          </span>
        </div>
      )}
    </div>
  );
}

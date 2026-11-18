import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, productName }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = images[activeImageIndex] || images[0];

  return (
    <div className="space-y-4">
      {/* Main Image Stage */}
      <div
        className="relative aspect-[4/5] bg-[#EFE9DC] overflow-hidden rounded-[4px] border border-hairline cursor-crosshair"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={productName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: isZoomed ? 1.08 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover object-center select-none"
          />
        </AnimatePresence>

        <div className="absolute bottom-3 left-3 bg-ink/75 backdrop-blur-[2px] text-background text-[10px] font-mono uppercase px-2 py-0.5 rounded-[2px] pointer-events-none">
          Hover to inspect weave
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex items-center gap-3">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              className={`relative w-16 h-20 rounded-[3px] overflow-hidden border transition-all ${
                idx === activeImageIndex
                  ? 'border-accent ring-1 ring-accent'
                  : 'border-hairline hover:border-muted/50'
              }`}
            >
              <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

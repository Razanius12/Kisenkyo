import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { createPortal } from 'react-dom';

interface TestimonialsProps {
  images: string[];
}

function ImageViewerModal({ images, index, onClose, onPrev, onNext }: { images: string[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const [panStartX, setPanStartX] = useState(0);
  const [panStartY, setPanStartY] = useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.93 : 1.04; // Zoom out or in sensitivity
    setZoom((prev) => Math.max(1, Math.min(prev * delta, 5)));
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsPanning(true);
    setPanStartX(e.clientX - panX);
    setPanStartY(e.clientY - panY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    setPanX(e.clientX - panStartX);
    setPanY(e.clientY - panStartY);
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
      onClick={onClose}
    >
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '90vw',
          height: '90vh',
          backgroundColor: '#000',
          borderRadius: '0.5rem',
          overflow: 'hidden',
          cursor: isPanning ? 'grabbing' : 'grab',
        }}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <img
          src={images[index]}
          alt={`Livery showcase ${index + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
            transition: isPanning ? 'none' : 'transform 0.2s ease-out',
            transformOrigin: 'center',
          }}
          draggable={false}
        />

        {/* Prev button */}
        <button
          aria-label="Previous"
          onClick={onPrev}
          style={{
            position: 'absolute',
            left: '0.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '9999px',
            padding: '0.5rem 0.75rem',
            fontSize: '1.5rem',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.75)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)')}
        >
          ‹
        </button>

        {/* Next button */}
        <button
          aria-label="Next"
          onClick={onNext}
          style={{
            position: 'absolute',
            right: '0.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '9999px',
            padding: '0.5rem 0.75rem',
            fontSize: '1.5rem',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.75)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)')}
        >
          ›
        </button>

        {/* Close button */}
        <button
          aria-label="Close"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '0.5rem',
            right: '0.5rem',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '9999px',
            width: '2rem',
            height: '2rem',
            fontSize: '1.5rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.75)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)')}
        >
          ✕
        </button>

        {/* Zoom level indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: '1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            fontSize: '0.875rem',
          }}
        >
          {Math.round(zoom * 100)}%
        </div>
      </div>
    </div>,
    document.body
  );
}

export function Testimonials({ images }: TestimonialsProps) {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0015]">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-white text-center mb-16"
        >
          {t('testimonialsHeading')}
        </motion.h2>

        <div className="grid grid-cols-3 gap-6" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative aspect-square overflow-hidden rounded-sm group bg-[#1a0a2e] border border-fuchsia-900/30 hover:border-fuchsia-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(232,121,249,0.15)] cursor-pointer"
              onClick={() => setOpenIndex(index)}
            >
              <img
                src={image}
                alt={`Livery showcase ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Image viewer modal */}
        {openIndex !== null && (
          <ImageViewerModal
            images={images}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onPrev={() => setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length))}
            onNext={() => setOpenIndex((i) => (i === null ? null : (i + 1) % images.length))}
          />
        )}
      </div>
    </section>
  );
}

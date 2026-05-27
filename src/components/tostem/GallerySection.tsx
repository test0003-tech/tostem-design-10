"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

const galleryImages = [
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Tostem-Chevalife_10.jpg", title: "TOSTEM Chevalife", span: "col-span-2 row-span-2" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/The-Connect-13-lowres.jpg", title: "The Connect", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Tara-Keree-43.jpg", title: "Tara Keree", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/SJP1631-Enhanced-NR-Edit.jpg", title: "SJP Residence", span: "col-span-1 row-span-2" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/SJP1544-Edit.jpg", title: "SJP Interior", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Nirvana-Beyond-03-lowres.jpg", title: "Nirvana Beyond", span: "col-span-2 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/DSC_7850-JPG.jpg", title: "Modern Living", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/DSC03783-1.jpg", title: "Elegant Design", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/DJI_0528-1.jpg", title: "Aerial View", span: "col-span-2 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/05-Central-Dry-Court-18.jpg", title: "Central Dry Court", span: "col-span-1 row-span-2" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/1-19.jpg", title: "Contemporary Home", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Copy-of-12.jpg", title: "Luxury Interior", span: "col-span-1 row-span-1" },
];

// Mobile collage layout — 2 columns, some images span both
const mobileGalleryImages = [
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Tostem-Chevalife_10.jpg", title: "TOSTEM Chevalife", span: "col-span-2 row-span-2" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/The-Connect-13-lowres.jpg", title: "The Connect", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Tara-Keree-43.jpg", title: "Tara Keree", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/SJP1631-Enhanced-NR-Edit.jpg", title: "SJP Residence", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/SJP1544-Edit.jpg", title: "SJP Interior", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Nirvana-Beyond-03-lowres.jpg", title: "Nirvana Beyond", span: "col-span-2 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/DSC_7850-JPG.jpg", title: "Modern Living", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/DSC03783-1.jpg", title: "Elegant Design", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/DJI_0528-1.jpg", title: "Aerial View", span: "col-span-2 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/05-Central-Dry-Court-18.jpg", title: "Central Dry Court", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/1-19.jpg", title: "Contemporary Home", span: "col-span-1 row-span-1" },
  { src: "https://www.tostemindia.com/wp-content/uploads/2025/04/Copy-of-12.jpg", title: "Luxury Interior", span: "col-span-2 row-span-1" },
];

const MOBILE_PER_PAGE = 6;
const DESKTOP_PER_PAGE = 12;

export function GallerySection() {
  const { themeData, designConfig } = useThemeStore();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);
  const lightboxTimerRef = useRef<NodeJS.Timeout | null>(null);
  const restartTimerRef = useRef<NodeJS.Timeout | null>(null);

  // All images for lightbox (flat list)
  const allImages = isMobile ? mobileGalleryImages : galleryImages;

  // Detect mobile/desktop
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const perPage = isMobile ? MOBILE_PER_PAGE : DESKTOP_PER_PAGE;
  const totalPages = Math.ceil(allImages.length / perPage);
  const currentImages = allImages.slice(currentPage * perPage, (currentPage + 1) * perPage);

  // Reset page when switching between mobile/desktop
  useEffect(() => {
    setCurrentPage(0);
  }, [isMobile]);

  const goToPrevPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  // Lightbox auto-advance
  const startLightboxAutoAdvance = useCallback(() => {
    if (lightboxTimerRef.current) clearInterval(lightboxTimerRef.current);
    lightboxTimerRef.current = setInterval(() => {
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return prev === galleryImages.length - 1 ? 0 : prev + 1;
      });
    }, 5000);
  }, []);

  const stopLightboxAutoAdvance = useCallback(() => {
    if (lightboxTimerRef.current) clearInterval(lightboxTimerRef.current);
    lightboxTimerRef.current = null;
  }, []);

  useEffect(() => {
    if (lightboxIndex !== null) {
      startLightboxAutoAdvance();
    } else {
      stopLightboxAutoAdvance();
    }
    return () => {
      stopLightboxAutoAdvance();
    };
  }, [lightboxIndex !== null]);

  const openLightbox = (idx: number) => {
    const globalIdx = currentPage * perPage + idx;
    setLightboxIndex(globalIdx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? galleryImages.length - 1 : lightboxIndex - 1);
    }
    stopLightboxAutoAdvance();
    if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
    restartTimerRef.current = setTimeout(() => {
      startLightboxAutoAdvance();
    }, 3000);
  };

  const goNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === galleryImages.length - 1 ? 0 : lightboxIndex + 1);
    }
    stopLightboxAutoAdvance();
    if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
    restartTimerRef.current = setTimeout(() => {
      startLightboxAutoAdvance();
    }, 3000);
  };

  // Use galleryImages (full 12) for lightbox regardless of page
  const lightboxImages = galleryImages;

  return (
    <section
      ref={ref}
      className={spacing}
      style={{ backgroundColor: themeData.sectionAlt }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur }}
          className="text-center mb-8 lg:mb-12"
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4"
            style={{ color: themeData.accent }}
          >
            Gallery
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight"
            style={{ color: themeData.primary }}
          >
            Our Projects
          </h2>
        </motion.div>

        {/* Collage/Masonry Gallery Grid */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: animDur * 0.5 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] lg:auto-rows-[220px] gap-3"
            >
              {currentImages.map((img, idx) => (
                <motion.div
                  key={`${currentPage}-${idx}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.04, duration: animDur * 0.5 }}
                  whileHover={{ scale: 1.02, zIndex: 10 }}
                  className={`group relative ${radius} overflow-hidden cursor-pointer ${img.span}`}
                  onClick={() => openLightbox(idx)}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Hover overlay - desktop only */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 hidden sm:block"
                    style={{
                      background: `linear-gradient(to top, ${themeData.primary}bb, ${themeData.primary}33)`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
                    <span className="text-xs font-semibold px-3 py-1 rounded-md" style={{ backgroundColor: themeData.accent, color: themeData.accentForeground }}>
                      View
                    </span>
                  </div>
                  {/* Title overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs sm:text-sm font-semibold drop-shadow-lg" style={{ color: "#ffffff" }}>
                      {img.title}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Prev/Next Navigation Arrows */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={goToPrevPage}
                className="p-2 rounded-full border-2 transition-all duration-300 hover:scale-110"
                style={{
                  borderColor: themeData.accent,
                  color: themeData.accent,
                  backgroundColor: "transparent",
                }}
                aria-label="Previous page"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Page dots */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: currentPage === idx ? "24px" : "8px",
                      height: "8px",
                      backgroundColor:
                        currentPage === idx ? themeData.accent : themeData.cardBorder,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={goToNextPage}
                className="p-2 rounded-full border-2 transition-all duration-300 hover:scale-110"
                style={{
                  borderColor: themeData.accent,
                  color: themeData.accent,
                  backgroundColor: "transparent",
                }}
                aria-label="Next page"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-full text-white/80 hover:text-white transition-colors z-10"
              onClick={closeLightbox}
            >
              <X className="w-8 h-8" />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-white/80 hover:text-white transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-white/80 hover:text-white transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
            >
              <ChevronRight className="w-10 h-10" />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImages[lightboxIndex % lightboxImages.length].src}
                alt={lightboxImages[lightboxIndex % lightboxImages.length].title}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                <span className="text-white font-semibold text-lg">
                  {lightboxImages[lightboxIndex % lightboxImages.length].title}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

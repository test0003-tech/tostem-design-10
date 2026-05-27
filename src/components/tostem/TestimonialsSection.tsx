"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause, ExternalLink } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

const testimonials = [
  {
    name: "Mr. Pratap",
    company: "TOSTEM Windows & Doors",
    video: "https://www.tostemindia.com/wp-content/uploads/2025/05/Mr.-Pratap's-Experience-with-TOSTEM-Windows-Doors.mp4",
    link: "https://www.tostemindia.com/testimonial/mr-prataps-experience-with-tostem-windows-doors/",
  },
  {
    name: "Mr. Amarnath",
    company: "Deltra Global",
    video: "https://www.tostemindia.com/wp-content/uploads/2024/09/Customer-Testimonial-Mr.-Amarnath-Deltra-Global.mp4",
    link: "https://www.tostemindia.com/testimonial/mr-amarnath-deltra-global/",
  },
  {
    name: "Mr. Dheeraj",
    company: "Hyderabad, Deltra Global",
    video: "https://www.tostemindia.com/wp-content/uploads/2024/09/Customer-Testimonial-Mr.-Dheeraj-Hyderabad-Deltra-Global.mp4",
    link: "https://www.tostemindia.com/testimonial/mr-dheeraj/",
  },
  {
    name: "Real Homes, Real Stories",
    company: "Deltra Aluminium Doors & Windows",
    video: "https://www.tostemindia.com/wp-content/uploads/2024/09/Real-Homes-Real-Stories-Deltra-Aluminum-Doors-Windows.mp4",
    link: "https://www.tostemindia.com/testimonial/deltra-aluminum-doors-windows/",
  },
];

export function TestimonialsSection() {
  const { themeData, designConfig } = useThemeStore();
  const [activeVideo, setActiveVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);
  const autoRotateTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetAutoRotate = useCallback(() => {
    if (autoRotateTimerRef.current) {
      clearInterval(autoRotateTimerRef.current);
    }
    autoRotateTimerRef.current = setInterval(() => {
      setActiveVideo((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      setIsPlaying(false);
    }, 10000);
  }, []);

  useEffect(() => {
    autoRotateTimerRef.current = setInterval(() => {
      setActiveVideo((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      setIsPlaying(false);
    }, 10000);
    return () => {
      if (autoRotateTimerRef.current) clearInterval(autoRotateTimerRef.current);
    };
  }, []);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePrev = () => {
    setActiveVideo((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    setIsPlaying(false);
    resetAutoRotate();
  };

  const handleNext = () => {
    setActiveVideo((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    setIsPlaying(false);
    resetAutoRotate();
  };

  const handleSelect = (idx: number) => {
    setActiveVideo(idx);
    setIsPlaying(false);
    resetAutoRotate();
  };

  // The other 3 testimonials (not the active one)
  const otherTestimonials = testimonials.filter((_, idx) => idx !== activeVideo);

  return (
    <section
      ref={ref}
      className={spacing}
      style={{ backgroundColor: themeData.cardBg }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur + 0.2 }}
          className="text-center mb-12"
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4"
            style={{ color: themeData.accent }}
          >
            Testimonials
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: themeData.primary }}
          >
            Hear From Our Happy Customers
          </h2>
          <p
            className="text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: themeData.mutedText }}
          >
            Thousands of homeowners and builders trust TOSTEM for their window
            and door needs. Listen to their experiences and discover why TOSTEM
            is the preferred choice across India.
          </p>
        </motion.div>

        {/* ===== DESKTOP: 1 Video Left + 3 Cards Right ===== */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-8 items-start">
          {/* LEFT: Large featured video (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: animDur }}
            className="lg:col-span-3"
          >
            <div
              className={`relative ${radius} overflow-hidden shadow-2xl`}
              style={{ aspectRatio: "16/9" }}
            >
              <video
                key={activeVideo}
                ref={videoRef}
                src={testimonials[activeVideo].video}
                className="w-full h-full object-cover"
                playsInline
                muted
                controls
                preload="none"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              {!isPlaying && (
                <button
                  onClick={handlePlayPause}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-xl"
                    style={{ backgroundColor: themeData.accent }}
                  >
                    <Play
                      className="w-8 h-8 ml-1"
                      style={{ color: themeData.buttonPrimaryFg }}
                    />
                  </div>
                </button>
              )}
              {isPlaying && (
                <button
                  onClick={handlePlayPause}
                  className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
                  style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-black/50">
                    <Pause className="w-6 h-6 text-white" />
                  </div>
                </button>
              )}
            </div>

            {/* Active testimonial info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVideo}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-5"
              >
                <h3
                  className="text-xl font-bold"
                  style={{ color: themeData.primary }}
                >
                  {testimonials[activeVideo].name}
                </h3>
                <p
                  className="text-sm mb-2"
                  style={{ color: themeData.mutedText }}
                >
                  {testimonials[activeVideo].company}
                </p>
                <a
                  href={testimonials[activeVideo].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                  style={{ color: themeData.accent }}
                >
                  View Full Testimonial
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT: 3 smaller testimonial cards (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {otherTestimonials.map((t, idx) => (
              <motion.button
                key={t.name}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 * (idx + 1), duration: animDur }}
                onClick={() => handleSelect(testimonials.indexOf(t))}
                className={`w-full flex items-center gap-4 p-4 ${radius} border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-left group tilt-3d`}
                style={{
                  backgroundColor: themeData.background,
                  borderColor: themeData.cardBorder,
                }}
              >
                {/* Video thumbnail */}
                <div
                  className="relative w-28 h-20 shrink-0 rounded-lg overflow-hidden"
                  style={{ aspectRatio: "16/11" }}
                >
                  <video
                    src={t.video}
                    className="w-full h-full object-cover"
                    playsInline
                    muted
                    preload="none"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: themeData.accent }}
                    >
                      <Play
                        className="w-3.5 h-3.5 ml-0.5"
                        style={{ color: themeData.buttonPrimaryFg }}
                      />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-bold truncate"
                    style={{ color: themeData.primary }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs truncate mb-2"
                    style={{ color: themeData.mutedText }}
                  >
                    {t.company}
                  </p>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: themeData.accent }}
                  >
                    Watch
                    <Play className="w-3 h-3" />
                  </span>
                </div>
              </motion.button>
            ))}

            {/* View All link */}
            <a
              href="https://www.tostemindia.com/testimonial/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider border-2 transition-all duration-300 hover:scale-105 mt-2"
              style={{
                borderColor: themeData.accent,
                color: themeData.accent,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = themeData.accent;
                e.currentTarget.style.color = themeData.accentForeground;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = themeData.accent;
              }}
            >
              View All Testimonials
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* ===== MOBILE/TABLET: Slider ===== */}
        <div className="lg:hidden">
          <div className="relative">
            <div
              className={`relative ${radius} overflow-hidden shadow-xl`}
              style={{ aspectRatio: "16/9" }}
            >
              <video
                key={activeVideo}
                ref={videoRef}
                src={testimonials[activeVideo].video}
                className="w-full h-full object-cover"
                playsInline
                muted
                controls
                preload="none"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              {!isPlaying && (
                <button
                  onClick={handlePlayPause}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg"
                    style={{ backgroundColor: themeData.accent }}
                  >
                    <Play
                      className="w-6 h-6 ml-1"
                      style={{ color: themeData.buttonPrimaryFg }}
                    />
                  </div>
                </button>
              )}
            </div>

            {/* Slider Navigation */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={handlePrev}
                className="p-2 rounded-lg border transition-colors duration-200"
                style={{ borderColor: themeData.cardBorder, color: themeData.primary }}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: idx === activeVideo ? themeData.accent : themeData.cardBorder,
                      transform: idx === activeVideo ? "scale(1.3)" : "scale(1)",
                    }}
                    onClick={() => handleSelect(idx)}
                  />
                ))}
              </div>
              <button
                onClick={handleNext}
                className="p-2 rounded-lg border transition-colors duration-200"
                style={{ borderColor: themeData.cardBorder, color: themeData.primary }}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Active testimonial info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVideo}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-3"
              >
                <p className="font-semibold text-sm" style={{ color: themeData.primary }}>
                  {testimonials[activeVideo].name}
                </p>
                <p className="text-xs mb-2" style={{ color: themeData.mutedText }}>
                  {testimonials[activeVideo].company}
                </p>
                <a
                  href={testimonials[activeVideo].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  style={{ color: themeData.accent }}
                >
                  View Full Testimonial
                  <ExternalLink className="w-3 h-3" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

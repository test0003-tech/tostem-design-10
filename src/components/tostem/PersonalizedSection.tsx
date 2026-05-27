"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Box } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

export function PersonalizedSection() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  // 3D tilt state
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    setTiltStyle({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTiltStyle({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      ref={containerRef}
      className={`relative overflow-hidden ${spacing}`}
      style={{ backgroundColor: themeData.sectionAlt }}
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <img
          src="https://www.tostemindia.com/wp-content/uploads/2020/08/ez-banner-slide-1171x506.jpg"
          alt="Personalized Home Design"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${themeData.primary}ee, ${themeData.primary}bb, ${themeData.gradientEnd}cc)`,
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: animDur + 0.2 }}
            className={`perspective-container`}
          >
            <div
              className={`relative ${radius} p-8 sm:p-12 lg:p-16 backdrop-blur-md border overflow-hidden`}
              style={{
                backgroundColor: themeData.primaryForeground + "12",
                borderColor: themeData.primaryForeground + "22",
                transform: `perspective(800px) rotateX(${tiltStyle.rotateX}deg) rotateY(${tiltStyle.rotateY}deg)`,
                transition: "transform 0.3s ease",
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Decorative elements */}
              <div
                className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10"
                style={{ backgroundColor: themeData.accent }}
              />
              <div
                className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-10"
                style={{ backgroundColor: themeData.accent }}
              />

              {/* Duo Image Display */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.05, duration: animDur }}
                className="grid grid-cols-2 gap-3 sm:gap-4 mb-8"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src="/personalized-house-1.png"
                    alt="Personalized House Design 1"
                    className="w-full aspect-[16/9] object-cover img-zoom-3d transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-lg">
                  <img
                    src="/personalized-house-2.png"
                    alt="Personalized House Design 2"
                    className="w-full aspect-[16/9] object-cover img-zoom-3d transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: animDur }}
                className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: themeData.accent }}
              >
                Design Studio
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: animDur }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
                style={{ color: themeData.primaryForeground }}
              >
                Personalize Your Dream Home
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: animDur }}
                className="text-base lg:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
                style={{ color: themeData.primaryForeground + "cc" }}
              >
                Design and visualize your perfect living space with TOSTEM&apos;s premium
                aluminium solutions. Every window, every door — crafted to your vision.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: animDur }}
                className="relative inline-flex flex-col items-center gap-3"
              >
                <button
                  className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{
                    backgroundColor: themeData.accent,
                    color: themeData.accentForeground,
                  }}
                >
                  <Box className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                  <span>Design Your House in 3D Room</span>
                  {/* Hover overlay */}
                  <span
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
                    style={{
                      backgroundColor: themeData.primaryForeground,
                      filter: "brightness(1.15)",
                    }}
                  />
                </button>

                {/* Coming Soon Badge */}
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse"
                  style={{
                    backgroundColor: themeData.accent + "22",
                    color: themeData.accent,
                    border: `1px solid ${themeData.accent}44`,
                  }}
                >
                  Coming Soon
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

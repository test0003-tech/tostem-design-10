"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Award, Cpu, Shield, Wrench } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

const features = [
  {
    icon: Cpu,
    title: "Japanese Innovation",
    desc: "Decades of Japanese engineering expertise delivering world-class precision and quality.",
  },
  {
    icon: Wrench,
    title: "Pre Engineered System",
    desc: "Factory-manufactured products ensuring consistent quality and perfect installation.",
  },
  {
    icon: Shield,
    title: "Patented 'TEXGUARD' Technology",
    desc: "Advanced surface treatment that protects against fading, scratching, and weathering.",
  },
  {
    icon: Award,
    title: "Award Winning Product",
    desc: "Recognized globally for design excellence and product performance.",
  },
];

export function FeaturesSection() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  const layout = designConfig.featuresLayout;

  return (
    <section
      ref={containerRef}
      className={`${spacing} overflow-hidden`}
      style={{ backgroundColor: themeData.cardBg }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur }}
          className="text-center mb-6 sm:mb-12"
          ref={ref}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-2 sm:mb-4"
            style={{ color: themeData.accent }}
          >
            Why Tostem
          </span>
          <h2
            className="text-xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ color: themeData.primary }}
          >
            What Makes Tostem a Leading Brand
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: animDur }}
            className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mt-3 sm:mt-4"
            style={{ color: themeData.mutedText }}
          >
            TOSTEM stands apart with its unique combination of Japanese
            technology, precision manufacturing, and unmatched quality — making
            it the most trusted name in aluminium windows and doors.
          </motion.p>
        </motion.div>

        {layout === 'grid' ? (
          /* GRID LAYOUT - 2x2 feature cards */
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
            {features.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: idx * 0.1, duration: animDur }}
                whileHover={{ scale: 1.02 }}
                className={`p-3 sm:p-6 lg:p-8 ${radius} border transition-all duration-300 hover:shadow-xl tilt-3d`}
                style={{
                  borderColor: themeData.cardBorder,
                  backgroundColor: themeData.cardBg,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = themeData.accent + "66";
                  e.currentTarget.style.backgroundColor = themeData.accent + "08";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = themeData.cardBorder;
                  e.currentTarget.style.backgroundColor = themeData.cardBg;
                }}
              >
                <div
                  className={`w-10 h-10 sm:w-14 sm:h-14 ${radius === 'rounded-none' ? 'rounded-none' : 'rounded-xl'} flex items-center justify-center mb-2 sm:mb-4`}
                  style={{ backgroundColor: themeData.accent + "18" }}
                >
                  <feat.icon className="w-5 h-5 sm:w-7 sm:h-7" style={{ color: themeData.accent }} />
                </div>
                <h3 className="font-bold text-xs sm:text-lg mb-1 sm:mb-2" style={{ color: themeData.primary }}>
                  {feat.title}
                </h3>
                <p className="text-[11px] sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-none" style={{ color: themeData.mutedText }}>
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        ) : layout === 'list' ? (
          /* LIST LAYOUT - stacked items with divider */
          <div className="max-w-3xl mx-auto">
            {features.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, x: -30, scale: 0.96 }}
                animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ delay: idx * 0.12, duration: animDur }}
                className="flex items-start gap-3 sm:gap-6 py-4 sm:py-6"
                style={{
                  borderBottom: idx < features.length - 1 ? `1px solid ${themeData.cardBorder}` : 'none',
                }}
              >
                <div
                  className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: themeData.accent + "18" }}
                >
                  <feat.icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: themeData.accent }} />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1" style={{ color: themeData.primary }}>
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: themeData.mutedText }}>
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : layout === 'icon-focus' ? (
          /* ICON-FOCUS LAYOUT - large icons with minimal text */
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {features.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: idx * 0.1, duration: animDur }}
                whileHover={{ scale: 1.02 }}
                className="text-center tilt-3d"
              >
                <div
                  className={`w-14 h-14 sm:w-20 sm:h-20 ${radius === 'rounded-none' ? 'rounded-none' : 'rounded-2xl'} flex items-center justify-center mx-auto mb-3 sm:mb-5 transition-all duration-300 hover:scale-110`}
                  style={{ backgroundColor: themeData.accent + "18" }}
                >
                  <feat.icon className="w-7 h-7 sm:w-10 sm:h-10" style={{ color: themeData.accent }} />
                </div>
                <h3 className="font-bold text-[11px] sm:text-sm mb-1 sm:mb-2" style={{ color: themeData.primary }}>
                  {feat.title}
                </h3>
                <p className="text-[10px] sm:text-xs leading-relaxed line-clamp-3 sm:line-clamp-none" style={{ color: themeData.mutedText }}>
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          /* ALTERNATING LAYOUT (default) */

          /* Mobile: Compact 2×2 grid (no image) */
          <>
            <div className="lg:hidden">
              <div className="grid grid-cols-2 gap-3">
                {features.map((feat, idx) => (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ delay: idx * 0.08, duration: animDur }}
                    className={`p-3 ${radius} border transition-all duration-300`}
                    style={{
                      borderColor: themeData.cardBorder,
                      backgroundColor: themeData.cardBg,
                    }}
                  >
                    <div
                      className={`w-9 h-9 ${radius === 'rounded-none' ? 'rounded-none' : 'rounded-lg'} flex items-center justify-center mb-2`}
                      style={{ backgroundColor: themeData.accent + "18" }}
                    >
                      <feat.icon className="w-4 h-4" style={{ color: themeData.accent }} />
                    </div>
                    <h4 className="font-semibold text-[11px] leading-snug mb-1" style={{ color: themeData.primary }}>
                      {feat.title}
                    </h4>
                    <p className="text-[10px] leading-relaxed line-clamp-2" style={{ color: themeData.mutedText }}>
                      {feat.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Desktop: image left, features right */}
            <div className="hidden lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                style={{ y: parallaxY }}
                className="relative"
              >
                <div className={`relative ${radius} overflow-hidden shadow-2xl tilt-3d`}>
                  <img
                    src="https://www.tostemindia.com/wp-content/uploads/2020/08/ez-banner-slide-1171x506.jpg"
                    alt="TOSTEM Feature"
                    className="w-full h-[400px] lg:h-[500px] object-cover img-zoom-3d"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${themeData.primary}66, transparent)`,
                    }}
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6, duration: animDur }}
                  className={`absolute -bottom-6 -right-6 lg:-right-8 p-5 ${radius} shadow-xl border tilt-3d`}
                  style={{
                    backgroundColor: themeData.cardBg,
                    borderColor: themeData.cardBorder,
                  }}
                >
                  <div
                    className="text-3xl font-bold"
                    style={{ color: themeData.accent }}
                  >
                    50+
                  </div>
                  <div
                    className="text-xs font-medium mt-1"
                    style={{ color: themeData.mutedText }}
                  >
                    Years of Excellence
                  </div>
                </motion.div>
              </motion.div>

              <div>
                <div className="space-y-4">
                  {features.map((feat, idx) => (
                    <motion.a
                      key={feat.title}
                      href="#"
                      initial={{ opacity: 0, x: 30, scale: 0.96 }}
                      animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                      transition={{ delay: 0.3 + idx * 0.1, duration: animDur }}
                      whileHover={{ scale: 1.02 }}
                      className={`group flex items-start gap-4 p-4 ${radius} border transition-all duration-300 hover:shadow-lg tilt-3d`}
                      style={{
                        borderColor: themeData.cardBorder,
                        backgroundColor: themeData.cardBg,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = themeData.accent + "66";
                        e.currentTarget.style.backgroundColor = themeData.accent + "08";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = themeData.cardBorder;
                        e.currentTarget.style.backgroundColor = themeData.cardBg;
                      }}
                    >
                      <div
                        className="shrink-0 w-11 h-11 rounded-lg flex items-center justify-center"
                        style={{
                          backgroundColor: themeData.accent + "18",
                        }}
                      >
                        <feat.icon
                          className="w-5 h-5"
                          style={{ color: themeData.accent }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4
                          className="font-semibold text-sm mb-1"
                          style={{ color: themeData.primary }}
                        >
                          {feat.title}
                        </h4>
                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: themeData.mutedText }}
                        >
                          {feat.desc}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 mt-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                        style={{ color: themeData.accent }}
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

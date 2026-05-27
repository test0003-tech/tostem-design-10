"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getAnimationDuration } from "@/lib/themes";

export function HeroSection() {
  const { designConfig } = useThemeStore();
  const duration = getAnimationDuration(designConfig.animationSpeed);

  const heroHeight =
    designConfig.heroHeight === "screen"
      ? "min-h-screen"
      : designConfig.heroHeight === "large"
      ? "min-h-[80vh]"
      : "min-h-[60vh]";

  return (
    <section
      id="home"
      className={`relative ${heroHeight} flex items-center overflow-hidden`}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #1a2332 0%, #2d3e54 40%, #3a4f6a 70%, #1a2332 100%)",
          }}
        />
        {/* Decorative geometric shapes */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(200,169,97,0.1) 35px, rgba(200,169,97,0.1) 36px),
              repeating-linear-gradient(-45deg, transparent, transparent 35px, rgba(200,169,97,0.1) 35px, rgba(200,169,97,0.1) 36px)
            `,
          }}
        />
        {/* Gradient overlay using theme */}
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {designConfig.heroLayout === "center" ? (
          <CenterLayout duration={duration} />
        ) : designConfig.heroLayout === "split" ? (
          <SplitLayout duration={duration} />
        ) : (
          <LeftLayout duration={duration} />
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "var(--t-accent)" }}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function LeftLayout({ duration }: { duration: number }) {
  return (
    <div className="max-w-2xl">
      <motion.p
        className="text-sm font-semibold tracking-widest uppercase mb-4"
        style={{ color: "var(--t-accent)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration }}
      >
        TOSTEM by LIXIL
      </motion.p>
      <motion.h1
        className="hero-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: 0.1 }}
      >
        Japanese Innovation
        <br />
        in Window Design
      </motion.h1>
      <motion.p
        className="text-lg text-white/70 mb-8 max-w-lg"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: 0.2 }}
      >
        Experience premium aluminium windows and doors crafted with precision
        engineering and decades of Japanese expertise. Transform your spaces
        with TOSTEM.
      </motion.p>
      <motion.div
        className="flex flex-wrap gap-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: 0.3 }}
      >
        <a
          href="#products"
          className="btn-primary-themed inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-lg transition-all hover:scale-105"
        >
          Explore Collection
          <ArrowRight size={18} />
        </a>
        <a
          href="#contact"
          className="btn-secondary-themed inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-lg transition-all hover:scale-105"
        >
          <FileText size={18} />
          Get a Quote
        </a>
      </motion.div>
    </div>
  );
}

function CenterLayout({ duration }: { duration: number }) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <motion.p
        className="text-sm font-semibold tracking-widest uppercase mb-4"
        style={{ color: "var(--t-accent)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration }}
      >
        TOSTEM by LIXIL
      </motion.p>
      <motion.h1
        className="hero-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: 0.1 }}
      >
        Japanese Innovation
        <br />
        in Window Design
      </motion.h1>
      <motion.p
        className="text-lg text-white/70 mb-8 max-w-lg mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: 0.2 }}
      >
        Experience premium aluminium windows and doors crafted with precision
        engineering and decades of Japanese expertise.
      </motion.p>
      <motion.div
        className="flex flex-wrap justify-center gap-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: 0.3 }}
      >
        <a
          href="#products"
          className="btn-primary-themed inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-lg transition-all hover:scale-105"
        >
          Explore Collection
          <ArrowRight size={18} />
        </a>
        <a
          href="#contact"
          className="btn-secondary-themed inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-lg transition-all hover:scale-105"
        >
          <FileText size={18} />
          Get a Quote
        </a>
      </motion.div>
    </div>
  );
}

function SplitLayout({ duration }: { duration: number }) {
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <motion.p
          className="text-sm font-semibold tracking-widest uppercase mb-4"
          style={{ color: "var(--t-accent)" }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration }}
        >
          TOSTEM by LIXIL
        </motion.p>
        <motion.h1
          className="hero-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration, delay: 0.1 }}
        >
          Japanese Innovation
          <br />
          in Window Design
        </motion.h1>
        <motion.p
          className="text-lg text-white/70 mb-8 max-w-lg"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration, delay: 0.2 }}
        >
          Experience premium aluminium windows and doors crafted with precision
          engineering and decades of Japanese expertise.
        </motion.p>
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration, delay: 0.3 }}
        >
          <a
            href="#products"
            className="btn-primary-themed inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-lg transition-all hover:scale-105"
          >
            Explore Collection
            <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="btn-secondary-themed inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-lg transition-all hover:scale-105"
          >
            <FileText size={18} />
            Get a Quote
          </a>
        </motion.div>
      </div>
      <motion.div
        className="hidden lg:flex items-center justify-center"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration, delay: 0.2 }}
      >
        <div className="relative w-80 h-80">
          <div
            className="absolute inset-0 rounded-2xl opacity-20"
            style={{
              background: `linear-gradient(135deg, var(--t-accent), transparent)`,
            }}
          />
          <div className="absolute inset-4 border border-white/10 rounded-xl" />
          <div className="absolute inset-8 border border-white/5 rounded-lg" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div
              className="text-6xl font-bold mb-2"
              style={{ color: "var(--t-accent)" }}
            >
              T
            </div>
            <div className="text-white/50 text-sm tracking-widest">TOSTEM</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, ArrowRight, Download } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getAnimationDuration } from "@/lib/themes";

export function CTASection() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden ${spacing}`}
      style={{
        background: `linear-gradient(135deg, ${themeData.primary} 0%, ${themeData.accent} 100%)`,
      }}
    >
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
          style={{
            background: themeData.accent,
            animation: "float 6s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-5"
          style={{ background: "white" }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full opacity-5"
          style={{
            background: "white",
            animation: "float 6s ease-in-out infinite",
            animationDelay: "1.5s",
          }}
        />
        {/* Dot pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            id="cta-pattern"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="20" cy="20" r="1.5" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>
      </div>

      {/* Float animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: animDur + 0.3, ease: "easeOut" }}
        >
          {/* Sparkle icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                animation: "pulse-soft 3s ease-in-out infinite",
              }}
            >
              <Sparkles className="w-7 h-7 text-white" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Ready to Transform Your Space?
          </h2>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Get a free consultation and quote from our experts. Discover the
            perfect aluminium solution for your home or project.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              className="group px-8 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-105 flex items-center gap-2 rounded-xl"
              style={{
                background: themeData.accent,
                boxShadow: `0 8px 30px ${themeData.accent}50`,
              }}
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-lead-form"))
              }
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 12px 40px ${themeData.accent}80`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 8px 30px ${themeData.accent}50`;
              }}
            >
              Get a Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#"
              className="px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 hover:border-white/60 transition-all duration-300 hover:scale-105 flex items-center gap-2 rounded-xl"
            >
              <Download className="w-5 h-5" />
              Download Brochure
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

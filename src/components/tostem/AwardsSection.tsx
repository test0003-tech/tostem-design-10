"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Award, ShieldCheck } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

/* ───────── Data ───────── */

const awards = [
  {
    title: "German Design Award 2021",
    image:
      "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg",
  },
  {
    title: "Red Dot Award 2021",
    image:
      "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg",
  },
  {
    title: "iF Design Award 2021",
    image:
      "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg",
  },
];

const accreditations = [
  { name: "ASTM", label: "ASTM International", desc: "Material Testing Standards" },
  { name: "AAMA", label: "AAMA", desc: "American Architectural Manufacturers" },
  { name: "JIS", label: "JIS", desc: "Japanese Industrial Standards" },
  { name: "SGS", label: "SGS", desc: "Quality & Safety Certification" },
  { name: "TISI", label: "TISI", desc: "Thai Industrial Standards Institute" },
];

const clientele = [
  { name: "DLF", logo: "DLF" },
  { name: "Godrej", logo: "Godrej" },
  { name: "Lodha", logo: "Lodha" },
  { name: "Prestige", logo: "Prestige" },
  { name: "Sobha", logo: "Sobha" },
  { name: "Brigade", logo: "Brigade" },
  { name: "Shapoorji", logo: "Shapoorji" },
  { name: "Mahindra", logo: "Mahindra" },
];

/* ───────── Sub-section Header (Fenesta-style: title left + button right) ───────── */

function SectionHeader({
  title,
  subtitle,
  buttonText,
  buttonHref,
  themeData,
  animDur,
  isInView,
  delay = 0,
}: {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  themeData: ReturnType<typeof useThemeStore.getState>["themeData"];
  animDur: number;
  isInView: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: animDur, delay }}
      className="flex items-end justify-between mb-8 lg:mb-10"
    >
      <div>
        <h3
          className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight"
          style={{ color: themeData.primary }}
        >
          {title}
        </h3>
        {subtitle && (
          <p
            className="text-sm mt-1 max-w-xl"
            style={{ color: themeData.mutedText }}
          >
            {subtitle}
          </p>
        )}
      </div>
      <a
        href={buttonHref}
        target={buttonHref.startsWith("http") ? "_blank" : undefined}
        rel={buttonHref.startsWith("http") ? "noopener noreferrer" : undefined}
        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 shrink-0"
        style={{ color: themeData.accent }}
      >
        {buttonText}
        <ArrowRight className="w-4 h-4" />
      </a>
    </motion.div>
  );
}

/* ───────── Awards Sub-section ───────── */

function AwardsGrid({
  themeData,
  radius,
  animDur,
  isInView,
}: {
  themeData: ReturnType<typeof useThemeStore.getState>["themeData"];
  radius: string;
  animDur: number;
  isInView: boolean;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8">
      {awards.map((award, idx) => (
        <motion.div
          key={award.title}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur, delay: 0.1 * idx }}
          className={`flex flex-col items-center text-center p-6 lg:p-8 ${radius} border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 tilt-3d`}
          style={{
            backgroundColor: themeData.cardBg,
            borderColor: themeData.cardBorder,
          }}
        >
          <div className="w-[140px] h-[140px] lg:w-[170px] lg:h-[170px] flex items-center justify-center mb-4 lg:mb-5">
            <img
              src={award.image}
              alt={award.title}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
          <h4
            className="text-sm sm:text-base font-bold leading-snug"
            style={{ color: themeData.primary }}
          >
            {award.title}
          </h4>
        </motion.div>
      ))}
    </div>
  );
}

/* ───────── Accreditations Sub-section ───────── */

function AccreditationsRow({
  themeData,
  animDur,
  isInView,
}: {
  themeData: ReturnType<typeof useThemeStore.getState>["themeData"];
  animDur: number;
  isInView: boolean;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
      {accreditations.map((acc, idx) => (
        <motion.div
          key={acc.name}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: animDur, delay: 0.06 * idx }}
          className="flex flex-col items-center text-center p-4 lg:p-6 rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 tilt-3d"
          style={{
            backgroundColor: themeData.cardBg,
            borderColor: themeData.cardBorder,
          }}
        >
          <div
            className="w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center mb-3"
            style={{ backgroundColor: themeData.accent + "15" }}
          >
            <ShieldCheck
              className="w-6 h-6 lg:w-7 lg:h-7"
              style={{ color: themeData.accent }}
            />
          </div>
          <span
            className="text-sm lg:text-base font-bold mb-0.5"
            style={{ color: themeData.primary }}
          >
            {acc.name}
          </span>
          <span
            className="text-[11px] lg:text-xs leading-snug"
            style={{ color: themeData.mutedText }}
          >
            {acc.desc}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ───────── Clientele Sub-section (auto-scroll marquee) ───────── */

function ClienteleMarquee({
  themeData,
  isInView,
  animDur,
}: {
  themeData: ReturnType<typeof useThemeStore.getState>["themeData"];
  isInView: boolean;
  animDur: number;
}) {
  return (
    <div className="relative overflow-hidden">
      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to right, ${themeData.sectionAlt}, transparent)`,
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to left, ${themeData.sectionAlt}, transparent)`,
        }}
      />

      {/* Scrolling track — 2 copies for seamless loop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: animDur, delay: 0.2 }}
        className="flex marquee-track"
        style={{ width: "max-content" }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-6 pr-6">
            {clientele.map((client) => (
              <div
                key={`${copy}-${client.name}`}
                className="flex-shrink-0 w-32 sm:w-40 flex flex-col items-center justify-center gap-2 px-4 py-6 rounded-xl border transition-all duration-300 hover:shadow-md hover:scale-105"
                style={{
                  backgroundColor: themeData.cardBg,
                  borderColor: themeData.cardBorder,
                }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                  style={{
                    backgroundColor: themeData.accent + "12",
                    color: themeData.accent,
                  }}
                >
                  {client.name.charAt(0)}
                </div>
                <span
                  className="text-xs sm:text-sm font-semibold text-center"
                  style={{ color: themeData.primary }}
                >
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ───────── Main Component ───────── */

export function AwardsSection() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden ${spacing}`}
      style={{ backgroundColor: themeData.sectionAlt }}
    >
      <div className="max-w-7xl mx-auto">
        {/* ── 1. Awards ── */}
        <SectionHeader
          title="Awards"
          subtitle="TOSTEM's commitment to excellence has been recognized globally with prestigious design and performance awards."
          buttonText="View All Awards"
          buttonHref="https://www.tostemindia.com/awards/"
          themeData={themeData}
          animDur={animDur}
          isInView={isInView}
        />
        <AwardsGrid
          themeData={themeData}
          radius={radius}
          animDur={animDur}
          isInView={isInView}
        />

        {/* Mobile: View All Awards */}
        <div className="text-center mt-6 sm:hidden">
          <a
            href="https://www.tostemindia.com/awards/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: themeData.accent }}
          >
            View All Awards
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* ── Divider ── */}
        <div className="my-12 lg:my-16 border-t" style={{ borderColor: themeData.cardBorder }} />

        {/* ── 2. Accreditations ── */}
        <SectionHeader
          title="Accreditations"
          subtitle="Internationally certified for quality, safety, and performance across global standards."
          buttonText="Learn More"
          buttonHref="https://www.tostemindia.com/"
          themeData={themeData}
          animDur={animDur}
          isInView={isInView}
          delay={0.15}
        />
        <AccreditationsRow
          themeData={themeData}
          animDur={animDur}
          isInView={isInView}
        />

        {/* ── Divider ── */}
        <div className="my-12 lg:my-16 border-t" style={{ borderColor: themeData.cardBorder }} />

        {/* ── 3. Clientele ── */}
        <SectionHeader
          title="Clientele"
          subtitle="Trusted by India's leading developers and builders for premium fenestration solutions."
          buttonText="View All Clients"
          buttonHref="https://www.tostemindia.com/"
          themeData={themeData}
          animDur={animDur}
          isInView={isInView}
          delay={0.3}
        />
        <ClienteleMarquee
          themeData={themeData}
          isInView={isInView}
          animDur={animDur}
        />
      </div>
    </section>
  );
}

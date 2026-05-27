"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getAnimationDuration } from "@/lib/themes";

const partners = [
  {
    name: "LIXIL",
    tagline: "Parent Company",
    url: "https://www.lixil.com",
    logo: "/partners/lixil.png",
    fallbackColor: "#E4002B",
  },
  {
    name: "GROHE",
    tagline: "German Premium Sanitary",
    url: "https://www.grohe.com",
    logo: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/12/grohe-sm.png",
    fallbackColor: "#003C71",
  },
  {
    name: "American Standard",
    tagline: "American Sanitary Brand",
    url: "https://www.americanstandard.com",
    logo: "/partners/american-standard.png",
    fallbackColor: "#C8102E",
  },
  {
    name: "INAX",
    tagline: "Japanese Bathroom & Kitchen",
    url: "https://www.inax.co.jp",
    logo: "/partners/logo_inax.svg",
    fallbackColor: "#1B365D",
  },
  {
    name: "TOSTEM",
    tagline: "Windows & Doors",
    url: "https://www.tostemindia.com",
    logo: "/partners/tostem.png",
    fallbackColor: "#C8A961",
  },
  {
    name: "PERMASTEELISA",
    tagline: "Facade Engineering",
    url: "https://www.permasteelisa.com",
    logo: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/12/perma-sm.png",
    fallbackColor: "#2C5F2D",
  },
  {
    name: "SCHOCK",
    tagline: "Granite Sinks",
    url: "https://www.schock.de",
    logo: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/12/schock-sm.png",
    fallbackColor: "#4A4A4A",
  },
];

function PartnerLogoCard({
  partner,
  themeData,
  accent,
}: {
  partner: (typeof partners)[number];
  themeData: ReturnType<typeof useThemeStore.getState>["themeData"];
  accent: string;
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex-shrink-0 w-48 sm:w-56 flex flex-col items-center justify-center gap-3 px-6 py-8 rounded-xl border transition-all duration-300 hover:scale-105 hover:shadow-lg tilt-3d"
      style={{
        backgroundColor: themeData.cardBg,
        borderColor: themeData.cardBorder,
      }}
    >
      {/* Real Logo Image with fallback brand name */}
      <div className="h-14 flex items-center justify-center">
        {!imgError ? (
          <img
            src={partner.logo}
            alt={partner.name}
            className="max-h-14 max-w-[160px] object-contain transition-all duration-300"
            style={{ filter: "grayscale(20%)" }}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = "grayscale(0%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = "grayscale(20%)";
            }}
            loading="lazy"
          />
        ) : (
          <span
            className="text-lg font-bold tracking-wider"
            style={{ color: partner.fallbackColor }}
          >
            {partner.name}
          </span>
        )}
      </div>

      {/* Tagline */}
      <span
        className="text-xs text-center font-medium uppercase tracking-wider"
        style={{ color: themeData.mutedText }}
      >
        {partner.tagline}
      </span>
    </div>
  );
}

export function PartnersSection() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden ${spacing}`}
      style={{ backgroundColor: themeData.sectionAlt }}
    >
      {/* Marquee CSS Animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee 30s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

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
            Global Network
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: themeData.primary }}
          >
            Our Global Partners
          </h2>
          <p
            className="text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: themeData.mutedText }}
          >
            Part of LIXIL — World&apos;s Leading Building Technology Group
          </p>
        </motion.div>

        {/* Desktop: Static Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: animDur, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="flex items-center justify-center flex-wrap gap-6">
            {partners.map((partner, idx) => (
              <PartnerDesktopCard
                key={partner.name}
                partner={partner}
                idx={idx}
                isInView={isInView}
                animDur={animDur}
                themeData={themeData}
              />
            ))}
          </div>
        </motion.div>

        {/* Mobile/Tablet: Marquee */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: animDur, delay: 0.2 }}
          className="lg:hidden relative overflow-hidden"
        >
          {/* Fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{
              background: `linear-gradient(to right, ${themeData.sectionAlt}, transparent)`,
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{
              background: `linear-gradient(to left, ${themeData.sectionAlt}, transparent)`,
            }}
          />

          {/* Scrolling track with 2 copies for seamless loop */}
          <div className="flex marquee-track" style={{ width: "max-content" }}>
            <div className="flex gap-6 pr-6">
              {partners.map((partner) => (
                <PartnerLogoCard
                  key={`a-${partner.name}`}
                  partner={partner}
                  themeData={themeData}
                  accent={themeData.accent}
                />
              ))}
            </div>
            <div className="flex gap-6 pr-6">
              {partners.map((partner) => (
                <PartnerLogoCard
                  key={`b-${partner.name}`}
                  partner={partner}
                  themeData={themeData}
                  accent={themeData.accent}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PartnerDesktopCard({
  partner,
  idx,
  isInView,
  animDur,
  themeData,
}: {
  partner: (typeof partners)[number];
  idx: number;
  isInView: boolean;
  animDur: number;
  themeData: ReturnType<typeof useThemeStore.getState>["themeData"];
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: animDur, delay: 0.1 * idx }}
      className="flex flex-col items-center justify-center gap-3 px-8 py-6 rounded-xl border transition-all duration-300 hover:scale-105 hover:shadow-lg tilt-3d"
      style={{
        backgroundColor: themeData.cardBg,
        borderColor: themeData.cardBorder,
        minWidth: 170,
      }}
    >
      {/* Logo Image with fallback */}
      <div className="h-14 flex items-center justify-center">
        {!imgError ? (
          <img
            src={partner.logo}
            alt={partner.name}
            className="max-h-14 max-w-[140px] object-contain transition-all duration-300"
            style={{ filter: "grayscale(20%)" }}
            onError={() => setImgError(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = "grayscale(0%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = "grayscale(20%)";
            }}
            loading="lazy"
          />
        ) : (
          <span
            className="text-lg font-bold tracking-wider"
            style={{ color: partner.fallbackColor }}
          >
            {partner.name}
          </span>
        )}
      </div>

      {/* Tagline */}
      <span
        className="text-xs text-center font-medium uppercase tracking-wider"
        style={{ color: themeData.mutedText }}
      >
        {partner.tagline}
      </span>
    </motion.a>
  );
}

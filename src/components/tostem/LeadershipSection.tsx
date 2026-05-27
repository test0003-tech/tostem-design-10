"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote, Phone, Mail, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

const leaderData = {
  name: "Hardeep Singh",
  title: "Leader India, LHT Asia",
  company: "TOSTEM — LIXIL Window Systems",
  image:
    "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/09/HardeepSingh.jpeg",
  message:
    "Hardeep Singh works as Leader India LHT Asia and is responsible for Tostem operations in India. Responsibilities include all customer concerns including sales, service and process management through a nationwide network of channel partners. The Tostem main office is at Manesar from where the operations are managed. The sales and service teams work at main cities in India. Channel partners cover 75 cities and Tostem has serviced orders in over 300 cities. There are close to 100 Tostem Studio across India including Manesar & Mumbai which are company owned. The Tostem window is of pre-engineered design and is delivered to site in a box. This ensures last mile quality is achieved and Tostem takes responsibility for issue of warranty certificates.",
  highlights: [
    { label: "Cities with Channel Partners", value: "75+" },
    { label: "Orders Served Across", value: "300+ Cities" },
    { label: "TOSTEM Studios India", value: "100+" },
  ],
  phone: "1800-1036-855",
  email: "support.lwsindia@lixil.com",
};

export function LeadershipSection() {
  const { themeData, designConfig } = useThemeStore();
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden ${spacing}`}
      style={{ backgroundColor: themeData.background }}
    >
      {/* Decorative background quote mark - hidden on mobile */}
      <div
        className="absolute top-10 right-10 opacity-[0.04] pointer-events-none hidden lg:block"
        style={{ color: themeData.accent }}
      >
        <Quote className="w-64 h-64" />
      </div>
      <div
        className="absolute bottom-10 left-10 opacity-[0.04] pointer-events-none rotate-180 hidden lg:block"
        style={{ color: themeData.accent }}
      >
        <Quote className="w-40 h-40" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur + 0.2 }}
          className="text-center mb-8 lg:mb-12"
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4"
            style={{ color: themeData.accent }}
          >
            Leadership
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4"
            style={{ color: themeData.primary }}
          >
            Leader&apos;s Message
          </h2>
          <p
            className="text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: themeData.mutedText }}
          >
            Guiding TOSTEM India&apos;s mission to bring Japanese innovation to
            every home
          </p>
        </motion.div>

        {/* ===== MOBILE: Compact ID Card ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: animDur, delay: 0.2 }}
          className="lg:hidden"
        >
          <div
            className={`${radius} border overflow-hidden p-4`}
            style={{
              backgroundColor: themeData.cardBg,
              borderColor: themeData.cardBorder,
            }}
          >
            {/* Top row: Image | Name+Title */}
            <div className="flex items-start gap-4 mb-3">
              <div
                className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2"
                style={{ borderColor: themeData.accent + "30" }}
              >
                <img
                  src={leaderData.image}
                  alt={leaderData.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0">
                <h3
                  className="text-base font-bold"
                  style={{ color: themeData.primary }}
                >
                  {leaderData.name}
                </h3>
                <p
                  className="text-xs font-semibold"
                  style={{ color: themeData.accent }}
                >
                  {leaderData.title}
                </p>
                <p
                  className="text-[10px] uppercase tracking-wider font-medium"
                  style={{ color: themeData.mutedText }}
                >
                  {leaderData.company}
                </p>
              </div>
            </div>

            {/* Phone + Email inline */}
            <div className="flex flex-wrap gap-3 mb-3">
              <a
                href={`tel:${leaderData.phone}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md"
                style={{
                  color: themeData.accent,
                  backgroundColor: themeData.accent + "10",
                }}
              >
                <Phone className="w-3 h-3" />
                {leaderData.phone}
              </a>
              <a
                href={`mailto:${leaderData.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md"
                style={{
                  color: themeData.accent,
                  backgroundColor: themeData.accent + "10",
                }}
              >
                <Mail className="w-3 h-3" />
                Write to Us
              </a>
            </div>

            {/* Message - truncated */}
            <div
              className="text-sm leading-relaxed"
              style={{ color: themeData.mutedText }}
            >
              {!mobileExpanded && (
                <p className="line-clamp-3">
                  {leaderData.message}
                </p>
              )}
              <AnimatePresence>
                {mobileExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: animDur * 0.6 }}
                  >
                    <p>{leaderData.message}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setMobileExpanded(!mobileExpanded)}
              className="inline-flex items-center gap-1 text-xs font-semibold mt-2"
              style={{ color: themeData.accent }}
            >
              {mobileExpanded ? "Read Less" : "Read Full"}
              {mobileExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </motion.div>

        {/* ===== DESKTOP: Full Card Layout ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: animDur, delay: 0.2 }}
          className={`hidden lg:block ${radius} border overflow-hidden tilt-3d`}
          style={{
            backgroundColor: themeData.cardBg,
            borderColor: themeData.cardBorder,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            {/* Left: Leader Photo + Info */}
            <div
              className="relative lg:col-span-1 p-8 lg:p-10 flex flex-col items-center lg:items-start text-center lg:text-left"
              style={{
                background: `linear-gradient(135deg, ${themeData.accent}10, ${themeData.accent}05)`,
              }}
            >
              {/* Leader Photo */}
              <div
                className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden mb-6 shadow-xl border-4"
                style={{
                  borderColor: themeData.accent + "30",
                }}
              >
                <img
                  src={leaderData.image}
                  alt={leaderData.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Accent border glow */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    boxShadow: `inset 0 0 20px ${themeData.accent}15`,
                  }}
                />
              </div>

              {/* Leader Name */}
              <h3
                className="text-xl sm:text-2xl font-bold mb-1"
                style={{ color: themeData.primary }}
              >
                {leaderData.name}
              </h3>

              {/* Title */}
              <p
                className="text-sm font-semibold mb-1"
                style={{ color: themeData.accent }}
              >
                {leaderData.title}
              </p>

              {/* Company */}
              <p
                className="text-xs uppercase tracking-wider font-medium mb-6"
                style={{ color: themeData.mutedText }}
              >
                {leaderData.company}
              </p>

              {/* Contact Buttons */}
              <div className="flex flex-col gap-3 w-full max-w-xs">
                <a
                  href={`tel:${leaderData.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{
                    backgroundColor: themeData.accent,
                    color: themeData.accentForeground,
                  }}
                >
                  <Phone className="w-4 h-4" />
                  {leaderData.phone}
                </a>
                <a
                  href={`mailto:${leaderData.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border-2 transition-all duration-300 hover:scale-105"
                  style={{
                    borderColor: themeData.accent,
                    color: themeData.accent,
                    backgroundColor: "transparent",
                  }}
                >
                  <Mail className="w-4 h-4" />
                  Write to Us
                </a>
              </div>

              {/* Highlight Stats */}
              <div className="mt-8 w-full">
                <div className="grid grid-cols-1 gap-3">
                  {leaderData.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between lg:justify-start gap-3 px-4 py-3 rounded-lg"
                      style={{
                        backgroundColor: themeData.accent + "08",
                      }}
                    >
                      <span
                        className="text-lg font-bold"
                        style={{ color: themeData.accent }}
                      >
                        {h.value}
                      </span>
                      <span
                        className="text-xs font-medium"
                        style={{ color: themeData.mutedText }}
                      >
                        {h.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Message Content */}
            <div className="lg:col-span-2 p-8 lg:p-12 flex flex-col justify-center">
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote
                  className="w-10 h-10"
                  style={{ color: themeData.accent + "40" }}
                />
              </div>

              {/* Message Paragraphs */}
              <div className="space-y-5">
                {leaderData.message.split(". ").reduce<string[]>(
                  (acc, sentence, idx) => {
                    // Group sentences into paragraphs of ~3
                    const paraIdx = Math.floor(idx / 3);
                    if (!acc[paraIdx]) acc[paraIdx] = "";
                    acc[paraIdx] += (acc[paraIdx] ? ". " : "") + sentence;
                    return acc;
                  },
                  []
                ).map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: animDur,
                      delay: 0.4 + 0.15 * idx,
                    }}
                    className="text-base lg:text-lg leading-relaxed"
                    style={{ color: themeData.mutedText }}
                  >
                    {paragraph}
                    {idx ===
                    Math.ceil(
                      leaderData.message.split(". ").length / 3
                    ) -
                      1
                      ? "."
                      : ""}
                  </motion.p>
                ))}
              </div>

              {/* Signature Line */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: animDur, delay: 0.9 }}
                className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                style={{ borderColor: themeData.cardBorder }}
              >
                <div>
                  <p
                    className="text-lg font-bold"
                    style={{ color: themeData.primary }}
                  >
                    {leaderData.name}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: themeData.accent }}
                  >
                    {leaderData.title}
                  </p>
                </div>
                <a
                  href="https://www.tostemindia.com/directors-message/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border-2 transition-all duration-300 hover:scale-105"
                  style={{
                    borderColor: themeData.accent,
                    color: themeData.accent,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      themeData.accent;
                    e.currentTarget.style.color =
                      themeData.accentForeground;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = themeData.accent;
                  }}
                >
                  Read Full Message
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

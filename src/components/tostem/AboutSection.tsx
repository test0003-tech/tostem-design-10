"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

export function AboutSection() {
  const { designConfig } = useThemeStore();
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const duration = getAnimationDuration(designConfig.animationSpeed);
  const [expanded, setExpanded] = useState(false);

  const isSide = designConfig.aboutLayout === "side";

  return (
    <section id="about" className={`section-alt ${spacing}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className={`grid gap-12 items-center ${
            isSide ? "lg:grid-cols-2" : "lg:grid-cols-1"
          }`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration }}
        >
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { bg: "linear-gradient(135deg, #2d3e54, #1a2332)", label: "Precision Manufacturing" },
              { bg: "linear-gradient(135deg, #3a4f6a, #2d3e54)", label: "Japanese Engineering" },
              { bg: "linear-gradient(135deg, #c8a961, #a08840)", label: "Gold Standard Quality" },
              { bg: "linear-gradient(135deg, #4a6580, #2d3e54)", label: "Modern Design" },
            ].map((img, i) => (
              <motion.div
                key={i}
                className={`relative aspect-square ${radius} overflow-hidden group`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration, delay: i * 0.1 }}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: img.bg }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/70 text-xs sm:text-sm font-medium text-center px-2">
                    {img.label}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </motion.div>
            ))}
          </div>

          {/* Text Content */}
          <div className={isSide ? "" : "max-w-3xl mx-auto text-center"}>
            <motion.p
              className="text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--t-accent)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration, delay: 0.1 }}
            >
              About TOSTEM
            </motion.p>
            <motion.h2
              className="section-heading text-3xl sm:text-4xl font-bold mb-6"
              style={{ color: "var(--t-primary)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration, delay: 0.15 }}
            >
              Pioneering Japanese
              <br />
              Window Technology
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration, delay: 0.2 }}
            >
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: "var(--t-muted-text)" }}
              >
                TOSTEM, a brand under LIXIL Corporation, brings decades of
                Japanese engineering excellence to India. Our premium aluminium
                windows and doors combine cutting-edge technology with timeless
                design, delivering products that exceed expectations in
                performance, durability, and aesthetics.
              </p>
              <p
                className={`text-base leading-relaxed mb-4 ${
                  !expanded ? "line-clamp-3 sm:line-clamp-none" : ""
                }`}
                style={{ color: "var(--t-muted-text)" }}
              >
                With a heritage spanning over 50 years, TOSTEM has established
                itself as a global leader in aluminium fenestration. Our state-
                of-the-art manufacturing facilities employ advanced automation
                and quality control processes that ensure every product meets the
                highest international standards. From typhoon-resistant windows
                to energy-efficient door systems, TOSTEM products are engineered
                to perform in the most demanding conditions.
              </p>
              {expanded && (
                <p
                  className="text-base leading-relaxed mb-4"
                  style={{ color: "var(--t-muted-text)" }}
                >
                  In India, TOSTEM represents a new benchmark in premium window
                  and door solutions. Our commitment to innovation, sustainability,
                  and customer satisfaction drives us to continuously push the
                  boundaries of what&apos;s possible in architectural fenestration.
                  Every TOSTEM product is a testament to our philosophy: where
                  Japanese precision meets Indian aspirations.
                </p>
              )}
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-sm font-semibold transition-colors hover:opacity-80 sm:hidden"
                style={{ color: "var(--t-accent)" }}
              >
                {expanded ? "Read Less" : "Read More"}
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t"
              style={{ borderColor: "var(--t-card-border)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration, delay: 0.3 }}
            >
              {[
                { value: "50+", label: "Years Heritage" },
                { value: "30+", label: "Countries" },
                { value: "1000+", label: "Projects" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-2xl sm:text-3xl font-bold"
                    style={{ color: "var(--t-accent)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs sm:text-sm mt-1"
                    style={{ color: "var(--t-muted-text)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

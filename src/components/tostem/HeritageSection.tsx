"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Award, MapPin, Palette } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getAnimationDuration } from "@/lib/themes";

const milestones = [
  {
    icon: Clock,
    year: "1970s",
    title: "Foundation",
    description: "TOSTEM established as a pioneer in aluminium fenestration in Japan.",
  },
  {
    icon: MapPin,
    year: "1990s",
    title: "Global Expansion",
    description: "Expanded operations across Asia, establishing manufacturing in multiple countries.",
  },
  {
    icon: Palette,
    year: "2000s",
    title: "Design Innovation",
    description: "Introduced breakthrough designs combining aesthetics with superior weather performance.",
  },
  {
    icon: Award,
    year: "2020s",
    title: "India Entry",
    description: "Brought Japanese precision engineering to the Indian market with localized solutions.",
  },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--t-accent)" }}>
      {count}
      {suffix}
    </div>
  );
}

export function HeritageSection() {
  const { designConfig } = useThemeStore();
  const spacing = getSpacingClasses(designConfig.spacing);
  const duration = getAnimationDuration(designConfig.animationSpeed);

  return (
    <section id="heritage" className={spacing}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration }}
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--t-accent)" }}
          >
            Our Heritage
          </p>
          <h2
            className="section-heading text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "var(--t-primary)" }}
          >
            Decades of Excellence
          </h2>
          <p
            className="text-base max-w-2xl mx-auto"
            style={{ color: "var(--t-muted-text)" }}
          >
            From our Japanese roots to our global presence, every milestone
            reflects our unwavering commitment to quality and innovation.
          </p>
        </motion.div>

        {/* Counters */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration, delay: 0.1 }}
        >
          {[
            { target: 50, suffix: "+", label: "Years of Innovation" },
            { target: 30, suffix: "+", label: "Countries Served" },
            { target: 100, suffix: "M+", label: "Products Installed" },
            { target: 15, suffix: "+", label: "Awards Won" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <AnimatedCounter target={item.target} suffix={item.suffix} />
              <p className="text-sm mt-2" style={{ color: "var(--t-muted-text)" }}>
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 hidden lg:block"
            style={{ backgroundColor: "var(--t-card-border)" }}
          />

          <div className="space-y-12 lg:space-y-0">
            {milestones.map((milestone, i) => {
              const Icon = milestone.icon;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={milestone.year}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-12 items-center ${
                    i < milestones.length - 1 ? "lg:pb-12" : ""
                  }`}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration, delay: i * 0.1 }}
                >
                  {/* Timeline dot */}
                  <div
                    className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full items-center justify-center z-10"
                    style={{
                      backgroundColor: "var(--t-accent)",
                      color: "var(--t-accent-foreground)",
                    }}
                  >
                    <Icon size={18} />
                  </div>

                  {/* Content */}
                  <div
                    className={`${isLeft ? "lg:text-right lg:pr-12" : "lg:col-start-2 lg:pl-12"}`}
                  >
                    <div className="flex items-center gap-3 lg:hidden mb-2">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: "var(--t-accent)",
                          color: "var(--t-accent-foreground)",
                        }}
                      >
                        <Icon size={14} />
                      </div>
                      <span
                        className="text-sm font-bold"
                        style={{ color: "var(--t-accent)" }}
                      >
                        {milestone.year}
                      </span>
                    </div>
                    <span
                      className="hidden lg:inline-block text-sm font-bold mb-2"
                      style={{ color: "var(--t-accent)" }}
                    >
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-bold mb-2" style={{ color: "var(--t-primary)" }}>
                      {milestone.title}
                    </h3>
                    <p className="text-sm" style={{ color: "var(--t-muted-text)" }}>
                      {milestone.description}
                    </p>
                  </div>

                  {isLeft && <div className="hidden lg:block" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

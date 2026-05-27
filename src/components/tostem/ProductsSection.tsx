"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

const products = [
  {
    id: "doors",
    label: "Aluminium Doors",
    image: "https://www.tostemindia.com/wp-content/uploads/2025/04/Aluminum-Doors-Home-Office.jpg",
    description:
      "Discover our range of premium aluminium doors — from elegant casement doors to space-saving sliding and folding options. Each door is engineered with Japanese precision, offering superior thermal insulation, sound proofing, and weather resistance. TOSTEM doors combine aesthetic appeal with lasting performance, making them the perfect choice for modern homes and commercial spaces.",
  },
  {
    id: "windows",
    label: "Aluminium Windows",
    image: "https://www.tostemindia.com/wp-content/uploads/2025/04/Aluminium-Windows-Home-Office-1.jpg",
    description:
      "TOSTEM aluminium windows bring Japanese engineering excellence to your living spaces. Choose from casement, sliding, tilt & turn, or fixed window styles — each designed for maximum natural light, ventilation, and energy efficiency. Our Pre-Engineered System ensures factory-perfect quality with every installation.",
  },
  {
    id: "steel",
    label: "Steel Entrance Doors",
    image: "https://www.tostemindia.com/wp-content/uploads/2025/04/Warangkana-House-57.jpg",
    description:
      "Make a grand statement with TOSTEM steel entrance doors. Combining robust security with refined Japanese design, these doors feature advanced locking systems, superior durability, and stunning aesthetics. Available in a range of designer styles, they create an impressive first impression for any home.",
  },
  {
    id: "facades",
    label: "Aluminium Façades",
    image: "https://www.tostemindia.com/wp-content/uploads/2020/08/ez-banner-slide-1171x506.jpg",
    description:
      "Transform your building's exterior with TOSTEM aluminium façades. Our curtain wall and façade systems offer architects and builders creative freedom with structural reliability. Engineered for weather resistance and energy efficiency, they deliver both beauty and performance at scale.",
  },
  {
    id: "interior",
    label: "Aluminium Interior",
    image: "https://www.tostemindia.com/wp-content/uploads/2025/08/Header-Image_IN-16-1171x506.jpg",
    description:
      "Elevate your interior spaces with TOSTEM's range of aluminium interior solutions. From stylish interior doors to elegant partition systems, our products bring a touch of Japanese minimalism and modern design to every room. Lightweight yet durable, they offer seamless integration with any décor.",
  },
  {
    id: "airflow",
    label: "Airflow System",
    image: "https://www.tostemindia.com/wp-content/uploads/2025/07/Vive-32-lowres-2-1171x506.jpg",
    description:
      "TOSTEM's innovative airflow system ensures optimal ventilation without compromising on security or weather protection. Designed with Japanese precision, these systems enable natural airflow while keeping rain, dust, and insects out — creating healthier, more comfortable living environments.",
  },
];

export function ProductsSection() {
  const { themeData, designConfig } = useThemeStore();
  const [activeTab, setActiveTab] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const layout = designConfig.productsLayout;

  const resetAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }
    if (layout === 'carousel') {
      autoPlayTimerRef.current = setInterval(() => {
        setCarouselIdx((prev) => (prev === products.length - 1 ? 0 : prev + 1));
      }, 10000);
    } else if (layout === 'tabs') {
      autoPlayTimerRef.current = setInterval(() => {
        setActiveTab((prev) => (prev === products.length - 1 ? 0 : prev + 1));
      }, 10000);
    }
  }, [layout]);

  useEffect(() => {
    if (layout === 'carousel' || layout === 'tabs') {
      if (layout === 'carousel') {
        autoPlayTimerRef.current = setInterval(() => {
          setCarouselIdx((prev) => (prev === products.length - 1 ? 0 : prev + 1));
        }, 10000);
      } else {
        autoPlayTimerRef.current = setInterval(() => {
          setActiveTab((prev) => (prev === products.length - 1 ? 0 : prev + 1));
        }, 10000);
      }
    }
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [layout]);

  const handleCarouselPrev = () => {
    setCarouselIdx(prev => prev === 0 ? products.length - 1 : prev - 1);
    resetAutoPlay();
  };
  const handleCarouselNext = () => {
    setCarouselIdx(prev => prev === products.length - 1 ? 0 : prev + 1);
    resetAutoPlay();
  };

  return (
    <section
      id="products"
      ref={ref}
      className={spacing}
      style={{ backgroundColor: themeData.sectionAlt }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur }}
          className="text-center mb-12"
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4"
            style={{ color: themeData.accent }}
          >
            Our Products
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ color: themeData.primary }}
          >
            Premium Aluminium Solutions
          </h2>
        </motion.div>

        {layout === 'grid' ? (
          /* GRID LAYOUT - card grid of all products */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((prod, idx) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: idx * 0.08, duration: animDur }}
                whileHover={{ scale: 1.02 }}
                className={`group ${radius} overflow-hidden border transition-all duration-300 hover:shadow-xl tilt-3d`}
                style={{
                  borderColor: themeData.cardBorder,
                  backgroundColor: themeData.cardBg,
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 img-zoom-3d"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, ${themeData.primary}66, transparent 50%)`,
                    }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-base mb-2" style={{ color: themeData.primary }}>
                    {prod.label}
                  </h3>
                  <p className="text-xs leading-relaxed mb-4 line-clamp-3" style={{ color: themeData.mutedText }}>
                    {prod.description}
                  </p>
                  <button
                    className="group/btn inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                    style={{ color: themeData.accent }}
                  >
                    Know More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : layout === 'carousel' ? (
          /* CAROUSEL LAYOUT - horizontal slider */
          <div>
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={carouselIdx}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: animDur * 0.8, ease: "easeInOut" }}
                  className="grid lg:grid-cols-2 gap-8 items-center"
                >
                  <div className={`relative ${radius} overflow-hidden shadow-xl group tilt-3d`}>
                    <img
                      src={products[carouselIdx].image}
                      alt={products[carouselIdx].label}
                      className="w-full h-[300px] sm:h-[400px] lg:h-[450px] object-cover transition-transform duration-500 group-hover:scale-105 img-zoom-3d"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${themeData.primary}44, transparent 50%)`,
                      }}
                    />
                  </div>
                  <div>
                    <h3
                      className="text-2xl sm:text-3xl font-bold mb-4"
                      style={{ color: themeData.primary }}
                    >
                      {products[carouselIdx].label}
                    </h3>
                    <p
                      className="text-base lg:text-lg leading-relaxed mb-6"
                      style={{ color: themeData.mutedText }}
                    >
                      {products[carouselIdx].description}
                    </p>
                    <button
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      style={{
                        backgroundColor: themeData.buttonPrimary,
                        color: themeData.buttonPrimaryFg,
                      }}
                    >
                      <span>Know More</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Carousel Nav */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={handleCarouselPrev}
                  className="p-3 rounded-full border transition-all duration-200 hover:scale-110"
                  style={{ borderColor: themeData.cardBorder, color: themeData.primary, backgroundColor: themeData.cardBg }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  {products.map((_, idx) => (
                    <button
                      key={idx}
                      className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: idx === carouselIdx ? themeData.accent : themeData.cardBorder,
                        transform: idx === carouselIdx ? "scale(1.3)" : "scale(1)",
                      }}
                      onClick={() => { setCarouselIdx(idx); resetAutoPlay(); }}
                    />
                  ))}
                </div>
                <button
                  onClick={handleCarouselNext}
                  className="p-3 rounded-full border transition-all duration-200 hover:scale-110"
                  style={{ borderColor: themeData.cardBorder, color: themeData.primary, backgroundColor: themeData.cardBg }}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : layout === 'cards' ? (
          /* CARDS LAYOUT - individual product cards with full content */
          <div className="grid sm:grid-cols-2 gap-6">
            {products.map((prod, idx) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: idx * 0.08, duration: animDur }}
                whileHover={{ scale: 1.02 }}
                className={`group ${radius} overflow-hidden border transition-all duration-300 hover:shadow-xl flex flex-col sm:flex-row tilt-3d`}
                style={{
                  borderColor: themeData.cardBorder,
                  backgroundColor: themeData.cardBg,
                }}
              >
                <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 img-zoom-3d"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-bold text-base mb-2" style={{ color: themeData.primary }}>
                    {prod.label}
                  </h3>
                  <p className="text-xs leading-relaxed mb-3 line-clamp-4" style={{ color: themeData.mutedText }}>
                    {prod.description}
                  </p>
                  <button
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                    style={{ color: themeData.accent }}
                  >
                    Know More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* TABS LAYOUT (default) */
          <>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: animDur }}
              className="flex flex-wrap justify-center gap-2 mb-10"
            >
              {products.map((prod, idx) => (
                <button
                  key={prod.id}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300"
                  style={{
                    backgroundColor:
                      activeTab === idx ? themeData.buttonPrimary : "transparent",
                    color:
                      activeTab === idx
                        ? themeData.buttonPrimaryFg
                        : themeData.mutedText,
                    border: `1px solid ${
                      activeTab === idx ? themeData.accent : themeData.cardBorder
                    }`,
                  }}
                  onClick={() => { setActiveTab(idx); resetAutoPlay(); }}
                >
                  {prod.label}
                </button>
              ))}
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: animDur * 0.8, ease: "easeInOut" }}
                className="grid lg:grid-cols-2 gap-8 items-center"
              >
                <div className={`relative ${radius} overflow-hidden shadow-xl group tilt-3d`}>
                  <img
                    src={products[activeTab].image}
                    alt={products[activeTab].label}
                    className="w-full h-[300px] sm:h-[400px] lg:h-[450px] object-cover transition-transform duration-500 group-hover:scale-105 img-zoom-3d"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, ${themeData.primary}44, transparent 50%)`,
                    }}
                  />
                </div>
                <div>
                  <h3
                    className="text-2xl sm:text-3xl font-bold mb-4"
                    style={{ color: themeData.primary }}
                  >
                    {products[activeTab].label}
                  </h3>
                  <p
                    className="text-base lg:text-lg leading-relaxed mb-6"
                    style={{ color: themeData.mutedText }}
                  >
                    {products[activeTab].description}
                  </p>
                  <button
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden"
                    style={{
                      backgroundColor: themeData.buttonPrimary,
                      color: themeData.buttonPrimaryFg,
                    }}
                  >
                    <span className="relative z-10">Know More</span>
                    <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Calendar, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getRadiusClass, getAnimationDuration } from "@/lib/themes";

const blogPosts = [
  {
    id: 1,
    title: "Different Stained Glass Designs for Doors and Windows",
    category: "Aluminium Doors",
    date: "3 Oct 2025",
    excerpt:
      "Stained glass has been a timeless art form, adding elegance and character to doors and windows for centuries. From traditional cathedral patterns to contemporary geometric designs, stained glass can transform ordinary aluminium doors and windows into stunning architectural features.",
    content:
      "Stained glass has been a timeless art form, adding elegance and character to doors and windows for centuries. From traditional cathedral patterns to contemporary geometric designs, stained glass can transform ordinary aluminium doors and windows into stunning architectural features.\n\nWhen choosing stained glass designs for your TOSTEM aluminium doors and windows, consider the overall aesthetic of your home. Traditional homes may benefit from floral or pictorial designs, while modern spaces often look best with abstract or geometric patterns.\n\nTOSTEM's aluminium frames provide the perfect setting for stained glass inserts, offering slim sightlines that maximize the visual impact of the glass while providing the durability and weather resistance that aluminium is known for.\n\nKey considerations include:\n• Privacy requirements — choose opaque or textured glass for bathrooms and bedrooms\n• Light transmission — select designs that balance decoration with natural light\n• Colour palette — match or complement your interior and exterior colour schemes\n• Maintenance — modern stained glass is easy to clean and maintain",
    image:
      "https://www.tostemindia.com/wp-content/uploads/2025/10/Different-Stained-Glass-Designs-for-Doors-and-Windows.jpg",
  },
  {
    id: 2,
    title: "Plywood Almirah Design Ideas: Modern Storage Solutions",
    category: "Miscellaneous",
    date: "12 Nov 2025",
    excerpt:
      "Looking for modern plywood almirah designs? Discover creative storage solutions that blend functionality with style, from sleek sliding-door wardrobes to space-saving corner units.",
    content:
      "Looking for modern plywood almirah designs? Discover creative storage solutions that blend functionality with style, from sleek sliding-door wardrobes to space-saving corner units.\n\nModern plywood almirahs have evolved far beyond simple storage furniture. Today's designs incorporate innovative features like soft-close mechanisms, LED lighting, and modular configurations that adapt to your changing needs.\n\nPopular design trends include:\n• Minimalist flat-panel doors with integrated handles\n• Floor-to-ceiling wardrobes that maximize vertical space\n• Mixed-material designs combining plywood with glass or metal accents\n• Built-in organizers for accessories, shoes, and jewelry\n• Sliding doors for rooms where space is at a premium\n\nWhen paired with TOSTEM aluminium doors and windows, a well-designed plywood almirah can create a cohesive, modern aesthetic throughout your home.",
    image:
      "https://www.tostemindia.com/wp-content/uploads/2025/10/Plywood-Almirah-banner.jpg",
  },
  {
    id: 3,
    title: "French Doors vs Sliding Doors for Balcony",
    category: "Aluminium Doors",
    date: "15 Sep 2025",
    excerpt:
      "Choosing between French doors and sliding doors for your balcony? Compare aesthetics, space requirements, ventilation, and energy efficiency to find the perfect fit for your home.",
    content:
      "Choosing between French doors and sliding doors for your balcony? Compare aesthetics, space requirements, ventilation, and energy efficiency to find the perfect fit for your home.\n\nFrench Doors:\n• Classic, elegant aesthetic with a traditional appeal\n• Open wide for maximum ventilation and access\n• Require swing space — ideal for larger rooms\n• Create a grand, welcoming entrance to your balcony\n\nSliding Doors:\n• Modern, sleek design with slim profiles\n• Space-saving — no swing clearance needed\n• Large glass panels maximize natural light and views\n• Smooth operation with minimal effort\n\nTOSTEM offers both options in premium aluminium with advanced features like multi-point locking, thermal breaks, and weather stripping for superior performance in Indian conditions.",
    image:
      "https://www.tostemindia.com/wp-content/uploads/2021/02/French-Doors-627x317.jpg",
  },
  {
    id: 4,
    title: "Amazing Aluminium Door Designs to Transform Your Home",
    category: "Aluminium Doors",
    date: "20 Aug 2025",
    excerpt:
      "Explore stunning aluminium door designs that can completely transform your home's appearance. From contemporary minimalist styles to bold statement pieces.",
    content:
      "Explore stunning aluminium door designs that can completely transform your home's appearance. From contemporary minimalist styles to bold statement pieces.\n\nAluminium doors have become the go-to choice for modern homes, offering an unmatched combination of durability, aesthetics, and performance. TOSTEM's range of aluminium door designs caters to every architectural style and personal preference.\n\nTrending designs include:\n• Full-height pivot doors for dramatic entrances\n• Slim-profile sliding doors that blur indoor-outdoor boundaries\n• Bi-fold doors that open entire walls to the outside\n• French doors with decorative glazing bars\n• Panel doors with integrated sidelights and transoms\n\nWith TOSTEM's TEXGUARD technology, your aluminium doors will maintain their beauty for years, resisting the harsh Indian climate while looking as good as the day they were installed.",
    image:
      "https://www.tostemindia.com/wp-content/uploads/2021/02/Amazing-Aluminium-Door-422x329.jpg",
  },
];

export function BlogSection() {
  const { themeData, designConfig } = useThemeStore();
  const [selectedBlog, setSelectedBlog] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spacing = getSpacingClasses(designConfig.spacing);
  const radius = getRadiusClass(designConfig.cardRadius);
  const animDur = getAnimationDuration(designConfig.animationSpeed);

  const layout = designConfig.blogLayout;
  const featuredPost = blogPosts[0];
  const smallPosts = blogPosts.slice(1);

  // Mobile carousel touch handling
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left -> next
        setActiveSlide((prev) => (prev === blogPosts.length - 1 ? 0 : prev + 1));
      } else {
        // Swipe right -> prev
        setActiveSlide((prev) => (prev === 0 ? blogPosts.length - 1 : prev - 1));
      }
    }
  };

  const renderBlogCard = (post: typeof blogPosts[number], idx: number) => (
    <div
      className={`group cursor-pointer ${radius} overflow-hidden border transition-all duration-300 hover:shadow-xl h-full tilt-3d`}
      style={{
        borderColor: themeData.cardBorder,
        backgroundColor: themeData.cardBg,
      }}
      onClick={() => setSelectedBlog(blogPosts.indexOf(post))}
    >
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 img-zoom-3d"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${themeData.primary}cc, transparent 60%)`,
          }}
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-medium px-2 py-0.5 rounded"
            style={{
              backgroundColor: themeData.accent + "18",
              color: themeData.accent,
            }}
          >
            {post.category}
          </span>
          <span className="text-xs" style={{ color: themeData.mutedText }}>
            {post.date}
          </span>
        </div>
        <h3 className="font-semibold text-sm leading-snug line-clamp-2" style={{ color: themeData.primary }}>
          {post.title}
        </h3>
      </div>
    </div>
  );

  return (
    <section
      ref={ref}
      className={spacing}
      style={{ backgroundColor: themeData.cardBg }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: animDur }}
          className="flex items-end justify-between mb-8 lg:mb-12"
        >
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4"
              style={{ color: themeData.accent }}
            >
              Knowledge Centre
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight"
              style={{ color: themeData.primary }}
            >
              Blog &amp; Articles
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200"
            style={{ color: themeData.accent }}
          >
            View All Blogs
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* ===== MOBILE: Horizontal swipeable carousel ===== */}
        <div className="sm:hidden">
          <div
            className="relative overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: animDur * 0.5 }}
                className="w-full"
              >
                <div
                  className={`${radius} overflow-hidden border cursor-pointer`}
                  style={{
                    borderColor: themeData.cardBorder,
                    backgroundColor: themeData.cardBg,
                  }}
                  onClick={() => setSelectedBlog(activeSlide)}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={blogPosts[activeSlide].image}
                      alt={blogPosts[activeSlide].title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${themeData.primary}cc, transparent 60%)`,
                      }}
                    />
                  </div>
                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: themeData.accent + "18",
                          color: themeData.accent,
                        }}
                      >
                        {blogPosts[activeSlide].category}
                      </span>
                      <span className="text-xs" style={{ color: themeData.mutedText }}>
                        {blogPosts[activeSlide].date}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm leading-snug line-clamp-2" style={{ color: themeData.primary }}>
                      {blogPosts[activeSlide].title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav arrows */}
            <button
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full shadow-md z-10"
              style={{
                backgroundColor: themeData.cardBg,
                color: themeData.primary,
                border: `1px solid ${themeData.cardBorder}`,
              }}
              onClick={() => setActiveSlide((prev) => (prev === 0 ? blogPosts.length - 1 : prev - 1))}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full shadow-md z-10"
              style={{
                backgroundColor: themeData.cardBg,
                color: themeData.primary,
                border: `1px solid ${themeData.cardBorder}`,
              }}
              onClick={() => setActiveSlide((prev) => (prev === blogPosts.length - 1 ? 0 : prev + 1))}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {blogPosts.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: activeSlide === idx ? "24px" : "8px",
                  height: "8px",
                  backgroundColor:
                    activeSlide === idx ? themeData.accent : themeData.cardBorder,
                }}
              />
            ))}
          </div>
        </div>

        {/* ===== DESKTOP: Keep existing layouts ===== */}
        <div className="hidden sm:block">
          {layout === 'grid' ? (
            /* GRID LAYOUT */
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {blogPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: idx * 0.1, duration: animDur }}
                  whileHover={{ scale: 1.02 }}
                >
                  {renderBlogCard(post, idx)}
                </motion.div>
              ))}
            </div>
          ) : layout === 'list' ? (
            /* LIST LAYOUT */
            <div className="space-y-4 max-w-4xl">
              {blogPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -20, scale: 0.96 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                  transition={{ delay: idx * 0.1, duration: animDur }}
                  whileHover={{ scale: 1.02 }}
                  className="group cursor-pointer flex gap-4 p-4 border transition-all duration-300 hover:shadow-lg tilt-3d"
                  style={{
                    borderColor: themeData.cardBorder,
                    backgroundColor: themeData.cardBg,
                    borderRadius: radius === 'rounded-none' ? '0' : '0.75rem',
                  }}
                  onClick={() => setSelectedBlog(idx)}
                >
                  <div className="w-24 h-20 sm:w-32 sm:h-24 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 img-zoom-3d"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0 py-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: themeData.accent + "18",
                          color: themeData.accent,
                        }}
                      >
                        {post.category}
                      </span>
                      <span className="text-xs" style={{ color: themeData.mutedText }}>
                        {post.date}
                      </span>
                    </div>
                    <h4 className="font-semibold text-sm leading-snug line-clamp-2" style={{ color: themeData.primary }}>
                      {post.title}
                    </h4>
                    <p className="text-xs mt-1 line-clamp-1 hidden sm:block" style={{ color: themeData.mutedText }}>
                      {post.excerpt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            /* FEATURED-SIDEBAR LAYOUT (default) */
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Featured Post */}
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: animDur + 0.2 }}
                whileHover={{ scale: 1.01 }}
                className="group cursor-pointer"
                onClick={() => setSelectedBlog(0)}
              >
                <div
                  className={`relative ${radius} overflow-hidden h-full border transition-all duration-300 hover:shadow-xl tilt-3d`}
                  style={{
                    borderColor: themeData.cardBorder,
                    backgroundColor: themeData.cardBg,
                  }}
                >
                  <div className="relative h-64 sm:h-80 lg:h-[420px]">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 img-zoom-3d"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${themeData.primary}cc, transparent 60%)`,
                      }}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium"
                        style={{
                          backgroundColor: themeData.accent + "22",
                          color: themeData.accent,
                        }}
                      >
                        <Tag className="w-3 h-3" />
                        {featuredPost.category}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: themeData.primaryForeground + "aa" }}
                      >
                        <Calendar className="w-3 h-3" />
                        {featuredPost.date}
                      </span>
                    </div>
                    <h3
                      className="text-lg sm:text-xl font-bold leading-snug"
                      style={{ color: themeData.primaryForeground }}
                    >
                      {featuredPost.title}
                    </h3>
                    <p
                      className="text-sm mt-2 line-clamp-2"
                      style={{ color: themeData.primaryForeground + "bb" }}
                    >
                      {featuredPost.excerpt}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Small Posts */}
              <div className="space-y-6">
                {smallPosts.map((post, idx) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ delay: 0.2 + idx * 0.1, duration: animDur }}
                    whileHover={{ scale: 1.02 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedBlog(idx + 1)}
                  >
                    <div
                      className={`flex gap-4 p-3 ${radius} border transition-all duration-300 hover:shadow-lg tilt-3d`}
                      style={{
                        borderColor: themeData.cardBorder,
                        backgroundColor: themeData.cardBg,
                      }}
                    >
                      <div className="w-28 h-24 sm:w-36 sm:h-28 rounded-lg overflow-hidden shrink-0">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 img-zoom-3d"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0 py-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: themeData.accent + "18",
                              color: themeData.accent,
                            }}
                          >
                            {post.category}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: themeData.mutedText }}
                          >
                            {post.date}
                          </span>
                        </div>
                        <h4
                          className="font-semibold text-sm leading-snug line-clamp-2"
                          style={{ color: themeData.primary }}
                        >
                          {post.title}
                        </h4>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Mobile View All */}
        <div className="text-center mt-6 sm:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-1 text-sm font-semibold"
            style={{ color: themeData.accent }}
          >
            View All Blogs
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Blog Popup Modal */}
      <AnimatePresence>
        {selectedBlog !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
            onClick={() => setSelectedBlog(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
              style={{ backgroundColor: themeData.cardBg }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 p-2 rounded-full transition-colors duration-200"
                style={{
                  backgroundColor: themeData.primary + "cc",
                  color: themeData.primaryForeground,
                }}
                onClick={() => setSelectedBlog(null)}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-40 sm:h-64">
                <img
                  src={blogPosts[selectedBlog].image}
                  alt={blogPosts[selectedBlog].title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${themeData.cardBg}, transparent 50%)`,
                  }}
                />
              </div>

              <div className="p-5 sm:p-8 overflow-y-auto max-h-[50vh]">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-md"
                    style={{
                      backgroundColor: themeData.accent + "18",
                      color: themeData.accent,
                    }}
                  >
                    {blogPosts[selectedBlog].category}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: themeData.mutedText }}
                  >
                    {blogPosts[selectedBlog].date}
                  </span>
                </div>
                <h2
                  className="text-lg sm:text-2xl font-bold mb-4"
                  style={{ color: themeData.primary }}
                >
                  {blogPosts[selectedBlog].title}
                </h2>
                <div
                  className="text-sm leading-relaxed whitespace-pre-line"
                  style={{ color: themeData.mutedText }}
                >
                  {blogPosts[selectedBlog].content}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

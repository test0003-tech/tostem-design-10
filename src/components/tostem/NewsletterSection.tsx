"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getAnimationDuration } from "@/lib/themes";

export function NewsletterSection() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const animDur = getAnimationDuration(designConfig.animationSpeed);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <div
      ref={ref}
      className="border-b"
      style={{
        backgroundColor: themeData.footerBg,
        borderColor: `${themeData.footerForeground}15`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: animDur + 0.2 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3
              className="text-xl font-bold mb-1"
              style={{ color: themeData.footerForeground }}
            >
              Subscribe to Our Newsletter
            </h3>
            <p
              className="text-sm"
              style={{ color: `${themeData.footerForeground}99` }}
            >
              Get the latest updates on products, offers, and industry insights
              from TOSTEM India.
            </p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-green-400"
                style={{
                  backgroundColor: "rgba(34,197,94,0.15)",
                }}
              >
                <CheckCircle className="w-4 h-4" />
                Subscribed successfully!
              </motion.div>
            ) : (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="px-4 py-2.5 border text-sm outline-none transition-all flex-1 md:w-72 rounded-lg"
                  style={{
                    backgroundColor: `${themeData.footerForeground}10`,
                    borderColor: `${themeData.footerForeground}20`,
                    color: themeData.footerForeground,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = `${themeData.footerForeground}40`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = `${themeData.footerForeground}20`;
                  }}
                />
                <button
                  className="px-5 py-2.5 font-semibold text-white flex items-center gap-2 transition-all duration-300 hover:scale-105 shrink-0 rounded-lg"
                  style={{ backgroundColor: themeData.accent }}
                  onClick={handleSubscribe}
                >
                  <Send className="w-4 h-4" />
                  Subscribe
                </button>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

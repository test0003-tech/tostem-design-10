"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Menu, X, Settings, ChevronRight } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { colorThemes, designStyles } from "@/lib/themes";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Heritage", href: "#heritage" },
  { label: "Gallery", href: "#gallery" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { colorTheme, designStyle, setColorTheme, setDesignStyle } =
    useThemeStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
        style={{
          backgroundColor: "var(--t-nav-bg)",
          color: "var(--t-nav-foreground)",
        }}
      >
        {/* Row 1: Logo + Contact */}
        <div className="hidden lg:block border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-12">
            <div className="flex items-center gap-3">
              <span
                className="text-xl font-bold tracking-wider"
                style={{ color: "var(--t-accent)" }}
              >
                TOSTEM
              </span>
              <span className="text-xs opacity-70">By LIXIL</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a
                href="tel:18001036855"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <Phone size={14} />
                1800-103-6855
              </a>
              <a
                href="mailto:support.lwsindia@lixil.com"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <Mail size={14} />
                support.lwsindia@lixil.com
              </a>
              <a
                href="#contact"
                className="px-4 py-1.5 text-sm font-semibold rounded transition-all hover:opacity-90"
                style={{
                  backgroundColor: "var(--t-accent)",
                  color: "var(--t-accent-foreground)",
                }}
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16">
            {/* Mobile Logo */}
            <div className="flex items-center gap-3 lg:hidden">
              <span
                className="text-xl font-bold tracking-wider"
                style={{ color: "var(--t-accent)" }}
              >
                TOSTEM
              </span>
              <span className="text-xs opacity-70">By LIXIL</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium hover:opacity-80 transition-opacity relative group"
                >
                  {item.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full"
                    style={{ backgroundColor: "var(--t-accent)" }}
                  />
                </a>
              ))}
            </nav>

            {/* Mobile Controls */}
            <div className="flex items-center gap-3 lg:hidden">
              <a
                href="#contact"
                className="px-3 py-1.5 text-xs font-semibold rounded"
                style={{
                  backgroundColor: "var(--t-accent)",
                  color: "var(--t-accent-foreground)",
                }}
              >
                Quote
              </a>
              <button
                onClick={() => setMobileOpen(true)}
                className="p-2 hover:opacity-80 transition-opacity"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-72 z-50 shadow-2xl"
              style={{
                backgroundColor: "var(--t-nav-bg)",
                color: "var(--t-nav-foreground)",
              }}
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <span
                  className="text-xl font-bold tracking-wider"
                  style={{ color: "var(--t-accent)" }}
                >
                  TOSTEM
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 hover:opacity-80"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="py-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-6 py-3 text-sm font-medium hover:bg-white/5 transition-colors"
                  >
                    {item.label}
                    <ChevronRight size={16} className="opacity-50" />
                  </a>
                ))}
              </nav>
              <div className="px-6 py-4 border-t border-white/10 space-y-3">
                <a
                  href="tel:18001036855"
                  className="flex items-center gap-2 text-sm opacity-80"
                >
                  <Phone size={14} />
                  1800-103-6855
                </a>
                <a
                  href="mailto:support.lwsindia@lixil.com"
                  className="flex items-center gap-2 text-sm opacity-80"
                >
                  <Mail size={14} />
                  support.lwsindia@lixil.com
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Settings Button */}
      <button
        onClick={() => setSettingsOpen(!settingsOpen)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 p-3 rounded-l-lg shadow-lg transition-all hover:pr-4"
        style={{
          backgroundColor: "var(--t-accent)",
          color: "var(--t-accent-foreground)",
        }}
        aria-label="Theme settings"
      >
        <Settings size={20} className="animate-spin" style={{ animationDuration: "3s" }} />
      </button>

      {/* Settings Panel */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40"
              onClick={() => setSettingsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-80 z-50 shadow-2xl overflow-y-auto"
              style={{
                backgroundColor: "var(--t-card-bg)",
                color: "var(--t-primary)",
              }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Theme Settings</h3>
                  <button
                    onClick={() => setSettingsOpen(false)}
                    className="p-2 hover:opacity-70"
                    aria-label="Close settings"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Design Layout */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-70">
                    Design Layout
                  </h4>
                  <div className="space-y-2">
                    {Object.entries(designStyles).map(([key, style]) => (
                      <label
                        key={key}
                        className="flex items-center gap-3 p-2 rounded cursor-pointer transition-colors hover:bg-black/5"
                      >
                        <input
                          type="radio"
                          name="designStyle"
                          checked={designStyle === key}
                          onChange={() => setDesignStyle(key)}
                          className="w-4 h-4 accent-[var(--t-accent)]"
                        />
                        <span className="text-sm">{style.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Color Theme */}
                <div>
                  <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-70">
                    Color Theme
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(colorThemes).map(([key, theme]) => (
                      <label
                        key={key}
                        className="flex items-center gap-2 p-2 rounded cursor-pointer transition-colors hover:bg-black/5"
                      >
                        <input
                          type="radio"
                          name="colorTheme"
                          checked={colorTheme === key}
                          onChange={() => setColorTheme(key)}
                          className="w-4 h-4 accent-[var(--t-accent)]"
                        />
                        <div className="flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-black/10 flex-shrink-0"
                            style={{ backgroundColor: theme.primary }}
                          />
                          <span className="text-xs truncate">
                            {theme.name}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

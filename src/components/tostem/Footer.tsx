"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Download,
} from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { getSpacingClasses, getAnimationDuration } from "@/lib/themes";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/tostemindia",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/c/tostemindia",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/tostemindia/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/tostemindia/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "Pinterest",
    href: "https://in.pinterest.com/tostemindia/",
    path: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z",
  },
];

const products = [
  { label: "Aluminium Doors", href: "#products" },
  { label: "Aluminium Windows", href: "#products" },
  { label: "Steel Entrance Doors", href: "#products" },
  { label: "Facades", href: "#products" },
  { label: "Interior", href: "#products" },
  { label: "Airflow System", href: "#products" },
];

const quickLinks = [
  { label: "About Tostem", href: "https://www.tostemindia.com/about-tostem/" },
  { label: "Why Tostem", href: "https://www.tostemindia.com/japanese-innovation/" },
  { label: "Our Series", href: "https://www.tostemindia.com/series/grants-windows-doors-series/" },
  { label: "Colour Options", href: "https://www.tostemindia.com/anodised-aluminium-windows-doors-colour/" },
  { label: "Blog", href: "https://www.tostemindia.com/blog/" },
  { label: "TADA", href: "https://www.tostemindia.com/tada/" },
  { label: "Gallery", href: "https://www.tostemindia.com/photo-gallery/" },
  { label: "E-catalogue", href: "#" },
];

export function Footer() {
  const { themeData, designConfig } = useThemeStore();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const animDur = getAnimationDuration(designConfig.animationSpeed);
  const spacing = getSpacingClasses(designConfig.spacing);

  return (
    <footer
      ref={ref}
      style={{ backgroundColor: themeData.footerBg }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: animDur + 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {/* Column 1: Logo + About + Socials */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <a href="/" className="flex items-center gap-2 shrink-0">
                <div
                  className="text-2xl lg:text-3xl font-bold tracking-tight"
                  style={{ color: themeData.footerForeground }}
                >
                  TOSTEM
                </div>
                <div
                  className="text-[10px] leading-tight uppercase tracking-widest opacity-70"
                  style={{ color: themeData.footerAccent }}
                >
                  By LIXIL
                </div>
              </a>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: themeData.footerForeground + "99" }}
            >
              Tostem India, LIXIL Window Systems Private Limited — bringing Japanese
              precision engineering to aluminium windows and doors. With over 100 years
              of LIXIL group heritage, we deliver premium quality products across India.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{
                    backgroundColor: themeData.footerForeground + "18",
                    color: themeData.footerForeground + "99",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = themeData.footerForeground + "30";
                    e.currentTarget.style.color = themeData.footerForeground;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = themeData.footerForeground + "18";
                    e.currentTarget.style.color = themeData.footerForeground + "99";
                  }}
                  aria-label={social.label}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4
              className="font-bold text-lg mb-4"
              style={{ color: themeData.footerForeground }}
            >
              Products
            </h4>
            <ul className="space-y-2.5">
              {products.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-all duration-300 hover:pl-1 inline-block"
                    style={{ color: themeData.footerForeground + "99" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground + "99";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4
              className="font-bold text-lg mb-4"
              style={{ color: themeData.footerForeground }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm transition-all duration-300 hover:pl-1 inline-block"
                    style={{ color: themeData.footerForeground + "99" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground + "99";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h4
              className="font-bold text-lg mb-4"
              style={{ color: themeData.footerForeground }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              {/* Manesar Office */}
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 shrink-0 mt-0.5"
                  style={{ color: themeData.footerAccent }}
                />
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: themeData.footerForeground + "99" }}
                >
                  Plot No.75, Sector 8, IMT Manesar,
                  <br />
                  Gurgaon, Haryana 122050
                </span>
              </li>

              {/* Mumbai Office */}
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 shrink-0 mt-0.5"
                  style={{ color: themeData.footerAccent }}
                />
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: themeData.footerForeground + "99" }}
                >
                  Plot No. F.S. NO. 341, CTS NO. 1272,
                  <br />
                  29, Jagat Vidya Marg, MIG Colony,
                  <br />
                  Bandra East, Mumbai, Maharashtra 400051
                </span>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <Phone
                  className="w-5 h-5 shrink-0"
                  style={{ color: themeData.footerAccent }}
                />
                <div>
                  <a
                    href="tel:18001036855"
                    className="text-sm block transition-colors duration-200"
                    style={{ color: themeData.footerForeground + "99" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground + "99";
                    }}
                  >
                    1800 103 6855 (Toll Free)
                  </a>
                  <a
                    href="tel:+9101244350000"
                    className="text-sm block transition-colors duration-200"
                    style={{ color: themeData.footerForeground + "99" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = themeData.footerForeground + "99";
                    }}
                  >
                    +91 0124 4350000
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <Mail
                  className="w-5 h-5 shrink-0"
                  style={{ color: themeData.footerAccent }}
                />
                <a
                  href="mailto:support.lwsindia@lixil.com"
                  className="text-sm transition-colors duration-200"
                  style={{ color: themeData.footerForeground + "99" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = themeData.footerForeground;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = themeData.footerForeground + "99";
                  }}
                >
                  support.lwsindia@lixil.com
                </a>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t"
        style={{ borderColor: themeData.footerForeground + "15" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: themeData.footerForeground + "88" }}>
              © {new Date().getFullYear()} LIXIL Window Systems Private Limited. All rights reserved.
            </p>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-300 hover:scale-105"
              style={{
                borderColor: themeData.footerAccent + "44",
                color: themeData.footerAccent,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = themeData.footerAccent;
                e.currentTarget.style.color = themeData.footerBg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = themeData.footerAccent;
              }}
              onClick={() => window.dispatchEvent(new CustomEvent('open-lead-form'))}
            >
              <Download className="w-3.5 h-3.5" />
              Download E-Catalogue
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

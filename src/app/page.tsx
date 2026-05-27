"use client";

import { ThemeProvider } from "@/components/tostem/ThemeProvider";
import { Header } from "@/components/tostem/Header";
import { HeroSection } from "@/components/tostem/HeroSection";
import { AboutSection } from "@/components/tostem/AboutSection";
import { LeadershipSection } from "@/components/tostem/LeadershipSection";
import { HeritageSection } from "@/components/tostem/HeritageSection";
import { FeaturesSection } from "@/components/tostem/FeaturesSection";
import { PersonalizedSection } from "@/components/tostem/PersonalizedSection";
import { ProductsSection } from "@/components/tostem/ProductsSection";
import { PartnersSection } from "@/components/tostem/PartnersSection";
import { TestimonialsSection } from "@/components/tostem/TestimonialsSection";
import { AwardsSection } from "@/components/tostem/AwardsSection";
import { GallerySection } from "@/components/tostem/GallerySection";
import { BlogSection } from "@/components/tostem/BlogSection";
import { CTASection } from "@/components/tostem/CTASection";
import { NewsletterSection } from "@/components/tostem/NewsletterSection";
import { Footer } from "@/components/tostem/Footer";

export default function Home() {
  return (
    <ThemeProvider>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <LeadershipSection />
        <HeritageSection />
        <FeaturesSection />
        <PersonalizedSection />
        <ProductsSection />
        <PartnersSection />
        <TestimonialsSection />
        <AwardsSection />
        <GallerySection />
        <BlogSection />
        <CTASection />
      </main>
      <NewsletterSection />
      <Footer />
    </ThemeProvider>
  );
}

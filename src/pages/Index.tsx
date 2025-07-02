
import React from "react";
import { motion } from "framer-motion";

import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactCTA from "../components/ContactCTA";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import Globe from "../components/Globe1";
// import "./src/index.css";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

// Smooth scroll handler using Framer Motion
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY;
    animate(window.scrollY, y, {
      duration: 0.8,
      onUpdate(value) {
        window.scrollTo(0, value);
      },
    });
  }
}

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

export default function Index() {
  return (

    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
    >
      <OwlScrollIndicator />
      <Header />
      <WhatsAppSticky />

      <HeroSection />
      <Globe />
      <FeaturesSection />
      <TestimonialsSection />
      <ContactCTA />
      <FAQ />
      {/* Thin separator line */}
      <div className="border-t border-gray-200 dark:border-gray-800"></div>
      <Footer />
    </motion.div>

  );
}

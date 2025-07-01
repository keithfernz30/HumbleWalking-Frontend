import { animate, motion } from "framer-motion";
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
    <>
      <Header onNavClick={scrollToSection} />
      <WhatsAppSticky />

      <section id="hero">
        <motion.div {...sectionMotionProps}>
          <HeroSection />
        </motion.div>
      </section>
      <motion.div {...sectionMotionProps}>
        <Globe />
      </motion.div>
      <section id="features">
        <motion.div {...sectionMotionProps}>
          <FeaturesSection />
        </motion.div>
      </section>
      <section id="testimonials">
        <motion.div {...sectionMotionProps}>
          <TestimonialsSection />
        </motion.div>
      </section>
      <section id="contact">
        <motion.div {...sectionMotionProps}>
          <ContactCTA />
        </motion.div>
      </section>
      <section id="faq">
        <motion.div {...sectionMotionProps}>
          <FAQ />
        </motion.div>
      </section>
      <motion.div {...sectionMotionProps}>
        <div className="border-t border-gray-200 dark:border-gray-800"></div>
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </>
  );
}

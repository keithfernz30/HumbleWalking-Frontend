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

export default function Index() {
  return (
    <>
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
    </>
  );
}

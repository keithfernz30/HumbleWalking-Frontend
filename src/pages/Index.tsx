import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactCTA from "../components/ContactCTA";
import Footer from "../components/Footer";
import Globe from "../components/Globe1";
// import "./src/index.css";

export default function Index() {
  return (
    <>
      <Header />
      <HeroSection />
      <Globe />
      <FeaturesSection />
      <TestimonialsSection />
      <ContactCTA />
      <Footer />
    </>
  );
}

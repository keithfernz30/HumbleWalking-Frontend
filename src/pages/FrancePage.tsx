import { motion } from "framer-motion";
import HeroSection from "../components/countries/france/HeroSection";
import CardSection from "../components/countries/france/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const FrancePage = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      <OwlScrollIndicator />
      <Header />
      <WhatsAppSticky />
      <main className="flex-grow"> 
        <HeroSection />
        <CardSection />
      </main>
      <Footer />
    </motion.div>
  );
};

export default FrancePage;

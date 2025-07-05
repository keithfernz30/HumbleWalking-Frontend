import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/countries/japan/HeroSection";
import CardSection from "../components/countries/japan/CardSection";
import OwlScrollIndicator from "../components/OwlScrollIndicator";
import WhatsAppSticky from "../components/whatsapp_icon";
// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const JapanPage = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
      <HeroSection />
      <CardSection />
      <Footer />  
    </motion.div>
  );
};

export default JapanPage;

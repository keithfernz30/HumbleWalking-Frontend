import { motion } from "framer-motion";
import HeroSection from "../components/countries/south korea/HeroSection";
import CardSection from "../components/countries/south korea/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

const SouthKoreaPage = () => {
  return (
    <div>
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <HeroSection />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <CardSection />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </div>
  );
};

export default SouthKoreaPage;

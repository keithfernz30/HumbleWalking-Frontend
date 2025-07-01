import { motion } from "framer-motion";
import HeroSection from "../components/countries/NewZealand/HeroSection";
import CardSection from "../components/countries/NewZealand/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

const NewZealandPage = () => {
  return (
    <div className="bg-white">
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <div className="w-full h-px bg-gray-200" />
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

export default NewZealandPage;

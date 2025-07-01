import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Services1 from "../components/Services1";
import WhatsAppSticky from "../components/whatsapp_icon";

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7 },
};

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      <main className="pt-0 pb-16 text-gray-900 dark:text-gray-100">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...sectionMotionProps}>
            <h1>Test Heading</h1>
            <Services1 />
          </motion.div>
        </div>
      </main>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </div>
  );
};

export default ServicesPage;

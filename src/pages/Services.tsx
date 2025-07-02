
import React from "react";

import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Services1 from "../components/Services1";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const ServicesPage = () => {
  return (

    <motion.div 
      className="min-h-screen bg-white dark:bg-gray-900"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
    >
      <OwlScrollIndicator />
      <Header />
      <WhatsAppSticky />
      <div className="pt-0 pb-16 text-gray-900 dark:text-gray-100">

        <div className="container mx-auto px-4 lg:px-8">
          <motion.div {...sectionMotionProps}>
            <h1>Test Heading</h1>
            <Services1 />
          </motion.div>
        </div>

        {<Services1 />}
      </div>
      <Footer />
    </motion.div>

  );
};

export default ServicesPage;


import React from "react";

import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
// import CallbackForm from "../components/CallbackForm";
// import Globe from "../components/Globe";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

const ContactPage = () => {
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
      <div className="pt-0 pb-16 text-gray-900 dark:text-gray-100"></div>      {/* Thin separator line */}
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >

            {/* <Globe /> */}
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-8 mb-6">
              Contact <span className="text-primary">Us</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Get in touch with our expert counselors
            </p>
          </motion.div>

          <motion.div 
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* <CallbackForm /> */}
          </motion.div>

          <motion.div 
            className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}

          >
            <div className="text-center">
              <h3 className="font-subheading text-xl font-semibold mb-4">
                Email Us
              </h3>
              <p className="font-body text-muted-foreground">
                info@humblewalking.com
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-subheading text-xl font-semibold mb-4">
                Call Us
              </h3>
              <p className="font-body text-muted-foreground">
                +1 (555) 123-4567
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-subheading text-xl font-semibold mb-4">
                Visit Us
              </h3>
              <p className="font-body text-muted-foreground">
                123 Education Street
                <br />
                Study City, SC 12345
              </p>
            </div>
          </motion.div>
        </div>

      </div>
      <Footer />
    </motion.div>

  );
};

export default ContactPage;

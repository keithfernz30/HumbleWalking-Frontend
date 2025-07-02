
import React from "react";
import { motion } from "framer-motion";

import HeroSection from "../components/countries/canada/HeroSection"
import CardSection from "../components/countries/canada/CardSection"
import Footer from "../components/Footer"
import Header from "../components/Header"
import OwlScrollIndicator from "../components/OwlScrollIndicator"

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
}

const CanadaPage = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
    >
      <OwlScrollIndicator />
      <Header />
      <HeroSection />
      <CardSection />
      <Footer />
    </motion.div>
  )
}

export default CanadaPage

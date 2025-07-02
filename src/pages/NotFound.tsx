import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const bounceVariants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring" as const,
      damping: 10,
      stiffness: 100
    }
  }
};

export default function NotFound() {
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
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
        <motion.h1 
          className="text-4xl font-bold mb-4"
          initial="initial"
          animate="animate"
          variants={bounceVariants}
        >
          404 - Page Not Found
        </motion.h1>
        <motion.p 
          className="text-lg text-gray-600 dark:text-gray-400 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Sorry, the page you are looking for does not exist.
        </motion.p>
        <motion.a 
          href="/" 
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg transition-colors duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Go Back Home
        </motion.a>
      </div>
    </motion.div>
  );
}

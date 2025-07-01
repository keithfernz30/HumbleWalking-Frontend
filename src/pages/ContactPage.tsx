import React from "react";
import { motion } from "framer-motion";
import Header from "../../src/components/Header";
import Footer from "../components/Footer";
import WhatsAppSticky from "../components/whatsapp_icon";

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

const ContactPage: React.FC = () => {
  const styles = {
    page: {
      fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f8f9fb",
      color: "#2c2c2c",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem 2rem",
      backgroundColor: "white",
      borderBottom: "1px solid #e0e0e0",
    },
    logoCircle: {
      backgroundColor: "#d1d5db",
      borderRadius: "50%",
      width: 40,
      height: 40,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "bold",
    },
    brandText: {
      fontSize: "2.25rem",
      fontWeight: "bold",
      marginLeft: "0.75rem",
    },
    navLinks: {
      display: "flex",
      gap: "1rem",
    },
    link: {
      textDecoration: "none",
      color: "#2c2c2c",
      fontWeight: 500,
    },
    loginButton: {
      backgroundColor: "#5566aa",
      color: "white",
      border: "none",
      padding: "0.5rem 1rem",
      borderRadius: 6,
      cursor: "pointer",
    },
    main: {
      padding: "2rem",
      textAlign: "center" as const,
    },
    heading: {
      fontSize: "3rem",
      fontWeight: "bold",
      color: "#2c3e50",
      marginTop: "2rem",
    },
    highlight: {
      color: "#4b6cb7",
    },
    subtext: {
      maxWidth: 600,
      margin: "0 auto 2rem",
      color: "#555",
    },
    formSection: {
      display: "flex",
      justifyContent: "center",
      gap: "2rem",
      flexWrap: "wrap" as const,
    },
    formBox: {
      backgroundColor: "#fff",
      padding: "2rem",
      borderRadius: 10,
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      width: "100%",
      maxWidth: 500,
      textAlign: "left" as const,
    },
    inputGroup: {
      display: "flex",
      gap: "1rem",
    },
    input: {
      width: "100%",
      margin: "0.5rem 0",
      padding: "0.75rem",
      border: "1px solid #ccc",
      borderRadius: 6,
      fontSize: "1rem",
    },
    button: {
      width: "100%",
      backgroundColor: "#5566aa",
      color: "white",
      padding: "0.75rem",
      border: "none",
      borderRadius: 6,
      marginTop: "1rem",
      cursor: "pointer",
      fontSize: "1rem",
    },
    detailBox: {
      backgroundColor: "#f9f9f9",
      padding: "1rem",
      marginBottom: "1rem",
      borderRadius: 8,
    },
    footer: {
      backgroundColor: "#1f2a44",
      color: "white",
      padding: "2rem",
      display: "flex",
      flexWrap: "wrap" as const,
      gap: "2rem",
      justifyContent: "space-around",
      fontSize: "0.95rem",
    },
    footerSection: {
      maxWidth: 200,
    },
    footerBottom: {
      width: "100%",
      textAlign: "center" as const,
      marginTop: "2rem",
      borderTop: "1px solid #ccc",
      paddingTop: "1rem",
      fontSize: "0.8rem",
    },
    socialIcon: {
      marginRight: "0.5rem",
      cursor: "pointer",
    },
    footerLink: {
      color: "#ccc",
      textDecoration: "none",
      margin: "0 0.5rem",
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      <main className="pt-20 px-8 text-center">
        <motion.h1
          {...sectionMotionProps}
          className="text-5xl font-bold text-gray-800 dark:text-white mt-8 mb-4"
        >
          Get In <span className="text-blue-600 dark:text-blue-400">Touch</span>
        </motion.h1>
        <motion.p
          {...sectionMotionProps}
          className="max-w-2xl mx-auto mb-8 text-gray-600 dark:text-gray-400 text-lg"
        >
          Ready to start your study abroad journey? We're here to help you every
          step of the way. Contact us today for personalized guidance.
        </motion.p>
        <div className="flex justify-center gap-8 flex-wrap">
          {/* Contact Form */}
          <motion.form
            {...sectionMotionProps}
            className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-lg text-left border dark:border-gray-700 transition-colors duration-300"
          >
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Send us a Message</h2>
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                placeholder="First Name" required 
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300"
              />
              <input 
                type="text" 
                placeholder="Last Name" required 
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300"
              />
            </div>
            <input
              type="email"
              placeholder="your.email@example.com" required
              className="w-full mb-4 p-3 border border-gray-300 dark:border-gray-600 rounded-md text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300"
            />
            <input
              type="text"
              placeholder="(555) 123-4567" required
              className="w-full mb-4 p-3 border border-gray-300 dark:border-gray-600 rounded-md text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300"
            />
            <input
              type="text"
              placeholder="e.g., United States, Canada, UK"
              className="w-full mb-4 p-3 border border-gray-300 dark:border-gray-600 rounded-md text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300"
            />
            <textarea
              placeholder="Tell us about your study abroad goals..."
              className="w-full mb-4 p-3 border border-gray-300 dark:border-gray-600 rounded-md text-base bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300 h-24 resize-vertical"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white p-3 border-none rounded-md mt-4 cursor-pointer text-base font-medium transition-colors duration-300"
            >
              Send Message
            </button>
          </motion.form>
          {/* Contact Information */}
          <motion.div
            {...sectionMotionProps}
            className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-lg text-left border dark:border-gray-700 transition-colors duration-300"
          >
            <div className="bg-gray-100 dark:bg-gray-700 p-4 mb-4 rounded-lg transition-colors duration-300">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Office Address</h4>
              <p className="text-gray-700 dark:text-gray-300">
                123 Education Street<br />
                Study City, SC 12345<br />
                United States
              </p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 mb-4 rounded-lg transition-colors duration-300">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Phone Number</h4>
              <p className="text-gray-700 dark:text-gray-300">+1 (555) 123-4567</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 mb-4 rounded-lg transition-colors duration-300">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Email Address</h4>
              <p className="text-gray-700 dark:text-gray-300">info@humblewalking.com</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 mb-4 rounded-lg transition-colors duration-300">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Office Hours</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </div>
  );
};

export default ContactPage;

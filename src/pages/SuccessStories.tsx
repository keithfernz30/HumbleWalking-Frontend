import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SuccessVideos from "../components/Success_vids";
import WhatsAppSticky from "../components/whatsapp_icon";

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

export default function SuccessStories() {
  return (
    <>
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      {/* Thin separator line */}
      <main className="min-h-screen pt-20">
        <motion.div {...sectionMotionProps}>
          <SuccessVideos />
        </motion.div>
      </main>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </>
  );
}

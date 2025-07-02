import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact_Page from "../components/tools/Contact_Page";
import Gpa_calci from "../components/tools/Gpa_calci";
import CountryComp from "../components/tools/CountryComp";
import { motion } from "framer-motion";

const StudyQuiz = () => (
  <div style={{ marginTop: "2rem", background: "#fff", padding: "2rem", borderRadius: 12 }}>
    <h2>Study Quiz</h2>
    <p>
      Coming soon: A quiz to guide your ideal study destination based on preferences and background.
    </p>
  </div>
);

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", background: "#f8f9fb", width: "100%" }}>
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>

      <motion.div {...sectionMotionProps}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "5rem 1.5rem",
            maxWidth: "1200px",
            margin: "0 auto",
            flexWrap: "wrap",
            gap: "2rem",
          }}
        >
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ flex: "1 1 350px", textAlign: "center" }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
              alt="Study Tools"
              style={{ width: "100%", maxWidth: "350px", height: "auto" }}
            />
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ flex: "1 1 500px", textAlign: "left" }}
          >
            <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
              <span style={{ color: "#2c3e50" }}>Explore </span>
              <span style={{ color: "#1d4ed8", fontWeight: "bold" }}>Student Tools </span>
              <span style={{ color: "#2c3e50" }}>and </span>
              <span style={{ color: "#10b981", fontWeight: "bold" }}>Services</span>
            </h1>

            <p
              style={{
                fontSize: "1.2rem",
                color: "#555",
                marginBottom: "2rem",
                lineHeight: "1.8",
              }}
            >
              Everything you need to plan your{" "}
              <span style={{ color: "#e11d48", fontWeight: "bold" }}>Study Abroad</span> journey — from{" "}
              <span style={{ color: "#4f46e5", fontWeight: "bold" }}>GPA calculators</span> to{" "}
              <span style={{ color: "#16a34a", fontWeight: "bold" }}>Country comparisons</span>.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <button onClick={() => setActiveTool("gpa")} style={gradientButtonStyle}>
                GPA Calculator
              </button>
              <button onClick={() => setActiveTool("quiz")} style={gradientButtonStyle}>
                Study Quiz
              </button>
              <button onClick={() => setActiveTool("Callback")} style={gradientButtonStyle}>
                Request Callback
              </button>
              <button onClick={() => setActiveTool("country")} style={gradientButtonStyle}>
                Country Comparison
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Tool Component Renderer */}
      <motion.div {...sectionMotionProps} style={{ padding: "0 1rem", maxWidth: "1200px", margin: "0 auto" }}>
        {activeTool === "quiz" && <StudyQuiz />}
        {activeTool === "Callback" && <Contact_Page />}
        {activeTool === "country" && <CountryComp />}
        {activeTool === "gpa" && <Gpa_calci />}
      </motion.div>

      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </div>
  );
};

const gradientButtonStyle: React.CSSProperties = {
  padding: "0.5rem 1.5rem",
  background: "linear-gradient(120deg,rgb(51, 98, 118),rgb(51, 145, 177), #2c5364)",
  color: "white",
  border: "none",
  borderRadius: 6,
  fontSize: "1rem",
  cursor: "pointer",
};

export default Tools;

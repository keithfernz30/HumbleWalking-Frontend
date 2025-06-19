import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact_Page from "../components/tools/Contact_Page";
import Gpa_calci from "../components/tools/Gpa_calci";
import { motion } from "framer-motion";

const StudyQuiz = () => (
  <div style={{ marginTop: "2rem", background: "#fff", padding: "2rem", borderRadius: 12 }}>
    <h2>Study Quiz</h2>
    <p>
      Coming soon: A quiz to guide your ideal study destination based on preferences and background.
    </p>
  </div>
);

const CountryComparison = () => (
  <div style={{ marginTop: "2rem", background: "#fff", padding: "2rem", borderRadius: 12 }}>
    <h2>Country Comparison</h2>
    <p>
      Explore a detailed comparison of top study destinations: USA, UK, Canada, Australia and more.
    </p>
  </div>
);

const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
  <div style={{ fontFamily: "Segoe UI, sans-serif", background: "#f8f9fb", width: "100%" }}>
    <Header />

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
        animate={{ opacity: 1, x: 0 }}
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
      <div style={{ flex: "1 1 500px", textAlign: "left" }}>
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: "2.5rem", marginBottom: "1rem" }}
        >
          <span style={{ color: "#2c3e50" }}>Explore </span>
          <span style={{ color: "#1d4ed8", fontWeight: "bold" }}>Student Tools </span>
          <span style={{ color: "#2c3e50" }}>and </span>
          <span style={{ color: "#10b981", fontWeight: "bold" }}>Services</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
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
        </motion.p>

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
      </div>
    </div>

    {/* Tool Component Renderer */}
    <div style={{ padding: "0 1rem", maxWidth: "1200px", margin: "0 auto" }}>
      {activeTool === "quiz" && <StudyQuiz />}
      {activeTool === "Callback" && <Contact_Page />}
      {activeTool === "country" && <CountryComparison />}
      {activeTool === "gpa" && <Gpa_calci />}
    </div>

    <Footer />
  </div>
);

};

const gradientButtonStyle: React.CSSProperties = {
  padding: "0.5rem 1.5rem",
  background: "linear-gradient(to right, rgb(36, 36, 37),rgb(63, 102, 208))",
  color: "white",
  border: "none",
  borderRadius: 6,
  fontSize: "1rem",
  cursor: "pointer",
};

export default Tools;

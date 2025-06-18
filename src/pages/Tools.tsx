import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactPage from "../pages/ContactPage";

const StudyQuiz = () => (
  <div
    style={{
      marginTop: "2rem",
      background: "#fff",
      padding: "2rem",
      borderRadius: 12,
    }}
  >
    <h2>Study Quiz</h2>
    <p>
      Coming soon: A quiz to guide your ideal study destination based on
      preferences and background.
    </p>
  </div>
);

const CountryComparison = () => (
  <div
    style={{
      marginTop: "2rem",
      background: "#fff",
      padding: "2rem",
      borderRadius: 12,
    }}
  >
    <h2>Country Comparison</h2>
    <p>
      Explore a detailed comparison of top study destinations: USA, UK, Canada,
      Australia and more.
    </p>
  </div>
);

const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [cgpaYears, setCgpaYears] = useState<string[]>([""]);
  const [result, setResult] = useState<{
    avg: string;
    usa: string;
    uk: string;
    canada: string;
    message: string;
  } | null>(null);

  const handleCgpaChange = (index: number, value: string) => {
    const updated = [...cgpaYears];
    updated[index] = value;
    setCgpaYears(updated);
  };

  const addYear = () => setCgpaYears([...cgpaYears, ""]);

  const removeYear = (index: number) => {
    const updated = [...cgpaYears];
    updated.splice(index, 1);
    setCgpaYears(updated);
  };

  const convertYearWiseGPA = () => {
    const numbers = cgpaYears
      .map(Number)
      .filter((n) => !isNaN(n) && n >= 0 && n <= 10);
    if (numbers.length !== cgpaYears.length) {
      setResult({
        avg: "-",
        usa: "-",
        uk: "-",
        canada: "-",
        message: "Please enter valid CGPAs between 0 and 10 for all years.",
      });
      return;
    }

    const avgCgpa = numbers.reduce((acc, val) => acc + val, 0) / numbers.length;
    const usa = (avgCgpa / 10) * 4;
    const uk =
      avgCgpa >= 7.5
        ? "First Class"
        : avgCgpa >= 6.5
        ? "Upper Second Class"
        : avgCgpa >= 5.5
        ? "Lower Second Class"
        : "Third Class";
    const canada = (avgCgpa / 10) * 4.3;

    setResult({
      avg: avgCgpa.toFixed(2),
      usa: usa.toFixed(2),
      uk,
      canada: canada.toFixed(2),
      message: "GPA successfully converted from average CGPA!",
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div
        style={{ fontFamily: "Segoe UI, sans-serif", background: "#f8f9fb" }}
      ></div>

      <Header />

      <div style={{ padding: "5rem", textAlign: "center" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            color: "#2c3e50",
            marginBottom: "1rem",
          }}
        >
          Student Tools and Services
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            color: "#555",
            maxWidth: "600px",
            margin: "0 auto 2rem",
          }}
        >
          Everything you need to plan your study abroad journey
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          <button onClick={() => setActiveTool("gpa")} style={buttonStyle}>
            GPA Calculator
          </button>
          <button
            onClick={() => setActiveTool("quiz")}
            style={{ ...buttonStyle, backgroundColor: "#4caf50" }}
          >
            Study Quiz
          </button>
          <button
            onClick={() => setActiveTool("callback")}
            style={{ ...buttonStyle, backgroundColor: "#f39c12" }}
          >
            Request Callback
          </button>
          <button
            onClick={() => setActiveTool("country")}
            style={{ ...buttonStyle, backgroundColor: "#e74c3c" }}
          >
            Country Comparison
          </button>
        </div>

        {activeTool === "gpa" && (
          <div style={toolBoxStyle}>
            <h2 style={{ marginBottom: "0.5rem", color: "#2c3e50" }}>
              GPA Converter Tool (Year-wise)
            </h2>

            {cgpaYears.map((val, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                  marginBottom: "0.5rem",
                }}
              >
                <input
                  type="number"
                  placeholder={`Year ${index + 1} CGPA`}
                  value={val}
                  onChange={(e) => handleCgpaChange(index, e.target.value)}
                  style={inputStyle}
                />
                {cgpaYears.length > 1 && (
                  <button
                    onClick={() => removeYear(index)}
                    style={{
                      ...buttonStyle,
                      backgroundColor: "#e74c3c",
                      padding: "0.5rem 0.5rem",
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button
              onClick={addYear}
              style={{
                ...buttonStyle,
                backgroundColor: "#27ae60",
                marginBottom: "0.5rem",
              }}
            >
              Add Year
            </button>

            <button
              onClick={convertYearWiseGPA}
              style={{
                ...buttonStyle,
                width: "100%",
                backgroundColor: "#5566aa",
              }}
            >
              Convert GPA
            </button>

            {result && (
              <div style={{ marginTop: "1.5rem", color: "#333" }}>
                <p>
                  <strong>Average CGPA:</strong> {result.avg}
                </p>
                <p>
                  <strong>USA GPA:</strong> {result.usa}
                </p>
                <p>
                  <strong>UK GPA:</strong> {result.uk}
                </p>
                <p>
                  <strong>Canada GPA:</strong> {result.canada}
                </p>
                <p style={{ color: "#4b6cb7", marginTop: "0.5rem" }}>
                  {result.message}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTool === "quiz" && <StudyQuiz />}
        {activeTool === "callback" && <ContactPage />}
        {activeTool === "country" && <CountryComparison />}
      </div>

      <Footer />
    </div>
  );
};

const buttonStyle: React.CSSProperties = {
  padding: "0.75rem 1.5rem",
  backgroundColor: "#5566aa",
  color: "white",
  border: "none",
  borderRadius: 6,
  fontSize: "1rem",
  cursor: "pointer",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem",
  fontSize: "1rem",
  border: "1px solid #ccc",
  borderRadius: 6,
};

const toolBoxStyle: React.CSSProperties = {
  maxWidth: 600,
  margin: "0 auto",
  padding: "2rem",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

export default Tools;

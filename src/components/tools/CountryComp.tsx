import React, { useState } from "react";
import { motion } from "framer-motion";

const countryData = [
  {
    name: "USA",
    flag: "https://flagcdn.com/us.svg",
    tuition: "$20,000–$50,000",
    livingCost: "$1,000–$2,000",
    stayBack: "1–3 years (OPT)",
    language: "English",
    topUniversities: ["MIT", "Harvard", "Stanford"],
  },
  {
    name: "Canada",
    flag: "https://flagcdn.com/ca.svg",
    tuition: "CAD 15,000–35,000",
    livingCost: "CAD 800–1,500",
    stayBack: "3 years (PGWP)",
    language: "English/French",
    topUniversities: ["University of Toronto", "UBC", "McGill"],
  },
  {
    name: "UK",
    flag: "https://flagcdn.com/gb.svg",
    tuition: "£10,000–30,000",
    livingCost: "£800–1,500",
    stayBack: "2 years (PSW)",
    language: "English",
    topUniversities: ["Oxford", "Cambridge", "Imperial College"],
  },
];

const headers = [
  "Country",
  "Tuition Fees",
  "Living Cost (per month)",
  "Stay-back Period",
  "Language",
  "Top Universities",
];

const CountryComparison: React.FC = () => {
  const [selectedCountries] = useState<string[]>(["USA", "Canada", "UK"]);

  const filteredData = countryData.filter((country) =>
    selectedCountries.includes(country.name)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-xl border border-gray-200 shadow-2xl p-6"
      style={{
        background: "linear-gradient(135deg, #ecf0f3, #e3eaf0)",
        overflow: "hidden",
        marginTop: "2rem",
      }}
    >
      <motion.h2
        className="text-center text-3xl font-bold mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          background: "linear-gradient(90deg, #1e3c72, #2a5298)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        🌍 Compare Countries Side by Side
      </motion.h2>

      <div className="overflow-auto border-2 border-blue-200 rounded-lg shadow-inner">
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fdfdfd",
          }}
        >
          <thead>
            <tr
              style={{
                background: "linear-gradient(to right, #2c3e50, #4ca1af)",
                color: "white",
              }}
            >
              {headers.map((header, idx) => (
                <th
                  key={idx}
                  style={{
                    padding: "14px 16px",
                    border: "1px solid #ccc",
                    fontWeight: 600,
                    fontSize: "1rem",
                    textAlign: "left",
                    letterSpacing: "0.5px",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((country, index) => (
              <motion.tr
                key={index}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                style={{
                  backgroundColor: index % 2 === 0 ? "#ffffff" : "#f4f7fb",
                }}
              >
                <td style={tdStyle}>
                  <img
                    src={country.flag}
                    alt={`${country.name} Flag`}
                    style={{
                      width: "24px",
                      marginRight: "8px",
                      verticalAlign: "middle",
                    }}
                  />
                  <span style={{ verticalAlign: "middle" }}>{country.name}</span>
                </td>
                <td style={tdStyle}>{country.tuition}</td>
                <td style={tdStyle}>{country.livingCost}</td>
                <td style={tdStyle}>{country.stayBack}</td>
                <td style={tdStyle}>{country.language}</td>
                <td style={tdStyle}>{country.topUniversities.join(", ")}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

const tdStyle: React.CSSProperties = {
  padding: "14px 16px",
  border: "1px solid #ddd",
  fontSize: "0.95rem",
  color: "#333",
  lineHeight: 1.6,
};

export default CountryComparison;

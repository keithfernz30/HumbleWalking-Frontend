import React, { useState } from "react";
import { motion } from "framer-motion";

const Gpa: React.FC = () => {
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

  const resetForm = () => {
    setCgpaYears([""]);
    setResult(null);
  };

  const convertYearWiseGPA = () => {
    const numbers = cgpaYears.map(Number).filter((n) => !isNaN(n) && n >= 0 && n <= 10);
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
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-2xl mx-auto bg-white text-black p-4 sm:p-6 md:p-8 rounded-xl shadow-lg"
    >
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-blue-700">GPA Converter Tool</h1>

      {cgpaYears.map((val, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="w-full flex flex-col sm:flex-row gap-2 mb-4"
        >
          <div className="w-full">
            <input
              type="number"
              placeholder={`Year ${index + 1} CGPA`}
              value={val}
              onChange={(e) => handleCgpaChange(index, e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          {cgpaYears.length > 1 && (
            <button
              onClick={() => removeYear(index)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded transition-transform hover:scale-105 w-full sm:w-auto"
            >
              Remove
            </button>
          )}
        </motion.div>
      ))}

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center sm:items-stretch">
        <button
          onClick={addYear}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-all hover:scale-105 w-full sm:w-auto"
        >
          Add Year
        </button>

        <button
          onClick={convertYearWiseGPA}
          className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded font-semibold transition-transform hover:scale-105 w-full sm:w-auto"
        >
          Convert GPA
        </button>

        <button
          onClick={resetForm}
          className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded font-semibold transition-transform hover:scale-105 w-full sm:w-auto"
        >
          Reset
        </button>
      </div>

      {result && (
        <motion.div
          className="mt-6 text-gray-800 bg-gray-50 p-4 rounded-md shadow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p><strong>Average CGPA:</strong> {result.avg}</p>
          <p><strong>USA GPA:</strong> {result.usa}</p>
          <p><strong>UK GPA:</strong> {result.uk}</p>
          <p><strong>Canada GPA:</strong> {result.canada}</p>
          <p className="text-blue-600 mt-2 font-medium">{result.message}</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Gpa;

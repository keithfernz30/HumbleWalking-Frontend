import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const NewZealandStudyGuide: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("language");

  const sections: Section[] = [
    {
      id: "language",
      title: "Language Requirements",
      icon: <Globe className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <motion.div
            className="bg-teal-50 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="font-semibold text-teal-800 mb-3">
              IELTS Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Most New Zealand
                universities require IELTS overall score of 6.0 with no band
                below 5.5
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> Auckland,
                Otago, and Victoria require IELTS 6.5 overall with minimum 6.0 in
                each section
              </p>
              <p>
                <span className="font-medium">Note:</span> Some postgraduate
                programs may require higher scores (7.0+)
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-blue-50 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold text-blue-800 mb-3">
              TOEFL Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum TOEFL iBT
                score of 80 with at least 20 in writing
              </p>
              <p>
                <span className="font-medium">Alternative:</span> TOEFL score of
                60 with 18 in writing accepted by some institutions
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-green-800 mb-2">
              English Language Levels
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              <li>
                Level 1: IELTS 6.0 (no band less than 5.5) or TOEFL 80 (20
                writing)
              </li>
              <li>
                Level 2: IELTS 6.5 (no band less than 6.0) or TOEFL 90 (20
                writing)
              </li>
              <li>
                Level 3: IELTS 7.0 (no band less than 6.5) or TOEFL 100 (22
                writing)
              </li>
              <li>Alternative: PTE Academic or Cambridge English accepted</li>
            </ul>
          </motion.div>
        </div>
      ),
    },
    {
      id: "visa",
      title: "Visa Process",
      icon: <FileText className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div
              className="bg-teal-50 p-4 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h4 className="font-semibold text-teal-800 mb-3">
                Short-stay (Under 3 months)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Up to 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Short courses,
                  language programs
                </li>
                <li>
                  <span className="font-medium">Visa Waiver:</span> Available for
                  many countries
                </li>
                <li>
                  <span className="font-medium">Requirements:</span> NZeTA for
                  visa-waiver countries
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-50 p-4 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="font-semibold text-blue-800 mb-3">
                Student Visa
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Full course
                  length
                </li>
                <li>
                  <span className="font-medium">For:</span> Full-time degree
                  programs
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Up to 20
                  hours/week during term
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Yes, for
                  extended study
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-green-800 mb-2">
              Processing Information
            </h4>
            <div className="space-y-2 text-green-700">
              <p>
                <span className="font-medium">Processing Time:</span> 4-6 weeks
                for most applications
              </p>
              <p>
                <span className="font-medium">Cost:</span> NZD 430 (approx.
                USD 260)
              </p>
              <p>
                <span className="font-medium">Requirements:</span> Offer of
                place, financial proof, health insurance
              </p>
            </div>
          </motion.div>
        </div>
      ),
    },
    {
      id: "accommodation",
      title: "Accommodation",
      icon: <Home className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div
              className="bg-teal-50 p-4 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h4 className="font-semibold text-teal-800 mb-3">
                Student Housing
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Cost:</span> NZD 250-450 per
                  week
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Furnished,
                  shared spaces, Wi-Fi
                </li>
                <li>
                  <span className="font-medium">Availability:</span> Apply early
                  through university
                </li>
                <li>
                  <span className="font-medium">Types:</span> Halls, apartments,
                  homestays
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-50 p-4 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="font-semibold text-blue-800 mb-3">
                Private Housing
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Shared Flats:</span> NZD
                  150-300 per week
                </li>
                <li>
                  <span className="font-medium">Studio/1BR:</span> NZD 300-500
                  per week
                </li>
                <li>
                  <span className="font-medium">Utilities:</span> Often excluded
                  (NZD 20-50/week)
                </li>
                <li>
                  <span className="font-medium">Bond:</span> 2-4 weeks rent
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-green-800 mb-2">
              Housing Tips for New Zealand
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              <li>
                Book accommodation early, especially in Auckland and Wellington
              </li>
              <li>
                Consider homestays for cultural immersion and support
              </li>
              <li>
                Use university housing portals or trusted rental platforms
              </li>
              <li>
                Budget for utilities and transport in private rentals
              </li>
            </ul>
          </motion.div>
        </div>
      ),
    },
    {
      id: "immigration",
      title: "Immigration & Work",
      icon: <Users className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <motion.div
            className="bg-teal-50 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="font-semibold text-teal-800 mb-3">
              Post-Study Work Options
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-500 pl-3">
                <h5 className="font-medium text-blue-800">
                  Post-Study Work Visa
                </h5>
                <p className="text-sm text-blue-700">
                  1-3 year visa to seek employment after graduation
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-3">
                <h5 className="font-medium text-green-800">
                  Employer-Assisted Work Visa
                </h5>
                <p className="text-sm text-green-700">
                  Apply with a job offer; pathway to residency
                </p>
              </div>
              <div className="border-l-4 border-teal-500 pl-3">
                <h5 className="font-medium text-teal-800">
                  Skilled Migrant Category
                </h5>
                <p className="text-sm text-teal-700">
                  Points-based system for skilled graduates
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-blue-50 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold text-blue-800 mb-3">
              Permanent Residency Requirements
            </h4>
            <ul className="space-y-2 text-blue-700">
              <li>
                <span className="font-medium">Residency:</span> 2 years on work
                visa
              </li>
              <li>
                <span className="font-medium">Employment:</span> Skilled job
                offer
              </li>
              <li>
                <span className="font-medium">Points:</span> Meet points
                threshold (age, skills, etc.)
              </li>
              <li>
                <span className="font-medium">Character:</span> Good conduct, no
                criminal record
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-green-800 mb-2">
              Student Work Rights
            </h4>
            <p className="text-green-700">
              Student visa holders can work up to 20 hours/week during term and
              full-time during holidays.
            </p>
          </motion.div>
        </div>
      ),
    },
    {
      id: "internship",
      title: "Internship Process",
      icon: <BookOpen className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <motion.div
            className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="font-semibold text-green-800 mb-3">
              Internship Opportunities
            </h4>
            <p className="text-green-700 mb-3">
              New Zealand offers internships in agriculture, technology,
              tourism, and environmental sciences, with strong university-industry
              links.
            </p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                step: "1",
                title: "University Career Services",
                text: "Access internship listings and support through university career centers",
              },
              {
                step: "2",
                title: "Industry Connections",
                text: "Leverage university partnerships for placements in key sectors",
              },
              {
                step: "3",
                title: "Work Authorization",
                text: "Student visa allows internships without additional permits",
              },
              {
                step: "4",
                title: "Popular Sectors",
                text: "Agriculture, IT, tourism, and environmental sciences",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-teal-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                  {item.step}
                </div>
                <div>
                  <h5 className="font-semibold text-gray-800">
                    {item.title}
                  </h5>
                  <p className="text-gray-600 text-sm">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "holidays",
      title: "National Holidays",
      icon: <Calendar className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <motion.div
            className="bg-blue-50 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="font-semibold text-blue-800 mb-3">
              Public Holidays in New Zealand
            </h4>
            <p className="text-blue-700 text-sm mb-4">
              Plan your studies and cultural experiences around New Zealand's
              vibrant holidays.
            </p>
          </motion.div>

          <motion.div
            className="overflow-x-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-teal-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Date
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    English Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Māori Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    date: "1 January",
                    english: "New Year's Day",
                    local: "Rā o te Tau Hou",
                    remarks: "National holiday",
                  },
                  {
                    date: "2 January",
                    english: "Day after New Year's",
                    local: "Rā i muri i te Tau Hou",
                    remarks: "National holiday",
                  },
                  {
                    date: "6 February",
                    english: "Waitangi Day",
                    local: "Te Rā o Waitangi",
                    remarks: "Celebrates Treaty of Waitangi",
                  },
                  {
                    date: "moveable",
                    english: "Good Friday",
                    local: "Rā Paraire Pai",
                    remarks: "Friday before Easter",
                  },
                  {
                    date: "moveable",
                    english: "Easter Monday",
                    local: "Rā Mane o te Aranga",
                    remarks: "Monday after Easter",
                  },
                  {
                    date: "25 April",
                    english: "ANZAC Day",
                    local: "Rā o ANZAC",
                    remarks: "Honors war veterans",
                  },
                  {
                    date: "1st Monday in June",
                    english: "King's Birthday",
                    local: "Rā Whānau o te Kīngi",
                    remarks: "National holiday",
                  },
                  {
                    date: "28 June",
                    english: "Matariki",
                    local: "Matariki",
                    remarks: "Māori New Year",
                  },
                  {
                    date: "4th Monday in October",
                    english: "Labour Day",
                    local: "Rā o ngā Kaimahi",
                    remarks: "Celebrates workers",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "Rā Kirihimete",
                    remarks: "National holiday",
                  },
                  {
                    date: "26 December",
                    english: "Boxing Day",
                    local: "Rā Kēne",
                    remarks: "National holiday",
                  },
                ].map((holiday, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-teal-50/50" : "bg-white"}
                  >
                    <td className="border border-gray-300 px-4 py-2 text-sm">
                      {holiday.date}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm font-medium">
                      {holiday.english}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm italic">
                      {holiday.local}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">
                      {holiday.remarks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Complete Guide to Studying & Working in New Zealand
        </h1>
        <p className="text-gray-600">
          Everything you need to know about language requirements, visas,
          accommodation, and more
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <motion.div
          className="lg:col-span-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-teal-50 rounded-lg p-4 sticky top-6">
            <h3 className="font-semibold text-teal-800 mb-4">
              Quick Navigation
            </h3>
            <nav className="space-y-2">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === section.id
                      ? "bg-teal-500 text-white"
                      : "text-gray-700 hover:bg-teal-100"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {section.icon}
                  <span className="text-sm font-medium">{section.title}</span>
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <AnimatePresence mode="wait">
              {sections.map((section) => (
                <motion.div
                  key={section.id}
                  className={activeSection === section.id ? "block" : "hidden"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <motion.div
                        className="text-teal-500"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {section.icon}
                      </motion.div>
                      <h2 className="text-2xl font-bold text-gray-800">
                        {section.title}
                      </h2>
                    </div>
                  </div>
                  <div className="p-6">{section.content}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-teal-50 rounded-lg p-6">
          <h3 className="font-semibold text-teal-800 mb-2">Important Note</h3>
          <p className="text-gray-600 text-sm">
            Always verify requirements with official university websites and New
            Zealand government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default NewZealandStudyGuide;

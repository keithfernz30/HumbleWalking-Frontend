import React from "react";
import {
  TrendingUp,
  Building2,
  GraduationCap,
  MapPin,
  Users,
  Languages,
} from "lucide-react"; // Adjust if you use a different icon library

// Italy flag colors
const ITALY_GREEN = "#008c45";
const ITALY_WHITE = "#f4f5f0";
const ITALY_RED = "#cd212a";

const sections = [
  {
    id: "economic",
    title: "Economic Environment",
    icon: <TrendingUp className="w-5 h-5" color={ITALY_GREEN} />,
    content: (
      <div className="space-y-6">
        <div style={{ background: "#e6f4ec", borderLeft: `4px solid ${ITALY_GREEN}` }} className="p-6 rounded-lg">
          <h4 style={{ color: ITALY_GREEN }} className="font-semibold mb-4 text-lg">
            GDP & Economic Overview
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="font-medium text-gray-700">GDP</span>
                <span style={{ color: ITALY_GREEN }} className="font-bold">$2.1T USD</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="font-medium text-gray-700">GDP Growth Rate</span>
                <span style={{ color: ITALY_RED }} className="font-bold">+0.9%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="font-medium text-gray-700">GDP per Capita</span>
                <span style={{ color: ITALY_GREEN }} className="font-bold">$35,000</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="font-medium text-gray-700">Inflation Rate</span>
                <span style={{ color: ITALY_RED }} className="font-bold">0.8%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="font-medium text-gray-700">Unemployment</span>
                <span style={{ color: ITALY_RED }} className="font-bold">7.5%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="font-medium text-gray-700">Average Income</span>
                <span style={{ color: ITALY_GREEN }} className="font-bold">€33,000</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: "#f9fafb", borderLeft: `4px solid ${ITALY_RED}` }} className="p-6 rounded-lg">
          <h4 style={{ color: ITALY_RED }} className="font-semibold mb-4 text-lg">Income Distribution</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white rounded-lg">
              <span className="font-medium dark:text-black">Gini Index</span>
              <span style={{ color: ITALY_RED }} className="font-bold">33.4 (Moderate inequality)</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4" style={{ background: "#ffeaea" }}>
                <div className="text-2xl font-bold" style={{ color: ITALY_RED }}>7.0%</div>
                <div className="text-sm" style={{ color: ITALY_RED }}>Top 1%</div>
              </div>
              <div className="text-center p-4" style={{ background: "#e6f4ec" }}>
                <div className="text-2xl font-bold" style={{ color: ITALY_GREEN }}>28.0%</div>
                <div className="text-sm" style={{ color: ITALY_GREEN }}>Top 10%</div>
              </div>
              <div className="text-center p-4" style={{ background: "#f9fafb" }}>
                <div className="text-2xl font-bold text-gray-700">24.0%</div>
                <div className="text-sm text-gray-700">Bottom 50%</div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: "#ffeaea", borderLeft: `4px solid ${ITALY_RED}` }} className="p-6 rounded-lg">
          <h4 style={{ color: ITALY_RED }} className="font-semibold mb-4 text-lg flex items-center space-x-2">
            <Building2 className="w-5 h-5" color={ITALY_RED} />
            <span>Major Industries</span>
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              "Automotive",
              "Fashion",
              "Tourism",
              "Machinery",
              "Food & Wine",
              "Pharmaceuticals",
              "Design",
              "Aerospace",
              "Chemicals",
              "Textiles",
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-white p-3 rounded-lg text-center shadow-sm"
              >
                <span className="text-sm font-medium text-gray-700">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "universities",
    title: "Top Universities",
    icon: <GraduationCap className="w-5 h-5" color={ITALY_GREEN} />,
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div style={{ background: ITALY_GREEN }} className="text-white rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold mb-2">90+</div>
            <p className="text-lg font-semibold">Total Universities</p>
            <p className="text-green-100 mt-1">67 Public + 23 Private</p>
          </div>
          <div style={{ background: ITALY_WHITE, color: ITALY_RED }} className="rounded-2xl p-6 text-center border border-red-200">
            <div className="text-4xl font-bold mb-2">{'1.7M'}</div>
            <p className="text-lg font-semibold">Total Students</p>
            <p className="mt-1" style={{ color: ITALY_GREEN }}>30,000+ International</p>
          </div>
          <div style={{ background: ITALY_RED }} className="text-white rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold mb-2">27th</div>
            <p className="text-lg font-semibold">Global Innovation</p>
            <p className="text-red-100 mt-1">Among 133 economies</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "University of Bologna",
              ranking: "#1 in Italy",
              students: "87,000",
              location: "Bologna",
              specialties: ["Humanities", "Sciences", "Law"],
            },
            {
              name: "Sapienza University of Rome",
              ranking: "Top 150 Global",
              students: "112,000",
              location: "Rome",
              specialties: ["Engineering", "Medicine", "Social Sciences"],
            },
            {
              name: "University of Padua",
              ranking: "Top 250 Global",
              students: "60,000",
              location: "Padua",
              specialties: ["Medicine", "Law", "Engineering"],
            },
            {
              name: "Politecnico di Milano",
              ranking: "Top Technical University",
              students: "45,000",
              location: "Milan",
              specialties: ["Engineering", "Architecture", "Design"],
            },
            {
              name: "University of Milan",
              ranking: "Top 300 Global",
              students: "60,000",
              location: "Milan",
              specialties: ["Sciences", "Law", "Medicine"],
            },
            {
              name: "Scuola Normale Superiore",
              ranking: "Elite Research",
              students: "600",
              location: "Pisa",
              specialties: ["Sciences", "Humanities", "Research"],
            },
          ].map((university, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="mb-4">
                <span style={{ background: ITALY_RED }} className="text-white px-3 py-1 rounded-full text-xs font-bold">
                  {university.ranking}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                {university.name}
              </h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" color={ITALY_GREEN} />
                  <span>{university.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" color={ITALY_RED} />
                  <span>{university.students} students</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Specialties:</h4>
                <div className="flex flex-wrap gap-2">
                  {university.specialties.map((specialty, i) => (
                    <span
                      key={i}
                      style={{ background: "#e6f4ec", color: ITALY_GREEN }}
                      className="px-2 py-1 rounded-full text-xs"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "language",
    title: "Language Requirements",
    icon: <Languages className="w-5 h-5" color={ITALY_GREEN} />,
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div style={{ background: "#e6f4ec", border: `1px solid ${ITALY_GREEN}` }} className="p-6 rounded-lg">
            <div className="flex items-center space-x-3 mb-4">
              <div style={{ background: ITALY_GREEN }} className="p-3 rounded-xl">
                <span className="text-2xl text-white">🇮🇹</span>
              </div>
              <h4 style={{ color: ITALY_GREEN }} className="font-semibold text-lg">
                Italian Programs
              </h4>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg">
                <h5 style={{ color: ITALY_GREEN }} className="font-bold mb-2">
                  CILS/CELI Test Required
                </h5>
                <p className="text-gray-700 text-sm mb-3">
                  Certification of Italian as a Foreign Language
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="dark:text-black">Undergraduate:</span>
                    <span className="font-bold dark:text-black">B2 Level</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="dark:text-black">Graduate:</span>
                    <span className="font-bold dark:text-black">C1 Level</span>
                  </div>
                </div>
              </div>
              <div className="p-4" style={{ background: "#ffeaea" }}>
                <h5 style={{ color: ITALY_RED }} className="font-bold mb-2">
                  Alternative Options
                </h5>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Previous education in Italian</li>
                  <li>• University language courses</li>
                  <li>• Preparatory programs available</li>
                </ul>
              </div>
            </div>
          </div>
          <div style={{ background: "#f9fafb", border: `1px solid ${ITALY_RED}` }} className="p-6 rounded-lg">
            <div className="flex items-center space-x-3 mb-4">
              <div style={{ background: ITALY_RED }} className="p-3 rounded-xl">
                <span className="text-2xl text-white">🇬🇧</span>
              </div>
              <h4 style={{ color: ITALY_RED }} className="font-semibold text-lg">
                English Programs
              </h4>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg">
                <h5 style={{ color: ITALY_RED }} className="font-bold mb-2">
                  IELTS Requirements
                </h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="dark:text-black">Overall Score:</span>
                    <span className="font-bold dark:text-black">6.0-6.5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="dark:text-black">Each Section:</span>
                    <span className="font-bold dark:text-black">5.5-6.0</span>
                  </div>
                </div>
              </div>
              <div className="p-4" style={{ background: "#e6f4ec" }}>
                <h5 style={{ color: ITALY_GREEN }} className="font-bold mb-2">
                  TOEFL Requirements
                </h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="dark:text-black">iBT Score:</span>
                    <span className="font-bold dark:text-black">80-90</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="dark:text-black">Each Section:</span>
                    <span className="font-bold dark:text-black">20+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: `linear-gradient(90deg, ${ITALY_GREEN} 0%,  ${ITALY_RED} 100%)` }} className="rounded-2xl p-8">
          <h4 className="text-2xl font-bold mb-6 text-center text-white drop-shadow">
            Why Learn Italian?
          </h4>
          <div className="grid md:grid-cols-3 gap-6 text-white">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">85M+</div>
              <p>Italian speakers worldwide</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1</div>
              <p>Country with Italian as official language</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">UNESCO</div>
              <p>Most UNESCO sites globally</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "visa",
    title: "Visa Process",
    icon: <Building2 className="w-5 h-5" color={ITALY_GREEN} />,
    content: (
      <div className="space-y-6">
        <div style={{ background: "#e6f4ec", borderLeft: `4px solid ${ITALY_GREEN}` }} className="p-6 rounded-lg">
          <h4 style={{ color: ITALY_GREEN }} className="font-semibold mb-4 text-lg">
            Italian Student Visa (Type D)
          </h4>
          <ul className="list-disc pl-6 text-gray-800 space-y-2">
            <li>
              <strong>Success Rate:</strong> 80-85% for Indian students (2024)
            </li>
            <li>
              <strong>Processing Time:</strong> 4-8 weeks
            </li>
            <li>
              <strong>Key Documents:</strong> Admission letter, proof of funds, health insurance, accommodation proof, passport
            </li>
            <li>
              <strong>Work Rights:</strong> 20 hours/week during term, full-time during holidays
            </li>
          </ul>
        </div>
        <div style={{ background: "#ffeaea", borderLeft: `4px solid ${ITALY_RED}` }} className="p-6 rounded-lg">
          <h4 style={{ color: ITALY_RED }} className="font-semibold mb-4 text-lg">
            Tips for a Successful Application
          </h4>
          <ul className="list-disc pl-6 text-gray-800 space-y-2">
            <li>Apply early (at least 3 months before course start)</li>
            <li>Ensure all documents are translated to Italian or English</li>
            <li>Show clear proof of accommodation and funds</li>
            <li>Prepare for a possible consulate interview</li>
          </ul>
        </div>
      </div>
    ),
  },
];

const ItalyStudyGuide = () => {
  const [activeSection, setActiveSection] = React.useState(sections[0].id);

  return (
    <div style={{ background: ITALY_WHITE }} className="max-w-6xl mx-auto py-8 px-4 bg-white dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-8 text-center" style={{ color: ITALY_GREEN }}>
        <span className="text-gray-900 dark:text-black">Study in Italy: 2024 Guide</span>
      </h1>
      <div className="flex gap-8">
        {/* Sidebar Navigation */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 sticky top-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Quick Navigation</h3>
          <nav className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white dark:bg-blue-500"
                    : "text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800"
                }`}
              >
                {section.icon}
                <span className="text-sm font-medium">{section.title}</span>
              </button>
            ))}
          </nav>
        </div>
        {/* Content Area */}
        <main className="flex-1 bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 min-h-[500px]">
          {sections.find((section) => section.id === activeSection)?.content}
        </main>
      </div>
    </div>
  );
};

export default ItalyStudyGuide;

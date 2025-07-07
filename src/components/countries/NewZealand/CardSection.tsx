import React, { useState } from "react";
import {
  Calendar,
  Home,
  FileText,
  Globe,
  Users,
  
} from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const NewZealandStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("language");

  const sections: Section[] = [
    {
      id: "language",
      title: "Language Requirements",
      icon: <Globe className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              IELTS Requirements
            </h4>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p>
                <span className="font-medium">Undergraduate:</span> Minimum overall
                IELTS band score of 6.0 (no band less than 5.5)
              </p>
              <p>
                <span className="font-medium">Postgraduate:</span> Minimum 6.5 overall
                (no band less than 6.0)
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> University of Auckland and University of Otago may require 7.0 for some programs
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              TOEFL Requirements
            </h4>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p>
                <span className="font-medium">Undergraduate:</span> Minimum TOEFL
                score of 80 (internet-based)
              </p>
              <p>
                <span className="font-medium">Postgraduate:</span> Minimum 90 (internet-based)
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-400 dark:border-blue-600">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Alternative Proof of English Proficiency
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
              <li>Pearson Test of English (PTE) Academic</li>
              <li>Cambridge English: Advanced (CAE) or Proficiency (CPE)</li>
              <li>NZQA-approved English language assessments</li>
              <li>Previous education in English-medium institutions</li>
            </ul>
          </div>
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
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Student Visa (Fee Paying)
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Duration:</span> Covers study period + additional time
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Up to 20 hours/week during term, full-time in holidays
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Post-study Work Visa
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Duration:</span> 1-3 years depending on qualification
                </li>
                <li>
                  <span className="font-medium">Requirements:</span> NZQA Level 4 or higher qualification
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Full-time work in any job
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border-l-4 border-yellow-400 dark:border-yellow-600">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
              Processing Information
            </h4>
            <div className="space-y-2 text-yellow-700 dark:text-yellow-300">
              <p>
                <span className="font-medium">Processing Time:</span> 20-25 working days
              </p>
              <p>
                <span className="font-medium">Cost:</span> NZD $430 (2023 rate)
              </p>
              <p>
                <span className="font-medium">Funds Required:</span> NZD $20,000/year for living costs
              </p>
            </div>
          </div>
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
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                University Halls
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Cost:</span> NZD $200-$400/week
                </li>
                <li>
                  <span className="font-medium">Types:</span> Catered or self-catered options
                </li>
                <li>
                  <span className="font-medium">Booking:</span> Apply through university accommodation services
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Private Rentals
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Cost:</span> NZD $150-$350/week (shared)
                </li>
                <li>
                  <span className="font-medium">Deposit:</span> Typically 2-4 weeks rent
                </li>
                <li>
                  <span className="font-medium">Platforms:</span> TradeMe, Flatmates, university noticeboards
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-400 dark:border-green-600">
            <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
              Key Considerations
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
              <li>Start searching at least 2-3 months before semester starts</li>
              <li>University accommodation often includes utilities and internet</li>
              <li>Check for "flatting" culture (shared housing common in NZ)</li>
              <li>Consider proximity to campus and public transport options</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "immigration",
      title: "Immigration & Work",
      icon: <Users className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              Work Opportunities
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-orange-400 dark:border-orange-600 pl-3">
                <h5 className="font-medium text-orange-800 dark:text-orange-200">
                  Student Work Rights
                </h5>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  Up to 20 hours/week during term, full-time during scheduled breaks
                </p>
              </div>
              <div className="border-l-4 border-blue-400 dark:border-blue-600 pl-3">
                <h5 className="font-medium text-blue-800 dark:text-blue-200">
                  Post-Study Work Visa
                </h5>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  1-3 years depending on qualification level and where you studied
                </p>
              </div>
              <div className="border-l-4 border-green-400 dark:border-green-600 pl-3">
                <h5 className="font-medium text-green-800 dark:text-green-200">
                  Skilled Migrant Category
                </h5>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Points-based system for permanent residency after gaining work experience
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
              Permanent Residency Pathways
            </h4>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>
                <span className="font-medium">Skilled Migrant:</span> Points-based system considering age, qualifications, work experience
              </li>
              <li>
                <span className="font-medium">Work to Residence:</span> After 2 years on Accredited Employer Work Visa
              </li>
              <li>
                <span className="font-medium">Green List:</span> Fast track for occupations in high demand
              </li>
            </ul>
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
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
              Public Holidays in New Zealand
            </h4>
            <p className="text-blue-700 dark:text-blue-300 text-sm mb-4">
              Understanding national holidays helps with planning your studies and work schedule.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300 dark:border-gray-700">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                    Date
                  </th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                    English Name
                  </th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                    Local Name
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    date: "1 January",
                    english: "New Year's Day",
                    local: "New Year's Day",
                  },
                  {
                    date: "2 January",
                    english: "Day after New Year's Day",
                    local: "Day after New Year's Day",
                  },
                  {
                    date: "6 February",
                    english: "Waitangi Day",
                    local: "Waitangi Day",
                  },
                  {
                    date: "moveable",
                    english: "Good Friday",
                    local: "Good Friday",
                  },
                  {
                    date: "moveable",
                    english: "Easter Monday",
                    local: "Easter Monday",
                  },
                  {
                    date: "25 April",
                    english: "ANZAC Day",
                    local: "ANZAC Day",
                  },
                  {
                    date: "First Monday in June",
                    english: "King's Birthday",
                    local: "King's Birthday",
                  },
                  {
                    date: "Fourth Monday in October",
                    english: "Labour Day",
                    local: "Labour Day",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "Christmas Day",
                  },
                  {
                    date: "26 December",
                    english: "Boxing Day",
                    local: "Boxing Day",
                  },
                  {
                    date: "Regional Anniversary Days",
                    english: "Varies by region",
                    local: "Regional Anniversary Days",
                  },
                ].map((holiday, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800/50" : "bg-white dark:bg-gray-800"}
                  >
                    <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm">
                      {holiday.date}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm font-medium">
                      {holiday.english}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm font-italic">
                      {holiday.local}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Complete Guide to Studying & Working in New Zealand
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Everything you need to know about language requirements, visas,
          accommodation, and more in New Zealand
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sticky top-6">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Quick Navigation
            </h3>
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === section.id
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {section.icon}
                  <span className="text-sm font-medium">{section.title}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
            {sections.map((section) => (
              <div
                key={section.id}
                className={activeSection === section.id ? "block" : "hidden"}
              >
                <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-orange-500 dark:text-orange-400">{section.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                      {section.title}
                    </h2>
                  </div>
                </div>
                <div className="p-6">{section.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Important Note</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Always verify requirements with official university websites and
            New Zealand government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewZealandStudyGuide;

import React, { useState } from "react";
import {
  Calendar,
  Home,
  FileText,
  Globe,
  Users,
  BookOpen,
} from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const NetherlandsStudyGuide = () => {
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
                <span className="font-medium">General:</span> Minimum overall
                IELTS band score of 6.0-6.5 for most programs
              </p>
              <p>
                <span className="font-medium">Section-wise:</span> Minimums
                around 5.5-6.0 in each section
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> University of Amsterdam and Delft University require 6.5-7.0
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              TOEFL Requirements
            </h4>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p>
                <span className="font-medium">General:</span> Minimum TOEFL
                score of 80-90 for most programs
              </p>
              <p>
                <span className="font-medium">Section Requirements:</span> Some
                universities specify minimum of 20 in each section
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-400 dark:border-blue-600">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Alternative Proof of English Proficiency
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
              <li>Cambridge English: Advanced (CAE) or Proficiency (CPE)</li>
              <li>Dutch secondary school diploma (VWO)</li>
              <li>International Baccalaureate (IB) diploma</li>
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
                Short-stay Visa (Schengen)
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Duration:</span> Under 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Short courses or exchange programs
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Residence Permit (VVR)
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Duration:</span> For entire study period
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> 16 hours/week or full-time June-August
                </li>
                <li>
                  <span className="font-medium">Requirement:</span> Must register with local municipality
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
                <span className="font-medium">Processing Time:</span> 4-8 weeks
              </p>
              <p>
                <span className="font-medium">Cost:</span> €192 (2023 rate)
              </p>
              <p>
                <span className="font-medium">Note:</span> Requires health insurance and proof of funds (€11,000/year)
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
                Student Housing
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Cost:</span> €400-€800/month
                </li>
                <li>
                  <span className="font-medium">Types:</span> Student hotels, shared apartments, studios
                </li>
                <li>
                  <span className="font-medium">Booking:</span> Apply early through DUWO or other housing corporations
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Private Rentals
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Cost:</span> €600-€1,200/month
                </li>
                <li>
                  <span className="font-medium">Deposit:</span> Typically 1-3 months rent
                </li>
                <li>
                  <span className="font-medium">Platforms:</span> Kamernet, Pararius, Funda
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-400 dark:border-green-600">
            <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
              Key Considerations
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
              <li>Start searching at least 3-4 months before arrival</li>
              <li>University housing is limited and prioritized for international students</li>
              <li>Beware of housing scams - never pay without contract</li>
              <li>Consider proximity to campus and public transport</li>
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
              Post-Study Work Options
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-orange-400 dark:border-orange-600 pl-3">
                <h5 className="font-medium text-orange-800 dark:text-orange-200">
                  Orientation Year Visa
                </h5>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  1-year visa allowing graduates to seek employment without restrictions
                </p>
              </div>
              <div className="border-l-4 border-blue-400 dark:border-blue-600 pl-3">
                <h5 className="font-medium text-blue-800 dark:text-blue-200">
                  Highly Skilled Migrant Visa
                </h5>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  For graduates who find employment meeting salary requirements
                </p>
              </div>
              <div className="border-l-4 border-green-400 dark:border-green-600 pl-3">
                <h5 className="font-medium text-green-800 dark:text-green-200">
                  EU Blue Card
                </h5>
                <p className="text-sm text-green-700 dark:text-green-300">
                  For highly qualified employment with minimum salary requirements
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
              Permanent Residency
            </h4>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>
                <span className="font-medium">Residency:</span> 5 continuous years
              </li>
              <li>
                <span className="font-medium">Integration:</span> Pass civic integration exam
              </li>
              <li>
                <span className="font-medium">Income:</span> Stable and sufficient income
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
              Public Holidays in Netherlands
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
                    local: "Nieuwjaarsdag",
                  },
                  {
                    date: "moveable",
                    english: "Good Friday",
                    local: "Goede Vrijdag",
                  },
                  {
                    date: "moveable",
                    english: "Easter Sunday",
                    local: "Eerste Paasdag",
                  },
                  {
                    date: "moveable",
                    english: "Easter Monday",
                    local: "Tweede Paasdag",
                  },
                  {
                    date: "27 April",
                    english: "King's Day",
                    local: "Koningsdag",
                  },
                  {
                    date: "5 May",
                    english: "Liberation Day",
                    local: "Bevrijdingsdag",
                  },
                  {
                    date: "moveable",
                    english: "Ascension Day",
                    local: "Hemelvaartsdag",
                  },
                  {
                    date: "moveable",
                    english: "Whit Sunday",
                    local: "Eerste Pinksterdag",
                  },
                  {
                    date: "moveable",
                    english: "Whit Monday",
                    local: "Tweede Pinksterdag",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "Eerste Kerstdag",
                  },
                  {
                    date: "26 December",
                    english: "Boxing Day",
                    local: "Tweede Kerstdag",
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
          Complete Guide to Studying & Working in Netherlands
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Everything you need to know about language requirements, visas,
          accommodation, and more in the Netherlands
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
            Dutch government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NetherlandsStudyGuide;

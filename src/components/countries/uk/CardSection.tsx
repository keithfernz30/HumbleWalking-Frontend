import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const UKStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("language");

  const sections: Section[] = [
    {
      id: "language",
      title: "Language Requirements",
      icon: <Globe className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-white">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              IELTS Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">Undergraduate:</span> Generally
                IELTS 6.0-6.5 overall with minimum 5.5 in each component
              </p>
              <p>
                <span className="font-medium">Postgraduate:</span> Usually IELTS
                6.5-7.0 overall with minimum 6.0 in each component
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> Oxford,
                Cambridge, Imperial may require IELTS 7.0-7.5 overall
              </p>
              <p>
                <span className="font-medium">UKVI IELTS:</span> Required for
                Student visa applications
              </p>
            </div>
          </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
                <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
              Alternative English Tests
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">TOEFL iBT:</span> 80-100 depending
                on university and course level
              </p>
              <p>
                <span className="font-medium">PTE Academic:</span> 59-69 overall
                score typically required
              </p>
              <p>
                <span className="font-medium">Cambridge English:</span> C1
                Advanced or C2 Proficiency certificates
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-2">
              CEFR Level Requirements
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
              <li>
                <span className="font-medium">Degree level or above:</span> CEFR
                Level B2 equivalent
              </li>
              <li>
                <span className="font-medium">Below degree level:</span> CEFR
                Level B1 equivalent
              </li>
              <li>
                Higher Education Providers can assess English level internally
              </li>
              <li>Some nationalities are exempt from English requirements</li>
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
          <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
            <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Student Visa (General)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> 6+ months
                  courses
                </li>
                <li>
                  <span className="font-medium">Age:</span> 16+ years old
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> 20
                  hours/week during term
                </li>
                <li>
                  <span className="font-medium">Cost:</span> £490 application
                  fee
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
                <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Standard Visitor Visa
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Up to 6 months
                </li>
                <li>
                  <span className="font-medium">For:</span> Short courses, study
                  visits
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> None
                </li>
                <li>
                  <span className="font-medium">Cost:</span> £115 application
                  fee
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <h4 className="font-semibold text-yellow-800 mb-2">
              Processing & Requirements
            </h4>
            <div className="space-y-2 text-yellow-700">
              <p>
                <span className="font-medium">Processing Time:</span> 3 weeks
                (outside UK), 8 weeks (inside UK)
              </p>
              <p>
                <span className="font-medium">Health Surcharge:</span> £776 per
                year (access to NHS)
              </p>
              <p>
                <span className="font-medium">Financial Requirements:</span>
                Proof of funds for fees and living costs
              </p>
              <p>
                <span className="font-medium">TB Test:</span> Required for some
                countries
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
          <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg border border-white">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                University Halls
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Cost:</span> £80-200 per week
                  depending on location
                </li>
                <li>
                  <span className="font-medium">London:</span> £150-300 per week
                </li>
                <li>
                  <span className="font-medium">Includes:</span> Utilities,
                  internet, sometimes meals
                </li>
                <li>
                  <span className="font-medium">Types:</span> En-suite, shared
                  bathroom, catered/self-catered
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
              <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Private Housing
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Shared House:</span> £60-150 per
                  week outside London
                </li>
                <li>
                  <span className="font-medium">London Shared:</span> £120-250
                  per week
                </li>
                <li>
                  <span className="font-medium">Studio/1BR:</span> £150-400+ per
                  week
                </li>
                <li>
                  <span className="font-medium">Extras:</span> Council tax, TV
                  license, utilities
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
              Housing Tips for UK
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              <li>
                Apply for university accommodation as soon as you accept your
                offer
              </li>
              <li>
                London housing is significantly more expensive than other UK
                cities
              </li>
              <li>
                Consider proximity to campus and transport links when choosing
                location
              </li>
              <li>
                Budget for deposits (usually 1-6 weeks rent) and agency fees
              </li>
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
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">
              Graduate Visa (Post-Study Work)
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-400 pl-3">
                <h5 className="font-medium text-blue-800">
                  Graduate Route Visa
                </h5>
                <p className="text-sm text-blue-700">
                  2 years for Bachelor's/Master's graduates, 3 years for PhD
                  graduates
                </p>
              </div>
              <div className="border-l-4 border-purple-400 pl-3">
                <h5 className="font-medium text-purple-800">Eligibility</h5>
                <p className="text-sm text-purple-700">
                  Must have completed eligible course at approved UK institution
                  with Student visa
                </p>
              </div>
              <div className="border-l-4 border-green-400 pl-3">
                <h5 className="font-medium text-green-800">Work Rights</h5>
                <p className="text-sm text-green-700">
                  Unrestricted work rights - any job, any employer, any hours
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">
              Skilled Worker Visa (Long-term)
            </h4>
            <ul className="space-y-2 text-blue-700">
              <li>
                <span className="font-medium">Requirements:</span> Job offer
                from licensed sponsor
              </li>
              <li>
                <span className="font-medium">Salary:</span> Generally £30,960
                minimum (varies by role)
              </li>
              <li>
                <span className="font-medium">Duration:</span> Up to 5 years,
                renewable
              </li>
              <li>
                <span className="font-medium">Settlement:</span> Can lead to
                permanent residence after 5 years
              </li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
            <h4 className="font-semibold text-red-800 mb-2">
              Student Work Restrictions
            </h4>
            <p className="text-red-700">
              Student visa holders can work maximum 20 hours per week during
              term time, full-time during holidays. Some restrictions on certain
              job types.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "internship",
      title: "Internship Process",
      icon: <BookOpen className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-3">
              UK Internship Opportunities
            </h4>
            <p className="text-green-700 mb-3">
              The UK offers excellent internship opportunities across various
              sectors including finance, technology, media, and healthcare.
              London is a major global financial center with many multinational
              companies.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Work Authorization
                </h5>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Student visa allows internships within 20-hour weekly limit
                  during studies
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  University Support
                </h5>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Most UK universities have dedicated careers services and
                  industry partnerships
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">Popular Sectors</h5>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Finance (London), tech, consulting, media, engineering, and
                  research opportunities
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Application Process
                </h5>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Apply through university job boards, company websites, or
                  recruitment agencies
                </p>
              </div>
            </div>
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
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">
              Public Holidays in the UK
            </h4>
            <p className="text-blue-700 text-sm mb-4">
              Bank holidays vary slightly between England, Scotland, Wales, and
              Northern Ireland. Here are the main holidays observed across the
              UK.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Date
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Holiday Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Countries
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
                    name: "New Year's Day",
                    countries: "UK-wide",
                    remarks: "National holiday",
                  },
                  {
                    date: "2 January",
                    name: "New Year Holiday",
                    countries: "Scotland only",
                    remarks: "Additional Scottish holiday",
                  },
                  {
                    date: "17 March",
                    name: "St. Patrick's Day",
                    countries: "Northern Ireland",
                    remarks: "Bank holiday in NI",
                  },
                  {
                    date: "moveable",
                    name: "Good Friday",
                    countries: "UK-wide",
                    remarks: "Friday before Easter",
                  },
                  {
                    date: "moveable",
                    name: "Easter Monday",
                    countries: "England, Wales, NI",
                    remarks: "Not in Scotland",
                  },
                  {
                    date: "First Monday in May",
                    name: "Early May Bank Holiday",
                    countries: "UK-wide",
                    remarks: "May Day",
                  },
                  {
                    date: "Last Monday in May",
                    name: "Spring Bank Holiday",
                    countries: "UK-wide",
                    remarks: "Late May bank holiday",
                  },
                  {
                    date: "12 July",
                    name: "Battle of the Boyne",
                    countries: "Northern Ireland",
                    remarks: "Orangemen's Day",
                  },
                  {
                    date: "First Monday in August",
                    name: "Summer Bank Holiday",
                    countries: "Scotland",
                    remarks: "Scottish summer holiday",
                  },
                  {
                    date: "Last Monday in August",
                    name: "Summer Bank Holiday",
                    countries: "England, Wales, NI",
                    remarks: "Late summer break",
                  },
                  {
                    date: "30 November",
                    name: "St. Andrew's Day",
                    countries: "Scotland",
                    remarks: "Scottish patron saint",
                  },
                  {
                    date: "25 December",
                    name: "Christmas Day",
                    countries: "UK-wide",
                    remarks: "National holiday",
                  },
                  {
                    date: "26 December",
                    name: "Boxing Day",
                    countries: "UK-wide",
                    remarks: "Day after Christmas",
                  },
                ].map((holiday, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="border border-gray-300 px-4 py-2 text-sm dark:bg-gray-800">
                      {holiday.date}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm font-medium dark:bg-gray-800">
                      {holiday.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm font-italic dark:bg-gray-800">
                      {holiday.countries}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm text-black-600 dark:bg-gray-800 dark:text-white-300">
                      {holiday.remarks}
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
          Complete Guide to Studying & Working in the United Kingdom
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Everything you need to know about language requirements, visas,
          accommodation, and more
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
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
                      ? "bg-blue-500 text-white"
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

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
            {sections.map((section) => (
              <div
                key={section.id}
                className={activeSection === section.id ? "block" : "hidden"}
              >
                <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-blue-500">{section.icon}</div>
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
        <div className="bg-gray-50 rounded-lg p-6 dark:bg-gray-800">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Important Note</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Always verify requirements with official university websites and UK
            government sources, as policies and requirements can change. This
            guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UKStudyGuide;

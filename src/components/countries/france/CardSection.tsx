import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const FranceStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("language");

  const sections: Section[] = [
    {
      id: "language",
      title: "Language Requirements",
      icon: <Globe className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
 jai_dev
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              IELTS Requirements
            </h4>
            <div className="space-y-2">
              <p className="text-gray-700 dark:text-white">

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              IELTS Requirements
            </h4>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p>
 master
                <span className="font-medium">General:</span> Minimum overall
                IELTS band score of 6.5 is common, with some universities
                requiring 7.0 or higher
              </p>
              <p className="text-gray-700 dark:text-white">
                <span className="font-medium">Section-wise:</span> Minimums
                around 6.0 in each section (Listening, Reading, Writing,
                Speaking)
              </p>
              <p className="text-gray-700 dark:text-white">
                <span className="font-medium">Top Universities:</span> HEC Paris
                and INSEAD require IELTS scores between 6.5 and 7.0
              </p>
            </div>
          </div>

 jai_dev
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              TOEFL Requirements
            </h4>
            <div className="space-y-2">
              <p className="text-gray-700 dark:text-white">

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              TOEFL Requirements
            </h4>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p>
 master
                <span className="font-medium">General:</span> Minimum TOEFL
                score of 80, but scores in the 90-100 range are more typical for
                higher-ranked universities
              </p>
              <p className="text-gray-700 dark:text-white">
                <span className="font-medium">Section Requirements:</span> Some
                universities specify minimum of 22 in each section of TOEFL iBT
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-400 dark:border-blue-600">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Alternative Proof of English Proficiency
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
              <li>
                Medium of Instruction (MOI) Certificate from previous
                institution
              </li>
              <li>PTE (Pearson English Test) scores</li>
              <li>Duolingo English Test scores</li>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Short-stay Visa (Schengen)
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Duration:</span> Under 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Short courses or
                  training
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> None
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> No
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Long-stay Visa (VLS-TS)
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Duration:</span> 6+ months
                </li>
                <li>
                  <span className="font-medium">For:</span> Full degree programs
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Up to 964
                  hours/year (20 hours/week)
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Yes, can
                  extend to match program duration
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
                <span className="font-medium">Processing Time:</span> 10-12
                weeks on average
              </p>
              <p>
                <span className="font-medium">Cost:</span> Varies by visa type
                and nationality
              </p>
              <p>
                <span className="font-medium">Note:</span> Applications are
                time-consuming, plan accordingly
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                On-Campus (CROUS)
              </h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Cost:</span> Subsidized rates,
                  may be more expensive than shared flats
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Furniture,
                  internet, sometimes utilities included
                </li>
                <li>
                  <span className="font-medium">Availability:</span> Limited,
                  requires student status
                </li>
                <li>
                  <span className="font-medium">Lease:</span> Aligned with
                  academic calendar
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Off-Campus</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Shared Flats:</span> Cheaper
                  option, shared utilities
                </li>
                <li>
                  <span className="font-medium">Individual Rentals:</span> More
                  expensive, full responsibility
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Tenant
                  responsible for utilities, internet, furniture
                </li>
                <li>
                  <span className="font-medium">Lease:</span> Standard
                  agreements, minimum one year
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-400 dark:border-green-600">
            <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
              Key Considerations
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
              <li>
                Budget carefully - on-campus may include amenities, off-campus
                requires separate budgeting
              </li>
              <li>Consider proximity to campus and commuting costs</li>
              <li>
                On-campus ideal for socializing, off-campus offers more privacy
              </li>
              <li>Read all lease terms carefully before signing</li>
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
              Post-Study Work Visa Options
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-400 dark:border-blue-600 pl-3">
                <h5 className="font-medium text-blue-800 dark:text-blue-200">
                  Autorisation Provisoire de Séjour (APS)
                </h5>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  12-month visa allowing international students to seek
                  employment after graduation
                </p>
              </div>
              <div className="border-l-4 border-purple-400 dark:border-purple-600 pl-3">
                <h5 className="font-medium text-purple-800 dark:text-purple-200">Talent Passport</h5>
                <p className="text-sm text-purple-700  dark:text-purple-300">
                  Designed for high-skilled individuals and graduates
                </p>
              </div>
              <div className="border-l-4 border-green-400 dark:border-green-600 pl-3">
                <h5 className="font-medium text-green-800 dark:text-green-200">
                  European Blue Card
                </h5>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Pathway for highly skilled workers, including international
                  graduates
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
              Permanent Residency (PR) Requirements
            </h4>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>
                <span className="font-medium">Residency:</span> Continuous
                5-year residence in France
              </li>
              <li>
                <span className="font-medium">Employment:</span> Stable job and
                income
              </li>
              <li>
                <span className="font-medium">Work Permit:</span> Valid
                throughout the 5-year period
              </li>
              <li>
                <span className="font-medium">Integration:</span> French
                proficiency and civic understanding
              </li>
            </ul>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border-l-4 border-red-400 dark:border-red-600">
            <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
              Work Hour Restrictions
            </h4>
            <p className="text-red-700 dark:text-red-300">
              Maximum 10 hours per day and 48 hours per week according to French
              labor law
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
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-400 dark:border-green-600">
            <h4 className="font-semibold text-green-800 dark:text-green-200  mb-3">
              Convention de Stage Process
            </h4>
            <p className="text-green-700 dark:text-green-300 mb-3">
              Once you've been offered an internship, you'll need to finalize
              your Convention de Stage. The agreement must be signed by you,
              your school, and the company before you can start working.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Confirm the Details
                </h5>
                <p className="text-gray-600 dark:text-white text-sm">
                  Make sure the start date, duration, and payment terms are all
                  clear
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Talk to Your School
                </h5>
                <p className="text-gray-600  dark:text-white text-sm">
                  They'll provide the Convention de Stage and help you fill it
                  out
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Follow French Law
                </h5>
                <p className="text-gray-600 dark:text-white text-sm">
                  If your internship is longer than two months, you should get
                  paid
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Get the Signatures
                </h5>
                <p className="text-gray-600 dark:text-white text-sm">
                  You, your school, and the company all need to sign the
                  Convention de Stage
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
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
              Public Holidays in France
            </h4>
            <p className="text-blue-700 dark:text-blue-300 text-sm mb-4">
              Understanding national holidays helps with planning your studies
              and work schedule.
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
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    date: "1 January",
                    english: "New Year's Day",
                    local: "Jour de l'An",
                    remarks: "",
                  },
                  {
                    date: "moveable",
                    english: "Good Friday",
                    local: "Vendredi Saint",
                    remarks: "Alsace and Moselle only",
                  },
                  {
                    date: "moveable",
                    english: "Easter Monday",
                    local: "Lundi de Pâques",
                    remarks: "Monday after Easter Sunday",
                  },
                  {
                    date: "1 May",
                    english: "Labour Day",
                    local: "Fête du Travail",
                    remarks: "",
                  },
                  {
                    date: "8 May",
                    english: "Victory Day",
                    local: "Victoire 1945",
                    remarks: "End of WWII hostilities in Europe",
                  },
                  {
                    date: "moveable",
                    english: "Ascension Day",
                    local: "Ascension",
                    remarks: "39 days after Easter Sunday",
                  },
                  {
                    date: "moveable",
                    english: "Whit Monday",
                    local: "Lundi de Pentecôte",
                    remarks: "Observed only in some businesses",
                  },
                  {
                    date: "14 July",
                    english: "National Day",
                    local: "Fête Nationale Française",
                    remarks: "French National Day",
                  },
                  {
                    date: "15 August",
                    english: "Assumption Day",
                    local: "Assomption",
                    remarks: "",
                  },
                  {
                    date: "1 November",
                    english: "All Saints' Day",
                    local: "Toussaint",
                    remarks: "",
                  },
                  {
                    date: "11 November",
                    english: "Armistice Day",
                    local: "Armistice 1918",
                    remarks: "End of World War I",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "Noël",
                    remarks: "Shops, restaurants closed by law",
                  },
                  {
                    date: "26 December",
                    english: "Saint Stephen's Day",
                    local: "Saint Etienne",
                    remarks: "Alsace and Moselle only",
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
                    <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm text-gray-600">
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
 jai_dev
    <div className="container mx-auto px-4 py-8 sm:py-12 bg-white dark:bg-gray-900">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-8 sm:mb-12 leading-tight">
        Your Comprehensive <span className="text-blue-600">France</span> Study Guide
      </h1>
      <p className="text-gray-600 text-center mb-8">
        Everything you need to know about language requirements, visas,
        accommodation, and more
      </p>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation Sidebar */}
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

    <div className="max-w-6xl mx-auto p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Complete Guide to Studying & Working in France
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Everything you need to know about language requirements, visas,
          accommodation, and more
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-1/4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 lg:sticky lg:top-6">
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
 master
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-3/4">
          <div className="bg-white  dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
            {sections.map((section) => (
              <div
                key={section.id}
                className={activeSection === section.id ? "block" : "hidden"}
              >
                <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4">
                  <div className="flex items-center space-x-3">
 jai_dev
                    <div className="text-blue-500">{section.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">

                    <div className="text-blue-500 dark:text-blue-400">{section.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
 master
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
 jai_dev
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
 master
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Important Note</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Always verify requirements with official university websites and
            French government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FranceStudyGuide;

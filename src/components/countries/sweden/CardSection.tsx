import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const SwedenStudyGuide = () => {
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
                <span className="font-medium">General:</span> Most Swedish
                universities require IELTS overall score of 6.5 with no band
                below 5.5
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> KTH,
                Lund, and Uppsala typically require IELTS 6.5 overall with
                minimum 5.5 in each section
              </p>
              <p>
                <span className="font-medium">Note:</span> Some programs may
                require higher scores (7.0+) for competitive fields
              </p>
            </div>
          </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
                <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
              TOEFL Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum TOEFL iBT
                score of 90 with at least 20 in written test
              </p>
              <p>
                <span className="font-medium">Alternative:</span> TOEFL score of
                72 with 17 in written test accepted by some universities
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-2">
              Swedish Language Levels
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
              <li>
                English 5: IELTS 5.5 (no band less than 5.0) or TOEFL 72 (17
                writing)
              </li>
              <li>
                English 6: IELTS 6.5 (no band less than 5.5) or TOEFL 90 (20
                writing)
              </li>
              <li>
                English 7: IELTS 7.0 (no band less than 6.0) or TOEFL 100 (20
                writing)
              </li>
              <li>
                Alternative: PTE Academic, Cambridge English certificates
                accepted
              </li>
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
                Short-stay (Under 3 months)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Up to 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Short courses,
                  summer programs
                </li>
                <li>
                  <span className="font-medium">EU/EEA:</span> No visa required
                </li>
                <li>
                  <span className="font-medium">Non-EU:</span> Standard visitor
                  rules apply
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
              <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Long-stay Residence Permit
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> 3+ months
                </li>
                <li>
                  <span className="font-medium">For:</span> Full degree programs
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Unlimited
                  work hours for students
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Yes, can
                  extend for full program duration
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <h4 className="font-semibold text-yellow-800 mb-2">
              Processing Information
            </h4>
            <div className="space-y-2 text-yellow-700">
              <p>
                <span className="font-medium">Processing Time:</span> 2-4 weeks
                for most applications
              </p>
              <p>
                <span className="font-medium">Cost:</span> SEK 1,000 (approx.
                $95)
              </p>
              <p>
                <span className="font-medium">Requirements:</span> Admission
                letter, financial proof, health insurance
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
                Student Housing
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Cost:</span> SEK 3,000-7,000 per
                  month (€270-630)
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Furnished,
                  shared kitchen, laundry
                </li>
                <li>
                  <span className="font-medium">Availability:</span> Limited,
                  apply early through university
                </li>
                <li>
                  <span className="font-medium">Types:</span> Corridors, small
                  apartments, studio flats
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
              <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Private Housing
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Shared Apartments:</span> SEK
                  4,000-8,000 per month
                </li>
                <li>
                  <span className="font-medium">Studio/1BR:</span> SEK
                  8,000-15,000 per month
                </li>
                <li>
                  <span className="font-medium">Utilities:</span> Often included
                  in rent (heating, water)
                </li>
                <li>
                  <span className="font-medium">Deposit:</span> Usually 1-2
                  months rent required
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
              Housing Tips for Sweden
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              <li>
                Apply for student housing immediately after acceptance - high
                demand
              </li>
              <li>
                Consider locations outside city centers for more affordable
                options
              </li>
              <li>
                Use university housing services and legitimate rental websites
              </li>
              <li>
                Budget for winter clothing and heating costs if not included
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
              Post-Study Work Options
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-400 pl-3">
                <h5 className="font-medium text-blue-800">
                  Job Seeker Residence Permit
                </h5>
                <p className="text-sm text-blue-700">
                  6-month extension to search for employment after graduation
                  from Swedish university
                </p>
              </div>
              <div className="border-l-4 border-purple-400 pl-3">
                <h5 className="font-medium text-purple-800">
                  Work Permit Application
                </h5>
                <p className="text-sm text-purple-700">
                  Can apply for work permit once job offer is secured - employer
                  sponsors application
                </p>
              </div>
              <div className="border-l-4 border-green-400 pl-3">
                <h5 className="font-medium text-green-800">
                  EU Blue Card Option
                </h5>
                <p className="text-sm text-green-700">
                  For highly skilled graduates - provides pathway to long-term
                  residence
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">
              Permanent Residency Requirements
            </h4>
            <ul className="space-y-2 text-blue-700">
              <li>
                <span className="font-medium">Residency:</span> Continuous
                5-year residence in Sweden
              </li>
              <li>
                <span className="font-medium">Employment:</span> Stable
                employment and income
              </li>
              <li>
                <span className="font-medium">Integration:</span> Basic Swedish
                language skills recommended
              </li>
              <li>
                <span className="font-medium">Character:</span> Good conduct and
                no serious criminal record
              </li>
            </ul>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
              Student Work Rights
            </h4>
            <p className="text-green-700">
              Students with residence permits can work unlimited hours without
              additional permits. EU/EEA students have full work rights.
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
              Internship Opportunities
            </h4>
            <p className="text-green-700 mb-3">
              Sweden offers excellent internship opportunities, especially in
              technology, innovation, and sustainability sectors. Most
              universities have strong industry connections.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  University Career Services
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Contact your university's career center for internship
                  listings and application support
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Industry Partnerships
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Many Swedish companies partner with universities for student
                  placements and thesis projects
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Work Authorization
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Student residence permit allows internships without additional
                  permits
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Popular Sectors
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Tech, engineering, sustainability, healthcare, and design are
                  major internship areas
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
              Public Holidays in Sweden
            </h4>
            <p className="text-blue-700 text-sm mb-4">
              Understanding Swedish holidays helps with planning studies and
              enjoying cultural celebrations.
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
                    English Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">
                    Swedish Name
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
                    local: "Nyårsdagen",
                    remarks: "National holiday",
                  },
                  {
                    date: "6 January",
                    english: "Epiphany",
                    local: "Trettondedag jul",
                    remarks: "End of Christmas season",
                  },
                  {
                    date: "moveable",
                    english: "Good Friday",
                    local: "Långfredagen",
                    remarks: "Friday before Easter",
                  },
                  {
                    date: "moveable",
                    english: "Easter Monday",
                    local: "Annandag påsk",
                    remarks: "Monday after Easter",
                  },
                  {
                    date: "1 May",
                    english: "Labour Day",
                    local: "Första maj",
                    remarks: "International Workers' Day",
                  },
                  {
                    date: "moveable",
                    english: "Ascension Day",
                    local: "Kristi himmelsfärdsdag",
                    remarks: "39 days after Easter",
                  },
                  {
                    date: "6 June",
                    english: "National Day",
                    local: "Sveriges nationaldag",
                    remarks: "Sweden's National Day",
                  },
                  {
                    date: "moveable",
                    english: "Whit Monday",
                    local: "Annandag pingst",
                    remarks: "50 days after Easter",
                  },
                  {
                    date: "3rd Friday in June",
                    english: "Midsummer Eve",
                    local: "Midsommarafton",
                    remarks: "Major Swedish celebration",
                  },
                  {
                    date: "1st Saturday in November",
                    english: "All Saints' Day",
                    local: "Alla helgons dag",
                    remarks: "Remembrance day",
                  },
                  {
                    date: "24 December",
                    english: "Christmas Eve",
                    local: "Julafton",
                    remarks: "Main Christmas celebration",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "Juldagen",
                    remarks: "National holiday",
                  },
                  {
                    date: "26 December",
                    english: "Boxing Day",
                    local: "Annandag jul",
                    remarks: "Second day of Christmas",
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
                      {holiday.english}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm font-italic dark:bg-gray-800">
                      {holiday.local}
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
          Complete Guide to Studying & Working in Sweden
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
            Always verify requirements with official university websites and
            Swedish government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SwedenStudyGuide;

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

const FranceStudyGuide = () => {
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
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum overall IELTS band score of 6.0–6.5 is common, 
                      with some top universities requiring 7.0 or higher.
              </p>
              <p>
                <span className="font-medium">Section-wise:</span> Minimums
                around 6.0 in each section (Listening, Reading, Writing,
                Speaking)
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> Top South Korean universities generally require an 
                  IELTS score between 5.5 and 7.0, with Seoul National University having the highest requirement.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              TOEFL Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum TOEFL iBT score of 80 is common, but scores in the 90–100 range are more typical 
                  for top-ranked universities.
              </p>
              <p>
                <span className="font-medium">Section Requirements:</span> Some universities require minimum scores of 20–22 in each section
                 (Reading, Listening, Speaking, Writing), especially for graduate programs.
              </p>
            </div>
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
                Short-stay Visa (C-3)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Under 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Language courses, exchange programs, conferences, or short-term study.
                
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
                Long-stay Visa (D-2)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> 6+ months
                </li>
                <li>
                  <span className="font-medium">For:</span> Full degree programs
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Up to 20 hours/week (part-time) during semesters; 
                  full-time during vacations with approval.
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Yes, can
                  extend to match program duration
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
                <span className="font-medium">Processing Time:</span> 3-6
                weeks on average
              </p>
              <p>
                <span className="font-medium">Cost:</span> Varies by visa type
                and nationality
              </p>
              <p>
                <span className="font-medium">Note:</span> Apply 2–3 months in advance. ARC registration required within 90 days. Health insurance is mandatory.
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
            <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                On-Campus (DORMITORIES)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Cost:</span> ₩300,000–800,000/month
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Furnished room, internet, utilities included, shared bathrooms, common areas, sometimes meal plan
                </li>
                <li>
                  <span className="font-medium">Availability:</span> Limited,
                  priority for full-degree students
                </li>
                <li>
                  <span className="font-medium">Lease:</span> Aligned with
                  academic calendar
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Off-Campus</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Shared Flats/Goshiwon:</span> Cheaper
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
                  agreements, typically 6–12 months, deposits required
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
              Key Considerations
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              <li>
                Budget carefully - on-campus may include amenities, off-campus
                requires separate budgeting
              </li>
              <li>Consider proximity to campus and commuting costs</li>
              <li>
                On-campus ideal for socializing, off-campus offers more privacy and flexibility
              </li>
              <li>Read all lease terms and deposit requirements carefully before signing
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
              Post-Study Work Visa Options
            </h4>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-400 pl-3">
                <h5 className="font-medium text-blue-800">
                  Job-Seeking Visa (D-10)
                </h5>
                <p className="text-sm text-blue-700">
                  6-month visa (extendable up to 2 years) allowing graduates to seek employment or internships
                </p>
              </div>
              <div className="border-l-4 border-purple-400 pl-3">
                <h5 className="font-medium text-purple-800">E-Series Work Visas (E-1 to E-7)</h5>
                <p className="text-sm text-purple-700">
                  Full-time professional work visa granted after securing a job offer with employer sponsorship
                </p>
              </div>
              
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">
              Permanent Residency (PR) Requirements
            </h4>
            <ul className="space-y-2 text-blue-700">
              <li>
                <span className="font-medium">Residency:</span> Continuous
                5-year residence in Korea
              </li>
              <li>
                <span className="font-medium">Employment:</span> Stable job and
                income
              </li>
              <li>
                <span className="font-medium">Work Permit:</span> Valid visa status during the entire 5-year period
              </li>
              <li>
                <span className="font-medium">Integration:</span> Korean language proficiency, good civic record, and financial stability
              </li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
            <h4 className="font-semibold text-red-800 mb-2">
              Work Hour Restrictions
            </h4>
            <p className="text-red-700">
              Maximum 20 hours per week during semesters; full-time allowed during vacation (with prior approval)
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
              Internship Agreement Process
            </h4>
            <p className="text-green-700 mb-3">
             Once you've secured an internship offer, you’ll need to complete an internship agreement. 
             This agreement must be approved by you, your university, and the host company before you can begin the internship.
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
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Make sure the start date, duration, role, and payment terms (paid or unpaid) are clearly defined.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Talk to Your University
                </h5>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Your university will help provide the internship agreement and assist with applying for any necessary approvals
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Follow Korean Regualtions
                </h5>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  For paid internships, immigration approval is required. 
                  Unpaid or for-credit internships through your university generally do not need separate approval.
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
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  You, your university, and the company must all sign the internship agreement before you begin.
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
              Public Holidays in South Korea
            </h4>
            <p className="text-blue-700 text-sm mb-4">
              Knowing these will help you plan your academic schedule and travels during your studies.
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
                    Local Name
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
                    local: "신정 (Sinjeong)",
                    remarks: "Gregorian new year",
                  },
                  {
                    date: "27–30 January",
                    english: "Korean New Year (Seollal)",
                    local: "설날 (Seollal)",
                    remarks: "Lunar New Year holiday period",
                  },
                  {
                    date: "1 March",
                    english: "Independence Movement Day",
                    local: "3·1절 (Samil-jeol)",
                    remarks: "Commemorates 1919 independence movement",
                  },
                  {
                    date: "5 May",
                    english: "Children’s Day",
                    local: "어린이날 (Eorininal)",
                    remarks: "Celebrates children; often paired with Buddha’s Day",
                  },
                  {
                    date: "May Vary",
                    english: "Buddha’s Birthday",
                    local: "부처님 오신 날",
                    remarks: "Traditional festival, temple lanterns",
                  },
                  {
                    date: "6 June",
                    english: "Memorial Day",
                    local: "현충일 (Hyeonchung-il)",
                    remarks: "Honors war and military sacrifices",
                  },
                  {
                    date: "15 August",
                    english: "Liberation Day",
                    local: "광복절 (Gwangbokjeol)",
                    remarks: "Liberation from Japanese rule in 1945",
                  },
                  {
                    date: "3 October",
                    english: "National Foundation Day",
                    local: "개천절 (Gaecheonjeol)",
                    remarks: "Celebrates founding of the first Korean state",
                  },
                  {
                    date: "5-7 October",
                    english: "Chuseok & Surrounding Holidays",
                    local: "추석 (Chuseok)",
                    remarks: "Major harvest festival",
                  },
                  {
                    date: "9 October",
                    english: "Hangeul Proclamation Day",
                    local: "한글날 (Hangeulnal)",
                    remarks: "Celebrates the invention of the Korean alphabet",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "성탄절 (Seongtanjeol)",
                    remarks: "Western holiday; widely observed",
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
          Complete Guide to Studying & Working in South Korea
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
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Important Note</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Always verify requirements with official university websites and
            South Korea government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FranceStudyGuide;

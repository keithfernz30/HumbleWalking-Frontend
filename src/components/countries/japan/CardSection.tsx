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

const JapanStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("language");

  const sections: Section[] = [
    {
      id: "language",
      title: "Language Requirements",
      icon: <Globe className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
 jai_dev
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              Japanese-Taught Programs
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">

            <h4 className="font-semibold text-gray-800  dark:text-white mb-3">
              Japanese-Taught Programs
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
 master
              Programs taught in Japanese require applicants to clear the <span className="font-medium">JLPT</span> (Japanese Language Proficiency Test), typically N1 or N2 level.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
              English-Taught Programs
            </h4>
 jai_dev
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">

            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
 master
              <li><span className="font-medium">TOEFL iBT:</span> Minimum score of 80+</li>
              <li><span className="font-medium">IELTS:</span> Minimum band score of 6.0+</li>
            </ul>
          </div>

 jai_dev
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
              Language Support
            </h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300">

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-400 dark:border-blue-600">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Language Support
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
 master
              <li>Japanese language courses available for international students</li>
              <li>English-taught degree programs at many universities</li>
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
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Certificate of Eligibility (COE)</h4>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                <li><span className="font-medium">Step 1:</span> University applies on your behalf</li>
                <li><span className="font-medium">Processing Time:</span> 1–3 months</li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Student Visa Application</h4>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                <li><span className="font-medium">Step 2:</span> Apply at Japanese Embassy with COE</li>
                <li><span className="font-medium">Processing Time:</span> 5–10 working days</li>
              </ul>
            </div>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border-l-4 border-yellow-400 dark:border-yellow-600">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Visa Types</h4>
            <p className="text-yellow-700 dark:text-yellow-300">
              <span className="font-medium">College Student Visa:</span> 4-1-6 Category <br />
              <span className="font-medium">Pre-College Student Visa:</span> For Japanese language schools
            </p>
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
      {/* On-Campus and Off-Campus Sections */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Dormitories */}
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
            University Dormitories
          </h4>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Cost:</span> $300–600 USD/month
            </li>
            <li>
              <span className="font-medium">Facilities:</span> Basic furniture,
              utilities may be included
            </li>
            <li>
              <span className="font-medium">Proximity:</span> Located near or
              inside campus
            </li>
            <li>
              <span className="font-medium">Eligibility:</span> Often offered to
              first-year international students
            </li>
          </ul>
        </div>

        {/* Off-Campus Options */}
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Off-Campus</h4>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Shared Apartments:</span> $400–800
              USD/month, shared kitchen and bath
            </li>
            <li>
              <span className="font-medium">Private Apartments:</span> $800–1500
              USD/month, may require key money
            </li>
            <li>
              <span className="font-medium">Guesthouses:</span> $500–900
              USD/month, communal spaces and events
            </li>
            <li>
              <span className="font-medium">Responsibility:</span> Tenant
              responsible for bills, internet, contracts
            </li>
          </ul>
        </div>
      </div>

      {/* Key Considerations Section */}
      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-400 dark:border-green-600">
        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
          Key Considerations
        </h4>
        <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
          <li>Compare pricing and location across types</li>
          <li>
            Dormitories are cheaper but limited in availability; apply early
          </li>
          <li>
            Private apartments may require key money and guarantors
          </li>
          <li>
            Guesthouses are ideal for short-term, flexible stays with community
          </li>
        </ul>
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
      {/* Highlight Box */}
      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-400 dark:border-green-600">
        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">
          Japan Internship Process
        </h4>
        <p className="text-green-700 dark:text-green-300 mb-2">
          In Japan, internships are available in various formats — short-term,
          long-term, paid, or unpaid. While not always mandatory, they offer
          valuable exposure to Japan's unique corporate culture and can
          strengthen job placement chances post-study.
        </p>
        <p className="text-green-700 dark:text-green-300">
          Internships are often coordinated through university career offices,
          faculty recommendations, or dedicated programs by companies like Sony,
          Panasonic, and SoftBank.
        </p>
      </div>

      {/* Step-wise Process */}
      <div className="space-y-4">
        {/* Step 1 */}
        <div className="flex items-start space-x-3">
          <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
            1
          </div>
          <div>
            <h5 className="font-semibold text-gray-800 dark:text-white">
              Start Early & Research
            </h5>
            <p className="text-gray-600  dark:text-white text-sm">
              Many internships have early deadlines. Explore your university
              portal, corporate internship pages, or platforms like Hello
              Intern Japan.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex items-start space-x-3">
          <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
            2
          </div>
          <div>
            <h5 className="font-semibold text-gray-800 dark:text-white">
              Prepare Application Materials
            </h5>
            <p className="text-gray-600 dark:text-white text-sm">
              Japanese-style resume (Rirekisho), cover letter, and possibly
              university recommendation letter are commonly required.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex items-start space-x-3">
          <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
            3
          </div>
          <div>
            <h5 className="font-semibold text-gray-800 dark:text-white">
              Visa & Documentation
            </h5>
            <p className="text-gray-600 dark:text-white text-sm">
              You may need to notify your university or apply for permission if
              the internship exceeds allowed hours on a student visa.
            </p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="flex items-start space-x-3">
          <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
            4
          </div>
          <div>
            <h5 className="font-semibold text-gray-800 dark:text-white">
              Understand the Workplace Culture
            </h5>
            <p className="text-gray-600 dark:text-white text-sm">
              Punctuality, hierarchy, and etiquette are key in Japanese
              workplaces. Attend orientation sessions if offered.
            </p>
          </div>
        </div>
      </div>
    </div>
  ),
},

    {
      id: "healthcare",
      title: "Healthcare System",
      icon: <Users className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">National Health Insurance</h4>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li><span className="font-medium">Mandatory:</span> ~$200 USD/year</li>
              <li><span className="font-medium">Coverage:</span> 70% of medical expenses</li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-400 dark:border-blue-600">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">University Health Services</h4>
            <p className="text-blue-700 dark:text-blue-300 text-sm">
              On-campus health centers available; English-speaking doctors in major cities.
            </p>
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
        <h4 className="font-semibold text-blue-800 dark:text-blue-200  mb-3">
          Public Holidays in Japan
        </h4>
        <p className="text-blue-700 dark:text-blue-300 text-sm mb-4">
          Knowing Japan’s public holidays helps with planning your travel,
          academic schedule, and cultural experiences.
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
                english: "New Year’s Day",
                local: "元日 (Ganjitsu)",
                remarks: "Start of the new year",
              },
              {
                date: "2nd Monday of January",
                english: "Coming of Age Day",
                local: "成人の日 (Seijin no Hi)",
                remarks: "Celebrates turning 20",
              },
              {
                date: "11 February",
                english: "National Foundation Day",
                local: "建国記念の日 (Kenkoku Kinen no Hi)",
                remarks: "Founding of the nation",
              },
              {
                date: "29 April",
                english: "Showa Day",
                local: "昭和の日 (Shōwa no Hi)",
                remarks: "Part of Golden Week",
              },
              {
                date: "3 May",
                english: "Constitution Memorial Day",
                local: "憲法記念日 (Kenpō Kinenbi)",
                remarks: "Part of Golden Week",
              },
              {
                date: "4 May",
                english: "Greenery Day",
                local: "みどりの日 (Midori no Hi)",
                remarks: "Part of Golden Week",
              },
              {
                date: "5 May",
                english: "Children’s Day",
                local: "こどもの日 (Kodomo no Hi)",
                remarks: "Part of Golden Week",
              },
              {
                date: "3rd Monday of July",
                english: "Marine Day",
                local: "海の日 (Umi no Hi)",
                remarks: "Celebrate the ocean",
              },
              {
                date: "11 August",
                english: "Mountain Day",
                local: "山の日 (Yama no Hi)",
                remarks: "Appreciate Japan’s mountains",
              },
              {
                date: "3rd Monday of September",
                english: "Respect for the Aged Day",
                local: "敬老の日 (Keirō no Hi)",
                remarks: "Honors the elderly",
              },
              {
                date: "23 September",
                english: "Autumn Equinox",
                local: "秋分の日 (Shūbun no Hi)",
                remarks: "Seasonal change celebration",
              },
              {
                date: "3rd Monday of October",
                english: "Sports Day",
                local: "スポーツの日 (Supōtsu no Hi)",
                remarks: "Promotes health & sports",
              },
              {
                date: "3 November",
                english: "Culture Day",
                local: "文化の日 (Bunka no Hi)",
                remarks: "Promotes culture & arts",
              },
              {
                date: "23 November",
                english: "Labor Thanksgiving Day",
                local: "勤労感謝の日 (Kinrō Kansha no Hi)",
                remarks: "Thanks for labor & production",
              },
              {
                date: "23 February",
                english: "Emperor’s Birthday",
                local: "天皇誕生日 (Tennō Tanjōbi)",
                remarks: "Birthday of current emperor",
              },
            ].map((holiday, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800/50" : "bg-white dark:bg-gray-800"}
              >
                <td className="border border-gray-300 dark:border-gray-700  px-4 py-2 text-sm">
                  {holiday.date}
                </td>
                <td className="border border-gray-300 dark:border-gray-700  px-4 py-2 text-sm font-medium">
                  {holiday.english}
                </td>
                <td className="border border-gray-300 dark:border-gray-700  px-4 py-2 text-sm font-italic">
                  {holiday.local}
                </td>
                <td className="border border-gray-300 dark:border-gray-700  px-4 py-2 text-sm text-gray-600">
                  {holiday.remarks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ),
}

  ];

  return (
 jai_dev
    <div className="container mx-auto px-4 py-8 sm:py-12 bg-white dark:bg-gray-900">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-8 sm:mb-12 leading-tight">
        Your Comprehensive <span className="text-indigo-600">Japan</span> Study Guide
      </h1>
      <p className="text-gray-600 text-center dark:text-gray-400">
        Everything you need to know about language, visas, housing, health & more
      </p>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 sticky top-6">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Quick Navigation</h3>

    <div className="max-w-6xl mx-auto p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white  mb-2">
          Complete Guide to Studying & Living in Japan
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Everything you need to know about language, visas, housing, health & more
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sticky top-6">
            <h3 className="font-semibold text-gray-800 dark:text-white  mb-4">Quick Navigation</h3>
 master
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === section.id
 jai_dev
                      ? "bg-blue-600 text-white dark:bg-blue-500"
                      : "text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800"

                      ? "bg-blue-500 text-white"
                      : "text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
 master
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
                    <div className="text-blue-500 dark:text-orange-400">{section.icon}</div>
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
 jai_dev
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
 master
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Important Note</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Always verify requirements with official university websites and the Japanese Embassy. This guide provides general information from current sources.
          </p>
        </div>
      </div>
    </div>
  );
};

export default JapanStudyGuide;

import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const IrelandStudyGuide = () => {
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
                <span className="font-medium">General:</span> Minimum overall
                IELTS band score of 6.5 is common, with some universities
                requiring 7.0 or higher
              </p>
              <p>
                <span className="font-medium">Section-wise:</span>Minimums
                around 6.0 in each section (Listening, Reading, Writing,
                Speaking)
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> Trinity
                College Dublin, UCD, and NUI Galway typically require IELTS
                scores between 6.5 and 7.0
              </p>
            </div>
          </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
                <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
              TOEFL Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum TOEFL
                score of 80, but scores in the 90–100 range are more typical for
                higher-ranked universities
              </p>
              <p>
                <span className="font-medium">Section Requirements:</span> Some
                universities require at least 20–22 in each TOEFL iBT section
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-2">
              Alternative Proof of English Proficiency
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
              <li>
                Medium of Instruction (MOI) letter from previous academic
                institution
              </li>
              <li>Pearson PTE Academic scores</li>
              <li>
                Duolingo English Test scores accepted by many Irish institutions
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
                Short-stay Visa (C Study Visa)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Under 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Language courses or
                  programs under 3 months
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> None
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> No
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
                <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Long-stay Visa (D Study Visa)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Over 3 months
                </li>
                <li>
                  <span className="font-medium">For:</span> Full-time academic
                  programs
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> 20
                  hours/week during term; 40 hours/week during holidays
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Yes, through
                  online IRP renewal
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-3 text-yellow-700 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <p>
              <span className="font-medium">Processing Time:</span> Varies by
              country; apply at least 8–12 weeks in advance
            </p>
            <p>
              <span className="font-medium">Cost:</span> €60 (single-entry),
              €100 (multiple-entry)
            </p>
            <p>
              <span className="font-medium">Note:</span> Online renewal
              available if less than 12 weeks remain on permit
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
          <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg border border-white">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                On-Campus Accommodation
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Cost:</span> Can be high; often
                  paid per semester
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Private room,
                  shared kitchen/living/bathroom
                </li>
                <li>
                  <span className="font-medium">Availability:</span> Limited;
                  early application required
                </li>
                <li>
                  <span className="font-medium">Lease:</span> Typically 9-month
                  terms; utilities may or may not be included
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg border border-white">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Off-Campus</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Shared Flats:</span> Popular and
                  cost-effective
                </li>
                <li>
                  <span className="font-medium">Individual Rentals:</span>{" "}
                  Expensive; typically marketed as premium student housing
                </li>
                <li>
                  <span className="font-medium">Facilities:</span> Varies; often
                  excludes utilities and internet
                </li>
                <li>
                  <span className="font-medium">Lease:</span> Standard
                  agreements; 9–12 months typical
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
              Key Considerations
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              <li>On-campus is convenient but competitive and costly</li>
              <li>Check if heating and utilities are included</li>
              <li>Digs/homestays offer meals and immersion in Irish life</li>
              <li>
                Landlord must be notified at least 30 days before moving out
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
                  Third Level Graduate Scheme
                </h5>
                <p className="text-sm text-blue-700">
                  12-month stay back option for non-EEA graduates holding a
                  Level 8 or 9 degree from an Irish institution
                </p>
              </div>
              <div className="border-l-4 border-purple-400 pl-3">
                <h5 className="font-medium text-purple-800">
                  Critical Skills Employment Permit
                </h5>
                <p className="text-sm text-purple-700">
                  For high-demand sectors such as IT, pharma, and engineering;
                  fast-tracks eligibility for PR
                </p>
              </div>
              <div className="border-l-4 border-green-400 pl-3">
                <h5 className="font-medium text-green-800">
                  General Employment Permit
                </h5>
                <p className="text-sm text-green-700">
                  Open to broader sectors; requires job offer with a minimum
                  annual salary and Labour Market Needs Test
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-3">
              Permanent Residency (PR) Requirements
            </h4>
            <ul className="space-y-2 text-blue-700">
              <li>
                <span className="font-medium">Residency:</span> At least 5 years
                of legal residency in Ireland
              </li>
              <li>
                <span className="font-medium">Employment:</span> Must hold valid
                employment permit (e.g. Critical Skills)
              </li>
              <li>
                <span className="font-medium">Work Permit:</span> Must have held
                valid permit continuously for 60 months
              </li>
              <li>
                <span className="font-medium">Renewal:</span> PR must be renewed
                every 5 years
              </li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
            <h4 className="font-semibold text-red-800 mb-2">
              Work Hour Restrictions
            </h4>
            <p className="text-red-700">
              Students on a valid D visa can work up to 20 hours/week during
              term and 40 hours/week during holidays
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
              Internship Process
            </h4>
            <p className="text-green-700 mb-3">
              Ireland offers diverse internship and co-op programs via major
              firms like KPMG, Grant Thornton, Boston Scientific, and Johnson &
              Johnson. Most require direct application and may be integrated
              with university placements.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 ">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white ">
                  Confirm the Details
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Ensure the internship aligns with your program and visa
                  conditions (e.g. unpaid vs. paid)
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Inform Your University
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Notify your university to ensure academic credit or formal
                  recognition if required
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Know Your Rights
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Paid internships are common and should comply with Irish
                  labour laws regarding pay and working hours
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                  Get Confirmation
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Secure a formal offer letter or internship contract from the
                  host company
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
              <h4 className="font-semibold text-blue-800 mb-2">
                In-Demand Job Sectors
              </h4>
              <ul className="list-disc list-inside space-y-1 text-blue-700">
                <li>
                  Information Technology (Software, Cybersecurity, Data Science)
                </li>
                <li>Healthcare and Biotechnology</li>
                <li>Finance and Accounting</li>
                <li>Engineering and Construction</li>
                <li>Renewable Energy and Sustainability</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
              <h4 className="font-semibold text-green-800 mb-2">
                Employment & Industry Links
              </h4>
              <ul className="list-disc list-inside space-y-1 text-green-700">
                <li>
                  80% of international graduates find employment within 9 months
                  of graduation
                </li>
                <li>
                  Popular internship providers include KPMG, Grant Thornton,
                  Johnson & Johnson, and Boston Scientific
                </li>
                <li>
                  UCD and University of Limerick actively collaborate with
                  industries
                </li>
                <li>
                  Science Foundation Ireland fosters academia-industry
                  innovation partnerships
                </li>
              </ul>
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
              Public Holidays in Ireland
            </h4>
            <p className="text-blue-700 text-sm mb-4">
              Understanding national holidays helps with planning your studies
              and work schedule.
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
                    local: "Lá Caille",
                    remarks: "",
                  },
                  {
                    date: "17 March",
                    english: "St. Patrick's Day",
                    local: "Lá Fhéile Pádraig",
                    remarks:
                      "National holiday celebrating Ireland's patron saint",
                  },
                  {
                    date: "Moveable",
                    english: "Good Friday",
                    local: "Aoine an Chéasta",
                    remarks:
                      "Not an official public holiday but many businesses close",
                  },
                  {
                    date: "Moveable",
                    english: "Easter Monday",
                    local: "Luan Cásca",
                    remarks: "Monday after Easter Sunday",
                  },
                  {
                    date: "1 May",
                    english: "Labour Day",
                    local: "Lá an Lucht Oibre",
                    remarks: "",
                  },
                  {
                    date: "First Monday in June",
                    english: "June Bank Holiday",
                    local: "Lá Saoire i mí Meithimh",
                    remarks: "",
                  },
                  {
                    date: "First Monday in August",
                    english: "August Bank Holiday",
                    local: "Lá Saoire i mí Lúnasa",
                    remarks: "",
                  },
                  {
                    date: "Last Monday in October",
                    english: "October Bank Holiday",
                    local: "Lá Saoire i mí Dheireadh Fómhair",
                    remarks: "Also associated with Halloween",
                  },
                  {
                    date: "25 December",
                    english: "Christmas Day",
                    local: "Lá Nollag",
                    remarks: "Shops and services closed",
                  },
                  {
                    date: "26 December",
                    english: "St. Stephen's Day",
                    local: "Lá Fhéile Stiofáin",
                    remarks: "Also called Boxing Day",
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
          Complete Guide to Studying & Working in Ireland
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Everything you need to know about language requirements, visas,
          accommodation, and more
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sticky top-6 ">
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
            Irish government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};
export default IrelandStudyGuide;

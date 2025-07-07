import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const AustraliaStudyGuide = () => {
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
                <span className="font-medium">General:</span> Most Australian universities
                 require an overall IELTS band score of 6.5. Some programs, 
                 especially in education or health, may require higher scores.
                </p>
                <p>
                <span className="font-medium">Section-wise:</span> A minimum of 6.0 in 
                each section (Listening, Reading, Writing, Speaking) is typically expected.
                 Professional courses may require 6.5 or higher in individual sections.
                </p>
                <p>
                <span className="font-medium">Top Universities:</span> Institutions such as
                 the University of Melbourne, ANU, and University of Sydney often
                  require an overall score of 7.0 or above, with no band less than 6.5.
                </p>
            </div>
            </div>



            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                    TOEFL Requirements
                </h4>
                <div className="space-y-2">
                    <p>
                    <span className="font-medium">General:</span> Most Australian 
                    universities accept a TOEFL iBT score of 79–90 for undergraduate 
                    and postgraduate programs. Some professional degrees or top-tier 
                    universities may require scores of 100 or above.
                    </p>
                    <p>
                    <span className="font-medium">Section Requirements:</span> A minimum of
                     18–22 in each section (Reading, Listening, Speaking, Writing)
                      is usually expected, but competitive programs may ask for 23+ per 
                      section.
                    </p>
                </div>
            </div>



            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <h4 className="font-semibold text-blue-800 mb-2">
                    Alternative Proof of English Proficiency
                </h4>
                <ul className="list-disc list-inside space-y-1 text-blue-700">
                    <li>
                    Medium of Instruction (MOI) letter may be accepted by some Australian
                     universities, usually for students from English-speaking countries 
                     or backgrounds.
                    </li>
                    <li>
                    Pearson PTE Academic scores are widely accepted (typically 58–65 for 
                    most programs; higher for competitive courses).
                    </li>
                    <li>
                    Duolingo English Test scores accepted by several Australian institutions
                     (generally 115–120 or above required).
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
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Short-term Study (Visitor Visa - Subclass 600)
            </h4>
            <ul className="space-y-2 text-sm">
                <li>
                <span className="font-medium">Duration:</span> Up to 3 months
                </li>
                <li>
                <span className="font-medium">For:</span> Short-term, recreational, or 
                language courses (not leading to a degree or certificate)
                </li>
                <li>
                <span className="font-medium">Work Rights:</span> No work allowed under 
                this visa
                </li>
                <li>
                <span className="font-medium">Renewable:</span> Extensions are limited and 
                must meet strict eligibility conditions
                </li>
            </ul>
            </div>




            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                    Long-term Study (Student Visa - Subclass 500)
                </h4>
                <ul className="space-y-2 text-sm">
                    <li>
                    <span className="font-medium">Duration:</span> Valid for the full 
                    duration of the enrolled course, typically 1–5 years
                    </li>
                    <li>
                    <span className="font-medium">For:</span> Full-time study at 
                    CRICOS-registered Australian institutions
                    </li>
                    <li>
                    <span className="font-medium">Work Rights:</span> Up to 48 hours per 
                    fortnight during study periods; unlimited during official breaks
                    </li>
                    <li>
                    <span className="font-medium">Renewable:</span> Yes, provided academic 
                    progress is maintained and a new Confirmation of Enrolment (CoE) 
                    is issued
                    </li>
                </ul>
            </div>
          </div>


         <div className="space-y-3 text-yellow-700">
            <p>
                <span className="font-medium">Processing Time:</span> Typically 4–8 weeks, 
                but it may vary depending on your country and individual circumstances. 
                Apply well in advance of your course start date.
            </p>
            <p>
                <span className="font-medium">Cost:</span> AUD $710 (Student visa base 
                application charge; subject to change)
            </p>
            <p>
                <span className="font-medium">Note:</span> Health checks, biometrics, 
                and Overseas Student Health Cover (OSHC) are mandatory parts of the 
                application process.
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
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                On-Campus Accommodation 
            </h4>
            <ul className="space-y-2 text-sm">
                <li>
                <span className="font-medium">Cost:</span> Typically AUD $150–$400 per 
                week depending on university, city, and type of room
                </li>
                <li>
                <span className="font-medium">Facilities:</span> Options include private 
                or shared rooms with access to study areas, communal kitchens, laundry,
                 and recreational facilities
                </li>
                <li>
                <span className="font-medium">Availability:</span> Priority is often given 
                to first-year and international students; apply early to secure a place
                </li>
                <li>
                <span className="font-medium">Lease:</span> Usually semester- or year-based;
                 rent often includes utilities and internet
                </li>
            </ul>
          </div>



          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Off-Campus Accommodation</h4>
            <ul className="space-y-2 text-sm">
                <li>
                <span className="font-medium">Shared Apartments:</span> 
                A popular and budget-friendly option among students; costs range from 
                AUD $150–$250 per week
                </li>
                <li>
                <span className="font-medium">Individual Rentals:</span> 
                More expensive; may include purpose-built student housing or studio 
                apartments with modern amenities
                </li>
                <li>
                <span className="font-medium">Facilities:</span> 
                Can vary; not all rentals include furniture, internet, or utilities—confirm 
                before signing
                </li>
                <li>
                <span className="font-medium">Lease:</span>
                Typically ranges from 6 to 12 months; breaking the lease may incur penalties
                </li>
            </ul>
          </div>


          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
                Key Considerations 
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
                <li>On-campus accommodation is limited and competitive—apply early</li>
                <li>Check if rent includes electricity, water, internet, and furnishings</li>
                <li>Homestays offer a cultural exchange and may include meals and utilities</li>
                <li>Off-campus rentals often require a bond (security deposit) and at least 2–4 weeks' notice to vacate</li>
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
                <div className="border-l-4 border-blue-400 pl-3">
                <h5 className="font-medium text-blue-800">
                    Temporary Graduate Visa (Subclass 485)
                </h5>
                <p className="text-sm text-blue-700">
                    Allows international graduates to live, study, and work in Australia temporarily. Typically valid for 2–4 years depending on qualification and location.
                </p>
                </div>
                <div className="border-l-4 border-purple-400 pl-3">
                <h5 className="font-medium text-purple-800">
                    Post-Study Work Stream
                </h5>
                <p className="text-sm text-purple-700">
                    For recent graduates of CRICOS-registered courses. Bachelor's (2 years), Master's (2–3 years), and Doctoral degrees (4 years) are eligible.
                </p>
                </div>
                <div className="border-l-4 border-green-400 pl-3">
                <h5 className="font-medium text-green-800">
                    Graduate Work Stream
                </h5>
                <p className="text-sm text-green-700">
                    For graduates with skills and qualifications in demand in Australia. Valid for up to 18 months (or 2 years for Hong Kong or British National Overseas passport holders).
                </p>
                </div>
                <div className="border-l-4 border-yellow-400 pl-3">
                <h5 className="font-medium text-yellow-800">
                    Skilled Independent Visa (Subclass 189)
                </h5>
                <p className="text-sm text-yellow-700">
                    A permanent residency option for qualified graduates who meet Australia's point-based skilled migration criteria without needing sponsorship.
                </p>
                </div>
                <div className="border-l-4 border-red-400 pl-3">
                <h5 className="font-medium text-red-800">
                    Employer Nomination Scheme (Subclass 186)
                </h5>
                <p className="text-sm text-red-700">
                    A pathway to permanent residency through employer sponsorship. Suitable for graduates with relevant qualifications and skilled job offers.
                </p>
                </div>
                <div className="border-l-4 border-indigo-400 pl-3">
                <h5 className="font-medium text-indigo-800">
                    Regional Pathways (Subclass 191)
                </h5>
                <p className="text-sm text-indigo-700">
                    Graduates who study and live in designated regional areas can access extended post-study work rights and gain pathways to permanent residency.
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
                    <span className="font-medium">Residency:</span> Generally requires completion of studies in Australia and holding a Temporary Graduate Visa (Subclass 485) or another eligible visa.
                    </li>
                    <li>
                    <span className="font-medium">Employment:</span> Gaining skilled work experience in a nominated occupation on the Skilled Occupation List (SOL) can strengthen PR eligibility.
                    </li>
                    <li>
                    <span className="font-medium">Points Test:</span> Applicants must meet the minimum score on the General Skilled Migration points test, which considers age, education, English skills, and work experience.
                    </li>
                    <li>
                    <span className="font-medium">PR Visa Pathways:</span> Common routes include Skilled Independent Visa (Subclass 189), Skilled Nominated Visa (Subclass 190), and Employer-Sponsored pathways (Subclass 186).
                    </li>
                    <li>
                    <span className="font-medium">Validity:</span> PR in Australia is usually granted with a 5-year travel facility and provides a pathway to citizenship after meeting residency requirements.
                    </li>
                </ul>
            </div>



            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
                <h4 className="font-semibold text-red-800 mb-2">
                    Work Hour Restrictions
                </h4>
                <p className="text-red-700">
                    International students on a Subclass 500 Student Visa can work up to 48 hours per fortnight during study periods and unlimited hours during official semester breaks. Work must not interfere with academic commitments.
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
                In Australia, international students can pursue internships and work placements as part of their academic program or independently. Many universities offer structured internship programs through industry partners. While not all internships are paid, they provide valuable local experience. Work-integrated learning (WIL) and placements must align with visa work conditions.
            </p>
         </div>


          <div className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                1
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Check Visa Conditions
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Ensure your student visa allows work rights and internships. Most subclass 500 visa holders can work up to 48 hours per fortnight during study periods.
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Get University Approval
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Coordinate with your university's career services or academic department if the internship is part of a course (Work Integrated Learning).
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Understand Fair Work Rules
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Unpaid internships must be legally compliant under Fair Work Australia guidelines. Paid internships must follow minimum wage and labor regulations.
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                4
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Prepare Required Documents
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Collect an official internship offer letter including position details, duration, location, and remuneration terms if applicable.
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                5
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Submit Reports (If Needed)
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                    If your internship is credit-based, your university may require a final evaluation, report, or reflection to fulfill course requirements.
                </p>
                </div>
            </div>
         </div>



         <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-2">
                In-Demand Job Sectors in Australia
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
                <li>Healthcare and Aged Care (Nursing, Allied Health, Mental Health)</li>
                <li>Information Technology (Cybersecurity, Cloud Computing, Software Development)</li>
                <li>Engineering (Civil, Mining, Electrical, Environmental)</li>
                <li>Construction and Infrastructure</li>
                <li>Education and Early Childhood Teaching</li>
                <li>Finance, Accounting, and Auditing</li>
                <li>Agriculture, Agribusiness, and Environmental Sciences</li>
                <li>Skilled Trades (Plumbing, Carpentry, Electricians)</li>
            </ul>
         </div>



         <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
                Employment & Industry Links
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
                <li>
                Over 70% of international graduates in Australia secure employment or further study within six months of graduation
                </li>
                <li>
                Leading employers include Commonwealth Bank, BHP, Atlassian, Telstra, and PwC Australia
                </li>
                <li>
                Many universities (e.g., University of Melbourne, UNSW, Monash) offer strong industry-linked internship and co-op programs
                </li>
                <li>
                Government initiatives like Jobs and Skills Australia and university-industry partnerships support employability in key growth sectors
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
              Public Holidays in Australia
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
        <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
        <th className="border border-gray-300 px-4 py-2 text-left">English Name</th>
        <th className="border border-gray-300 px-4 py-2 text-left">Local Name</th>
        <th className="border border-gray-300 px-4 py-2 text-left">Remarks</th>
      </tr>
    </thead>
    <tbody>
      {[
        {
          date: "1 January",
          english: "New Year's Day",
          local: "New Year's Day",
          remarks: "Nationwide public holiday",
        },
        {
          date: "26 January",
          english: "Australia Day",
          local: "Australia Day",
          remarks: "National day of Australia",
        },
        {
          date: "Moveable",
          english: "Good Friday",
          local: "Good Friday",
          remarks: "Friday before Easter Sunday",
        },
        {
          date: "Moveable",
          english: "Easter Monday",
          local: "Easter Monday",
          remarks: "Monday after Easter Sunday",
        },
        {
          date: "25 April",
          english: "ANZAC Day",
          local: "ANZAC Day",
          remarks: "Honors military veterans",
        },
        {
          date: "Moveable (typically June)",
          english: "King's Birthday",
          local: "King's Birthday",
          remarks: "Date varies by state",
        },
        {
          date: "25 December",
          english: "Christmas Day",
          local: "Christmas Day",
          remarks: "Shops and services closed",
        },
        {
          date: "26 December",
          english: "Boxing Day",
          local: "Boxing Day",
          remarks: "Also called Proclamation Day in SA",
        },
      ].map((holiday, index) => (
        <tr
          key={index}
          className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800" : "bg-white dark:bg-gray-900"}
        >
          <td className="border border-gray-300 px-4 py-2 text-sm">
            {holiday.date}
          </td>
          <td className="border border-gray-300 px-4 py-2 text-sm font-medium">
            {holiday.english}
          </td>
          <td className="border border-gray-300 px-4 py-2 text-sm font-italic">
            {holiday.local}
          </td>
          <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600 dark:text-gray-300">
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
          Complete Guide to Studying & Working in Australia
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
            Australia government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};
export default AustraliaStudyGuide;

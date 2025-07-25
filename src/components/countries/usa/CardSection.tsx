import React, { useState } from "react";
import { Calendar, Home, FileText, Globe, Users, BookOpen } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const USAStudyGuide = () => {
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
                <span className="font-medium">General:</span> Minimum overall IELTS
                 band score of 6.5 is commonly accepted, though some universities may 
                 require 7.0 or higher, especially for graduate programs.
                </p>
                <p>
                <span className="font-medium">Section-wise:</span> Minimum scores
                 of around 6.0 in each section (Listening, Reading, Writing, Speaking)
                  are typical, but some institutions may require 6.5 or higher per section.
                </p>
                <p>
                <span className="font-medium">Top Universities:</span> Institutions 
                like Harvard, Stanford, and MIT often expect IELTS scores of 
                7.0 or above, with strong section scores.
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
                    score of 80 is commonly accepted for undergraduate programs, 
                    while top universities and graduate programs typically require 
                    scores in the 100–110 range.
                    </p>
                    <p>
                    <span className="font-medium">Section Requirements:</span> 
                    Many U.S. universities expect a minimum of 20–25 in each section 
                    (Reading, Listening, Speaking, Writing), depending on the program.
                    </p>
                </div>
            </div>


            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <h4 className="font-semibold text-blue-800 mb-2">
                    Alternative Proof of English Proficiency
                </h4>
                <ul className="list-disc list-inside space-y-1 text-blue-700">
                    <li>
                    Medium of Instruction (MOI) letter accepted by a limited number
                     of U.S. institutions (usually case-by-case)
                    </li>
                    <li>Pearson PTE Academic scores (typically 55–70 required)</li>
                    <li>
                    Duolingo English Test scores accepted by many U.S. universities
                     (usually 105–120 or higher)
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
                Short-term Study (Visitor Visa - B-2)
            </h4>
            <ul className="space-y-2 text-sm">
                <li>
                <span className="font-medium">Duration:</span> Up to 6 months
                </li>
                <li>
                <span className="font-medium">For:</span> Short-term or recreational courses (non-credit and not part of a degree program)
                </li>
                <li>
                <span className="font-medium">Work Rights:</span> None permitted under this visa
                </li>
                <li>
                <span className="font-medium">Renewable:</span> Extensions are uncommon and approved only under special circumstances
                </li>
            </ul>
            </div>



            <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
                <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                    Long-term Study (F-1 Student Visa)
                </h4>
                <ul className="space-y-2 text-sm">
                    <li>
                    <span className="font-medium">Duration:</span> Valid for the full length of the academic program (typically 1–4 years)
                    </li>
                    <li>
                    <span className="font-medium">For:</span> Full-time study at SEVP-approved U.S. institutions
                    </li>
                    <li>
                    <span className="font-medium">Work Rights:</span> Up to 20 hours/week on-campus during academic sessions; OPT and CPT allowed with prior authorization
                    </li>
                    <li>
                    <span className="font-medium">Renewable:</span> Yes, by maintaining visa status and updating the I-20 form as required
                    </li>
                </ul>
            </div>


          </div>

          <div className="space-y-3 text-yellow-700 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <p>
                <span className="font-medium">Processing Time:</span> Typically 4–6 weeks, but timelines may vary by U.S. embassy or consulate. Apply as early as possible—up to 365 days before the program start date.
            </p>
            <p>
                <span className="font-medium">Cost:</span> $185 (F-1 visa application fee) + $350 SEVIS I-901 fee
            </p>
            <p>
                <span className="font-medium">Note:</span> Visa renewal must be completed outside the U.S.; online renewal is not available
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
                <span className="font-medium">Cost:</span> Generally high; 
                usually billed per semester and varies by university and room type
                </li>
                <li>
                <span className="font-medium">Facilities:</span> Options include
                shared or private rooms, with access to common kitchens, lounges, and bathrooms
                </li>
                <li>
                <span className="font-medium">Availability:</span> Limited for upperclassmen
                 and graduate students; early application recommended
                </li>
                <li>
                <span className="font-medium">Lease:</span> Typically follows academic year (9–10 months); 
                utilities often included
                </li>
            </ul>
            </div>


            <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg border border-white">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Off-Campus</h4>
                <ul className="space-y-2 text-sm">
                    <li>
                    <span className="font-medium">Shared Apartments:</span> Common among students and more affordable than individual units
                    </li>
                    <li>
                    <span className="font-medium">Individual Rentals:</span> More expensive; often part of purpose-built student housing with extra amenities
                    </li>
                    <li>
                    <span className="font-medium">Facilities:</span> Varies widely; may not include utilities, internet, or furnishings
                    </li>
                    <li>
                    <span className="font-medium">Lease:</span> Typically 9–12 months; early termination fees may apply
                    </li>
                </ul>
            </div>

          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-2">
                Key Considerations
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-700">
                <li>On-campus housing is convenient but often expensive and fills up quickly</li>
                <li>Verify if rent includes utilities, internet, and meal plans</li>
                <li>Homestays can provide a supportive environment and cultural experience</li>
                <li>Off-campus leases may require 30–60 days’ notice before moving out</li>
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
                    Optional Practical Training (OPT)
                </h5>
                <p className="text-sm text-blue-700">
                    Up to 12 months of work authorization for F-1 students after completing a degree. Must be directly related to the field of study.
                </p>
                </div>
                <div className="border-l-4 border-purple-400 pl-3">
                <h5 className="font-medium text-purple-800">
                    STEM OPT Extension
                </h5>
                <p className="text-sm text-purple-700">
                    Additional 24-month extension for students with degrees in STEM fields, allowing a total of 36 months of work in the U.S.
                </p>
                </div>
                <div className="border-l-4 border-green-400 pl-3">
                <h5 className="font-medium text-green-800">
                    H-1B Work Visa
                </h5>
                <p className="text-sm text-green-700">
                    Employer-sponsored visa for skilled workers, valid for up to 6 years. Requires lottery selection and is highly competitive.
                </p>
                </div>
                <div className="border-l-4 border-yellow-400 pl-3">
                <h5 className="font-medium text-yellow-800">
                    Employment-Based Green Card (EB-2/EB-3)
                </h5>
                <p className="text-sm text-yellow-700">
                    A pathway to permanent residency for professionals with job offers from U.S. employers. Requires PERM labor certification and can take several years depending on country of origin.
                </p>
                </div>
                <div className="border-l-4 border-red-400 pl-3">
                <h5 className="font-medium text-red-800">
                    O-1 Visa for Individuals with Extraordinary Ability
                </h5>
                <p className="text-sm text-red-700">
                    A non-immigrant visa for individuals with exceptional achievements in sciences, arts, education, or business. No lottery system, faster processing.
                </p>
                </div>
                <div className="border-l-4 border-indigo-400 pl-3">
                <h5 className="font-medium text-indigo-800">
                    Employer Sponsorship Pathways
                </h5>
                <p className="text-sm text-indigo-700">
                    Many international graduates transition from OPT to H-1B and eventually to Green Card through employer sponsorship. Choosing a STEM field or in-demand industry increases chances of sponsorship.
                </p>
                </div>
            </div>
            </div>


            <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-3">
                    Permanent Residency (Green Card) Requirements
                </h4>
                <ul className="space-y-2 text-blue-700">
                    <li>
                    <span className="font-medium">Residency:</span> Typically requires continuous U.S. presence on a valid visa (such as H-1B or F-1 transitioning to H-1B)
                    </li>
                    <li>
                    <span className="font-medium">Employment:</span> Employer sponsorship through an employment-based Green Card category (e.g., EB-2 or EB-3)
                    </li>
                    <li>
                    <span className="font-medium">Labor Certification:</span> PERM process required to prove no qualified U.S. workers are available for the job
                    </li>
                    <li>
                    <span className="font-medium">Validity:</span> Green Card is typically valid for 10 years and must be renewed before expiration
                    </li>
                </ul>
            </div>


            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
                <h4 className="font-semibold text-red-800 mb-2">
                    Work Hour Restrictions
                </h4>
                <p className="text-red-700">
                    F-1 students are allowed to work up to 20 hours/week on-campus during the academic term and full-time during official school breaks. Off-campus work requires prior authorization (CPT or OPT).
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
                The U.S. offers a wide range of internship and co-op opportunities through major 
                companies like Google, Microsoft, Amazon, and Deloitte. F-1 students typically require 
                CPT (Curricular Practical Training) authorization for internships related to their field of study, 
                which may be coordinated through university career services or academic departments.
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
                    Confirm the Eligibility
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Ensure the internship is directly related to your major and permitted under CPT or OPT regulations
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                2
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Coordinate with Your University
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Obtain CPT authorization through your university's designated school official (DSO) before starting the internship
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                3
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Understand Labor Rules
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Paid internships must comply with U.S. labor laws; unpaid roles should meet Department of Labor guidelines
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                4
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Secure Documentation
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Obtain a formal internship offer letter detailing job duties, duration, and compensation (if any)
                </p>
                </div>
            </div>

            <div className="flex items-start space-x-3">
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                5
                </div>
                <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">
                    Submit Final Reports (If Required)
                </h5>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Some universities may require you to submit a final report or evaluation to receive academic credit or maintain compliance with CPT terms
                </p>
                </div>
            </div>
            </div>


            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <h4 className="font-semibold text-blue-800 mb-2">
                    In-Demand Job Sectors in the USA
                </h4>
                <ul className="list-disc list-inside space-y-1 text-blue-700">
                    <li>Information Technology (Software Development, AI/ML, Cybersecurity)</li>
                    <li>Healthcare (Nursing, Public Health, Medical Research)</li>
                    <li>Finance, Accounting, and FinTech</li>
                    <li>Engineering (Electrical, Mechanical, Civil, Aerospace)</li>
                    <li>Data Science and Business Analytics</li>
                    <li>Green Energy and Environmental Science</li>
                    <li>Logistics, Supply Chain, and E-commerce</li>
                </ul>
            </div>


            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                <h4 className="font-semibold text-green-800 mb-2">
                    Employment & Industry Links
                </h4>
                <ul className="list-disc list-inside space-y-1 text-green-700">
                    <li>
                    Over 75% of international graduates secure employment or further study within a year of graduation
                    </li>
                    <li>
                    Top internship and job providers include Google, Amazon, Microsoft, Deloitte, and Goldman Sachs
                    </li>
                    <li>
                    Many universities (e.g., UC Berkeley, MIT, Georgia Tech) have strong co-op and career center partnerships with major industries
                    </li>
                    <li>
                    U.S. research bodies like the NSF support university-industry collaboration in STEM fields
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
              Public Holidays in USA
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
        <th className="border border-gray-300 px-4 py-2 text-left">State-Specific</th>
      </tr>
    </thead>
    <tbody>
      {[
        {
          date: "1 January",
          english: "New Year's Day",
          local: "New Year's Day",
          remarks: "",
          state: "Nationwide",
        },
        {
          date: "Third Monday in January",
          english: "Martin Luther King Jr. Day",
          local: "MLK Day",
          remarks: "Honors civil rights leader Martin Luther King Jr.",
          state: "Nationwide (Federal)",
        },
        {
          date: "Third Monday in February",
          english: "Presidents' Day",
          local: "Washington's Birthday",
          remarks: "Honors U.S. presidents, especially George Washington",
          state: "Nationwide (Federal)",
        },
        {
          date: "Last Monday in May",
          english: "Memorial Day",
          local: "Memorial Day",
          remarks: "Honors military personnel who died in service",
          state: "Nationwide (Federal)",
        },
        {
          date: "4 July",
          english: "Independence Day",
          local: "Fourth of July",
          remarks: "U.S. Independence from British rule (1776)",
          state: "Nationwide",
        },
        {
          date: "First Monday in September",
          english: "Labor Day",
          local: "Labor Day",
          remarks: "Honors American workers",
          state: "Nationwide",
        },
        {
          date: "Second Monday in October",
          english: "Columbus Day",
          local: "Indigenous Peoples' Day (in some states)",
          remarks: "Observed differently depending on state",
          state: "Not observed in CA, OR, TX, etc.",
        },
        {
          date: "11 November",
          english: "Veterans Day",
          local: "Veterans Day",
          remarks: "Honors U.S. military veterans",
          state: "Nationwide",
        },
        {
          date: "Fourth Thursday in November",
          english: "Thanksgiving Day",
          local: "Thanksgiving",
          remarks: "Celebration of harvest and blessings",
          state: "Nationwide",
        },
        {
          date: "25 December",
          english: "Christmas Day",
          local: "Christmas",
          remarks: "Shops and services closed",
          state: "Nationwide",
        },
      ].map((holiday, index) => (
        <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
          <td className="border border-gray-300 px-4 py-2 text-sm dark:bg-gray-800">{holiday.date}</td>
          <td className="border border-gray-300 px-4 py-2 text-sm font-medium dark:bg-gray-800">{holiday.english}</td>
          <td className="border border-gray-300 px-4 py-2 text-sm font-italic dark:bg-gray-800">{holiday.local}</td>
          <td className="border border-gray-300 px-4 py-2 text-sm text-black-600 dark:bg-gray-800 dark:text-white-300">{holiday.remarks}</td>
          <td className="border border-gray-300 px-4 py-2 text-sm font-italic dark:bg-gray-800">{holiday.state}</td>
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
          Complete Guide to Studying & Working in USA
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
            Irish government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};
export default USAStudyGuide;

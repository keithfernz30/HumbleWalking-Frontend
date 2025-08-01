import React, { useState } from "react";
import {
  GraduationCap,
  FileText,
  Globe,
  BookOpen,
} from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const SingaporeStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("language");

  const sections: Section[] = [
    {
      id: "language",
      title: "Language Requirements",
      icon: <Globe className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg border border-white">
            <h4 className="font-semibold text-gray-800 mb-3 dark:text-white mb-3">
              IELTS Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum overall
                IELTS band score of 6.0 is common, with some universities
                requiring 6.5 or higher
              </p>
              <p>
                <span className="font-medium">Section-wise:</span> Minimums
                around 6.0 in each section (Listening, Reading, Writing,
                Speaking)
              </p>
              <p>
                <span className="font-medium">Top Universities:</span> Institutions like NUS and NTU 
                often require scores of 6.5 to 7.0, especially for competitive programs.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 dark:bg-gray-800 rounded-lg border border-white">
            <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
              TOEFL Requirements
            </h4>
            <div className="space-y-2">
              <p>
                <span className="font-medium">General:</span> Minimum TOEFL
                score of 80, but scores in the 90-100 range are more typical for
                higher-ranked universities
              </p>
              <p>
                <span className="font-medium">Section Requirements:</span> Some
                universities specify minimum of 22 in each section of TOEFL iBT
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-2">
              Alternative Proof of English Proficiency
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
              <li>
                Medium of Instruction (MOI) Certificate from previous
                institution
              </li>
              <li>PTE (Pearson English Test) scores</li>
              <li>IB English Language</li>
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
            <div className="bg-gray-50 p-4 rounded-lg border border-white dark:bg-gray-800">
              <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Student’s Pass (STP),
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> 2-4 years
                </li>
                <li>
                  <span className="font-medium">For:</span> Full-time diploma, undergraduate, 
                  or postgraduate programs
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> 16 hours/week during term, full-time during holidays
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Yes, can be renewed based on program progression
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-white dark:bg-gray-800">
              <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
                Short-Term Visit Pass (STVP)
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Duration:</span> Up to 30 or 90 days
                </li>
                <li>
                  <span className="font-medium">For:</span> Attending short-term courses, seminars, or interviews
                </li>
                <li>
                  <span className="font-medium">Work Rights:</span> Not Permitted
                </li>
                <li>
                  <span className="font-medium">Renewable:</span> Generally non-renewable unless converted to a Student Pass
                </li>
              </ul>
            </div>
          </div>
           <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <h4 className="font-semibold text-yellow-800 mb-2">
                 Documents Required
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-yellow-700">
                <li>IPA letter from your university</li>
                <li>Valid passport (min. 6 months validity)</li>
                <li>Recent passport-sized photo</li>
                <li>Proof of finances (bank statements)</li>
                <li>Medical report (if required)</li>
             </ul>
            </div>
        </div>
      ),
    },
    {
      id: "job and internship",
           title: "Job and Internship Opportunities",
           icon: <BookOpen className="w-5 h-5" />,
           content: (
             <div className="space-y-6">
               <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                 <h4 className="font-semibold text-green-800 mb-3">
                   Job and Internship Opportunities
                 </h4>
                 <p className="text-green-700 mb-3">
                   Singapore offers excellent work
                   opportunities for international students,
                   allowing them to gain real-world
                   experience while studying.
                 </p>
               </div>
     
               <div className="space-y-4">
                 <div className="flex items-start space-x-3">
                   <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                     1
                   </div>
                   <div>
                     <h5 className="font-semibold text-gray-800 dark:text-white">
                       Part-time work (during studies)
                     </h5>
                     <p className="text-gray-600 text-sm dark:text-gray-300">
                       Allowed for 16 hours/week (Student Pass holders).
                       Jobs in retail, F&B, or tutoring pay ₹550–₹1,650/hour (SGD 10–30).
                     </p>
                   </div>
                 </div>
     
                 <div className="flex items-start space-x-3">
                   <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                     2
                   </div>
                   <div>
                     <h5 className="font-semibold text-gray-800 dark:text-white">
                       Post-graduation jobs
                     </h5>
                     <p className="text-gray-600 text-sm dark:text-gray-300">
                       Minimum salary for Employment Pass (EP): ₹2.75L/month(SGD 5,000). 
                       Top sectors: Finance, IT, Engineering, Healthcare (high demand).
                     </p>
                   </div>
                 </div>
          </div>
        </div>
      ),
    },
   {
  id: "admission",
  title: "Overview of the Admission Process",
  icon: <GraduationCap className="w-5 h-5" />,
  content: (
    <div className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800 border border-white">
        <h4 className="font-semibold text-gray-800 mb-3 dark:text-white">
          General Eligibility Criteria
        </h4>

        {/* Undergraduate Section */}
        <div className="border-l-4 border-yellow-500 pl-4 bg-yellow-50 rounded-lg p-4">
          <h5 className="text-yellow-800 font-medium mb-1">Undergraduate (UG):</h5>
          <ul className="list-disc pl-5 text-sm text-yellow-700 space-y-1">
            <li>High school diploma with strong grades (e.g., 90%+ in CBSE/ISC)</li>
            <li>Standardized tests (if required): SAT/ACT</li>
            <li>English proficiency: IELTS (6.5+) or TOEFL (90+)</li>
          </ul>
        </div>

        {/* Graduate Section */}
        <div className="border-l-4 border-green-500 pl-4 mt-4 bg-green-50 rounded-lg p-4">
          <h5 className="text-green-800 font-medium mb-1">Graduate (PG):</h5>
          <ul className="list-disc pl-5 text-sm text-green-700 space-y-1">
            <li>Bachelor’s degree (7.5+ CGPA in India)</li>
            <li>GRE/GMAT (required for Business/Engineering programs)</li>
            <li>English proficiency: IELTS (6.5–7.0) or TOEFL (90–100)</li>
            <li>Work experience (preferred for MBA/Management courses)</li>
          </ul>
        </div>
      </div>
    </div>
  ),
},
    {
  id: "application",
  title: "Application Process",
  icon: <FileText className="w-5 h-5" />,
  content: (
    <div className="space-y-6">
      {/* Step 1 */}
      <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
        <h4 className="font-semibold text-yellow-800 mb-2">
          Step 1: Prepare & Submit Your Application
        </h4>
        <ul className="list-disc pl-5 text-sm text-yellow-700 space-y-1 mb-3">
          <li>
            <strong>UG:</strong> Transcripts, personal statement, 1–2 recommendation letters, SAT/ACT (if required)
          </li>
          <li>
            <strong>PG:</strong> Transcripts, CV, SOP, 2–3 recommendation letters, GRE/GMAT, research proposal (for PhD)
          </li>
        </ul>
        <p className="text-sm text-yellow-700">
          Submit your application online through the university portal and pay the fee (SGD 20–100).
        </p>
      </div>

      {/* Step 2 */}
      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
        <h4 className="font-semibold text-blue-800 mb-2">
          Step 2: Clear Interviews & Assessments
        </h4>
        <ul className="list-disc pl-5 text-sm text-blue-700 space-y-1">
          <li>Attend interviews (common for SMU UG/MBA programs)</li>
          <li>Complete any required written exams (e.g., for research-based programs)</li>
        </ul>
      </div>

      {/* Step 3 */}
      <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
        <h4 className="font-semibold text-green-800 mb-2">
          Step 3: Accept Offer & Secure Your Seat
        </h4>
        <ul className="list-disc pl-5 text-sm text-green-700 space-y-1">
          <li>Receive and review your offer (conditional or unconditional)</li>
          <li>Pay the deposit fee to confirm admission</li>
          <li>Apply for your Student’s Pass and prepare for arrival in Singapore</li>
        </ul>
      </div>
    </div>
  ),
},
  ];

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 bg-white dark:bg-gray-900">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-8 sm:mb-12 leading-tight">
        Your Comprehensive <span className="text-red-600">Singapore</span> Study Guide
      </h1>
      <p className="text-gray-600 text-center text-lg dark:text-gray-400">
        Everything you need to know about language requirements, visas,
        internships, and more
      </p>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sticky top-6">
            <h3 className="font-semibold text-gray-800 mb-4 dark:text-white">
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
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 dark:shadow-sm-dark">
            {sections.map((section) => (
              <div
                key={section.id}
                className={activeSection === section.id ? "block" : "hidden"}
              >
                <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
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
          <h3 className="font-semibold text-gray-800 mb-2 dark:text-white">Important Note</h3>
          <p className="text-gray-600 text-sm dark:text-gray-400">
            Always verify requirements with official university websites and
            Singaporian government sources, as policies and requirements can change.
            This guide provides general information based on current data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SingaporeStudyGuide;

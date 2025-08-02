"use client"

import type React from "react"
import { useState } from "react"
import {
  Home,
  FileText,
  DollarSign, // Changed from Euro to DollarSign for CAD
  TrendingUp,
  Briefcase,
  Languages,
  Bus,
  GraduationCap,
  Users,
  Building2,
  CheckCircle,
  Clock,
  ArrowRight,
  Star,
  Heart,
  CreditCard,
} from "lucide-react"

interface Section {
  id: string
  title: string
  icon: React.ReactNode
  content: React.ReactNode
}

const CanadaStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("economic")

  const sections: Section[] = [
    {
      id: "economic",
      title: "Economic Environment",
      icon: <TrendingUp className="w-5 h-5" />,
      content: (
        <div className="space-y-4 sm:space-y-6">
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-3 sm:mb-4 text-base sm:text-lg">GDP & Economic Overview</h4>
            <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">GDP</span>
                  <span className="font-bold text-blue-600 text-sm sm:text-base">$2.1T USD (2023 est.)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">GDP Growth Rate</span>
                  <span className="font-bold text-green-600 text-sm sm:text-base">+1.5% (2024 est.)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">GDP per Capita</span>
                  <span className="font-bold text-blue-600 text-sm sm:text-base">$53,240 USD (2023 est.)</span>
                </div>
              </div>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Inflation Rate</span>
                  <span className="font-bold text-indigo-600 text-sm sm:text-base">2.7% (May 2024)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Unemployment</span>
                  <span className="font-bold text-green-600 text-sm sm:text-base">6.2% (May 2024)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Average Income</span>
                  <span className="font-bold text-blue-600 text-sm sm:text-base">$63,200 CAD (Annual)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg border-l-4 border-indigo-400">
            <h4 className="font-semibold text-indigo-800 mb-4 text-lg">Income Distribution</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="font-medium text-gray-700">Gini Index</span>
                <span className="font-bold text-indigo-600">33.3 (Moderate inequality)</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">8.9%</div>
                  <div className="text-sm text-red-700">Top 1%</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">33.5%</div>
                  <div className="text-sm text-blue-700">Top 10%</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">25.0%</div>
                  <div className="text-sm text-purple-700">Bottom 50%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 sm:p-6 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-3 sm:mb-4 text-base sm:text-lg flex items-center space-x-2">
              <Building2 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Major Industries</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
              {[
                "Natural Resources (Oil, Gas, Mining)",
                "Manufacturing (Automotive, Aerospace)",
                "Technology (AI, Software)",
                "Financial Services",
                "Real Estate",
                "Tourism",
                "Agriculture",
                "Healthcare",
                "Education",
                "Clean Technology",
              ].map((industry, index) => (
                <div key={index} className="bg-white p-2 sm:p-3 rounded-lg text-center shadow-sm">
                  <span className="text-xs sm:text-sm font-medium text-gray-700">{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "universities",
      title: "Top Universities",
      icon: <GraduationCap className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-4 sm:p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">100+</div>
              <p className="text-base sm:text-lg font-semibold">Total Universities</p>
              <p className="text-blue-100 mt-1 text-sm">Primarily Public Institutions</p>
            </div>
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-4 sm:p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">2M+</div>
              <p className="text-base sm:text-lg font-semibold">Total Students</p>
              <p className="text-indigo-100 mt-1 text-sm">800,000+ International (2023 est.)</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl p-4 sm:p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">13th</div>
              <p className="text-base sm:text-lg font-semibold">Global Innovation</p>
              <p className="text-purple-100 mt-1 text-sm">Among 133 economies</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                name: "University of Toronto",
                ranking: "#1 in Canada, Top 25 Global",
                students: "97,000+",
                location: "Toronto, ON",
                specialties: ["Medicine", "Engineering", "Computer Science", "Arts & Science"],
              },
              {
                name: "McGill University",
                ranking: "Top 3 in Canada, Top 50 Global",
                students: "40,000+",
                location: "Montreal, QC",
                specialties: ["Law", "Medicine", "Arts", "Engineering"],
              },
              {
                name: "University of British Columbia (UBC)",
                ranking: "Top 3 in Canada, Top 50 Global",
                students: "68,000+",
                location: "Vancouver, BC",
                specialties: ["Natural Resources", "Business", "Applied Science"],
              },
              {
                name: "University of Alberta",
                ranking: "Top 5 in Canada, Top 150 Global",
                students: "40,000+",
                location: "Edmonton, AB",
                specialties: ["Engineering", "Medicine & Dentistry", "Agriculture"],
              },
              {
                name: "Université de Montréal",
                ranking: "Top 5 in Canada, Top 150 Global",
                students: "67,000+",
                location: "Montreal, QC",
                specialties: ["Science", "Law", "Medicine", "French programs"],
              },
              {
                name: "McMaster University",
                ranking: "Top 10 in Canada, Strong Research Focus",
                students: "37,000+",
                location: "Hamilton, ON",
                specialties: ["Health Sciences", "Engineering", "Business"],
              },
            ].map((university, index) => (
              <div key={index} className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex-1">
                    <h5 className="text-base sm:text-lg font-bold text-gray-800 mb-2">{university.name}</h5>
                    <p className="text-xs sm:text-sm text-blue-600 font-semibold">{university.ranking}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-gray-600">{university.students}</p>
                    <p className="text-xs text-gray-500">{university.location}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h6 className="font-semibold text-gray-700 text-sm">Specialties:</h6>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {university.specialties.map((specialty, i) => (
                      <span key={i} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "language",
      title: "Language Requirements",
      icon: <Languages className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <span className="text-2xl dark:text-black">🇬🇧</span>
                </div>
                <h4 className="font-semibold text-blue-800 text-lg">English Programs</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg">
                  <h5 className="font-bold text-blue-800 mb-2">IELTS Requirements</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Overall Score:</span>
                      <span className="font-bold text-gray-700">6.5-7.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Each Section:</span>
                      <span className="font-bold text-gray-700">6.0+</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-cyan-50 rounded-lg">
                  <h5 className="font-bold text-cyan-800 mb-2">TOEFL Requirements</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-700">iBT Score:</span>
                      <span className="font-bold text-gray-700">80-100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Each Section:</span>
                      <span className="font-bold text-gray-700">20+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-red-100 rounded-xl">
                  <span className="text-2xl dark:text-black">🇫🇷</span>
                </div>
                <h4 className="font-semibold text-red-800 text-lg">French Programs (Quebec)</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg">
                  <h5 className="font-bold text-red-800 mb-20">DELF/DALF Required</h5>
                  <p className="text-red-700 text-sm mb-3">Recognized French language proficiency tests</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-700">DELF:</span>
                      <span className="font-bold text-gray-700">B2 Level</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">DALF:</span>
                      <span className="font-bold text-gray-700">C1/C2 Level</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <h5 className="font-bold text-orange-800 mb-2">Alternative Options</h5>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• TCF (Test de connaissance du français)</li>
                    <li>• TEF (Test d'évaluation du français)</li>
                    <li>• Previous education in French</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-400 to-green-500 text-white rounded-2xl p-8">
            <h4 className="text-2xl font-bold mb-6 text-center">Why Study in Canada?</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">Top Quality</div>
                <p className="text-teal-100">Globally recognized education system</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">Multicultural</div>
                <p className="text-teal-100">Welcoming and diverse environment</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">Post-Graduation</div>
                <p className="text-teal-100">Opportunities for work and permanent residency</p>
              </div>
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
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-8 ">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">~80%</div>
              <p className="text-lg font-semibold">Study Permit Approval Rate for Indian Students</p>
              <p className="text-white-100 mt-2">Canada is a top choice for international students</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Study Permit Application Timeline</h4>
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Acceptance Letter (LOA)",
                  description: "Receive Letter of Acceptance from a Designated Learning Institution (DLI)",
                  duration: "Varies by institution",
                  color: "purple",
                },
                {
                  step: "2",
                  title: "GIC (Guaranteed Investment Certificate)",
                  description: "Purchase a GIC to prove financial capability ($20,635 CAD as of Jan 2024)",
                  duration: "1-2 weeks",
                  color: "red",
                },
                {
                  step: "3",
                  title: "Online Application/Paper Application",
                  description: "Gather and submit all required documents online or via paper application",
                  duration: "1-4 weeks",
                  color: "blue",
                },
                {
                  step: "4",
                  title: "Biometrics & Medical Exam",
                  description: "Provide biometrics and complete a medical exam if required",
                  duration: "2-4 weeks (after submission)",
                  color: "green",
                },
                {
                  step: "5",
                  title: "Processing Period",
                  description: "Immigration, Refugees and Citizenship Canada (IRCC) reviews your application",
                  duration: "2-16 weeks (can vary greatly)",
                  color: "orange",
                },
                {
                  step: "6",
                  title: "Decision & Passport Request",
                  description: "Receive decision; if approved, get passport request for visa stamping",
                  duration: "1-2 weeks",
                  color: "red",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div
                    className={`w-12 h-12 bg-${item.color}-500 text-white rounded-full flex items-center justify-center font-bold text-lg`}
                  >
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h5 className="text-lg font-bold text-gray-800 mb-1">{item.title}</h5>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <span
                      className={`inline-block px-3 py-1 bg-${item.color}-100 text-${item.color}-700 rounded-full text-sm font-semibold`}
                    >
                      Duration: {item.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="text-lg font-bold text-blue-800 mb-4 flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Required Documents</span>
              </h4>
              <ul className="space-y-2">
                {[
                  "Valid passport",
                  "Letter of Acceptance (LOA) from a DLI",
                  "Proof of financial support (GIC, bank statements)",
                  "Identity documents (birth certificate, national ID)",
                  "Academic transcripts & certificates",
                  "Language proficiency test results (IELTS, TOEFL, DELF, etc.)",
                  "Statement of Purpose (SOP)",
                  "Custodianship Declaration (for minors)",
                  "Medical exam results (if required)",
                  "Police certificate (if required)",
                ].map((doc, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700 text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h4 className="text-lg font-bold text-purple-800 mb-4 flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Processing Tips</span>
              </h4>
              <ul className="space-y-2">
                {[
                  "Apply as early as possible (at least 3-6 months before study start)",
                  "Ensure all documents are accurate and complete",
                  "Translate documents if not in English or French",
                  "Demonstrate clear intent to return to home country (if applicable)",
                  "Show sufficient funds for tuition and living expenses",
                  "Be honest and consistent in your application",
                  "Check IRCC website for the latest requirements and processing times",
                ].map((tip, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <ArrowRight className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-700 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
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
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                type: "On-Campus Residence (Dorms)",
                price: "$600-1,500 CAD/month",
                pros: ["Convenient location", "Utilities often included", "Built-in community", "Safe environment"],
                cons: ["Higher cost", "Limited privacy", "Meal plan often mandatory", "Can fill up quickly"],
                color: "blue",
                icon: <Building2 className="w-6 h-6" />,
              },
              {
                type: "Shared Apartments/Houses",
                price: "$400-1,000 CAD/month",
                pros: ["More affordable", "Greater independence", "Can choose roommates", "Diverse living experiences"],
                cons: ["Finding reliable roommates can be challenging", "Utilities often separate", "Furnishing costs"],
                color: "indigo",
                icon: <Users className="w-6 h-6" />,
              },
              {
                type: "Homestay Programs",
                price: "$800-1,200 CAD/month",
                pros: ["Cultural immersion", "Meals included (often)", "Family support", "Practice English/French"],
                cons: ["Less independence", "House rules to follow", "Can be far from campus"],
                color: "purple",
                icon: <Home className="w-6 h-6" />,
              },
            ].map((option, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className={`p-3 bg-${option.color}-100 rounded-xl w-fit mb-4`}>
                  <div className={`text-${option.color}-600`}>{option.icon}</div>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{option.type}</h4>
                <div className={`text-2xl font-bold text-${option.color}-600 mb-4`}>{option.price}</div>

                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-green-700 mb-2">Pros:</h5>
                    <ul className="space-y-1">
                      {option.pros.map((pro, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm text-black">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-red-700 mb-2">Cons:</h5>
                    <ul className="space-y-1">
                      {option.cons.map((con, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm text-black">
                          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">City-wise Accommodation Costs</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { city: "Vancouver, BC", range: "$800-2,000+", level: "Very High", color: "red" },
                { city: "Toronto, ON", range: "$700-1,800+", level: "Very High", color: "red" },
                { city: "Montreal, QC", range: "$500-1,200", level: "Medium", color: "orange" },
                { city: "Calgary, AB", range: "$500-1,000", level: "Medium", color: "orange" },
                { city: "Ottawa, ON", range: "$550-1,100", level: "Medium", color: "orange" },
                { city: "Edmonton, AB", range: "$450-900", level: "Low", color: "green" },
                { city: "Winnipeg, MB", range: "$400-850", level: "Low", color: "green" },
                { city: "Halifax, NS", range: "$500-1,000", level: "Medium", color: "orange" },
              ].map((city, index) => (
                <div
                  key={index}
                  className={`text-center p-6 bg-${city.color}-50 rounded-xl border-2 border-${city.color}-200`}
                >
                  <h5 className="text-xl font-bold text-gray-800 mb-2">{city.city}</h5>
                  <div className={`text-2xl font-bold text-${city.color}-600 mb-2`}>{city.range}</div>
                  <div
                    className={`inline-block px-3 py-1 bg-${city.color}-100 text-${city.color}-700 rounded-full text-sm font-semibold`}
                  >
                    {city.level} Cost
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "tuition",
      title: "Tuition & Costs",
      icon: <DollarSign className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span>Public Universities (International Students)</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <span className="font-medium dark:text-black">Undergraduate Programs</span>
                  <span className="font-bold text-blue-600">$15,000-40,000 CAD/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <span className="font-medium dark:text-black">Graduate Programs</span>
                  <span className="font-bold text-blue-600">$10,000-30,000 CAD/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <span className="font-medium dark:text-black">Doctoral Programs</span>
                  <span className="font-bold text-blue-600">$7,000-20,000 CAD/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <span className="font-medium dark:text-black">Ancillary Fees (e.g., student services, gym)</span>
                  <span className="font-bold text-blue-600">$500-2,000 CAD/year</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <Building2 className="w-6 h-6 text-purple-600" />
                <span>Private Institutions & Colleges</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium dark:text-black">Diploma/Certificate Programs</span>
                  <span className="font-bold text-purple-600">$10,000-25,000 CAD/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium dark:text-black">Private University Programs</span>
                  <span className="font-bold text-purple-600">$20,000-50,000+ CAD/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium dark:text-black">MBA Programs</span>
                  <span className="font-bold text-purple-600">$30,000-100,000+ CAD/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium dark:text-black">Application Fee</span>
                  <span className="font-bold text-purple-600">$50-200 CAD</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Monthly Living Expenses (Estimated)</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { category: "Accommodation", amount: "$400-1,500+", icon: <Home className="w-5 h-5" />, color: "blue" },
                {
                  category: "Food & Groceries",
                  amount: "$250-500",
                  icon: <Heart className="w-5 h-5" />,
                  color: "indigo",
                },
                { category: "Transportation", amount: "$80-150", icon: <Bus className="w-5 h-5" />, color: "purple" },
                {
                  category: "Books & Materials",
                  amount: "$100-300",
                  icon: <GraduationCap className="w-5 h-5" />,
                  color: "pink",
                },
                {
                  category: "Personal Expenses",
                  amount: "$150-400",
                  icon: <CreditCard className="w-5 h-5" />,
                  color: "red",
                },
                {
                  category: "Health Insurance (UHIP, etc.)",
                  amount: "$40-70",
                  icon: <Heart className="w-5 h-5" />,
                  color: "green",
                },
              ].map((expense, index) => (
                <div
                  key={index}
                  className={`p-6 bg-${expense.color}-50 rounded-xl border-2 border-${expense.color}-200`}
                >
                  <div className={`p-3 bg-${expense.color}-100 rounded-lg w-fit mb-3`}>
                    <div className={`text-${expense.color}-600`}>{expense.icon}</div>
                  </div>
                  <h5 className="font-bold text-gray-800 mb-2">{expense.category}</h5>
                  <div className={`text-xl font-bold text-${expense.color}-600`}>{expense.amount}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-300 to-blue-500 text-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-6 text-center">Available Scholarships</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Vanier Canada Graduate Scholarships", coverage: "Up to $50,000/year for 3 years", deadline: "Varies" },
                { name: "Canada Graduate Scholarships (CGS)", coverage: "Various, Master's & Doctoral", deadline: "Varies" },
                { name: "International Student Scholarships (University Specific)", coverage: "Varies by institution/program", deadline: "Varies" },
                { name: "Provincial Government Scholarships", coverage: "Varies by province, for specific programs/criteria", deadline: "Varies" },
                { name: "External Scholarships (e.g., specific organizations)", coverage: "Varies widely", deadline: "Varies" },
                { name: "Banting Postdoctoral Fellowships", coverage: "$70,000/year for 2 years", deadline: "Sept/Oct" },
              ].map((scholarship, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h5 className="font-bold mb-2">{scholarship.name}</h5>
                  <p className="text-sm opacity-90 mb-1">{scholarship.coverage}</p>
                  <p className="text-xs opacity-75">Deadline: {scholarship.deadline}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "work_permits",
      title: "Work Permits & Post-Graduation Options",
      icon: <Briefcase className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-4 text-lg flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span>Working While Studying</span>
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h5 className="font-bold text-green-800 mb-2">On-Campus Work Permit Exempt</h5>
                <p className="text-green-700 text-sm">International students with a valid study permit are generally allowed to work on campus without a separate work permit.</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h5 className="font-bold text-green-800 mb-2">Off-Campus Work Permit (Eligible Students)</h5>
                <p className="text-green-700 text-sm">Most full-time international students enrolled at a DLI are eligible to work off-campus without a work permit. </p>
                <ul className="list-disc list-inside text-green-700 text-sm mt-2 space-y-1">
                  <li>Up to 20 hours per week during regular academic sessions.</li>
                  <li>Full-time during scheduled breaks (e.g., summer, winter holidays).</li>
                </ul>
              </div>
              <div className="p-4 bg-green-100 rounded-lg shadow-sm">
                <h5 className="font-bold text-green-800 mb-2">Co-op and Internship Programs</h5>
                <p className="text-green-700 text-sm">If your program includes a co-op or internship component, you'll need a co-op work permit in addition to your study permit. This is usually applied for at the same time as your study permit.</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-4 text-lg flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Post-Graduation Work Permit (PGWP)</span>
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h5 className="font-bold text-blue-800 mb-2">Eligibility</h5>
                <ul className="list-disc list-inside text-blue-700 text-sm space-y-1">
                  <li>Graduated from a DLI in Canada.</li>
                  <li>Studied full-time for at least 8 months.</li>
                  <li>Degree, diploma, or certificate from an eligible program.</li>
                  <li>Apply within 180 days of receiving written confirmation of program completion.</li>
                </ul>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h5 className="font-bold text-blue-800 mb-2">PGWP Duration</h5>
                <ul className="list-disc list-inside text-blue-700 text-sm space-y-1">
                  <li>**Program length less than 8 months:** Not eligible.</li>
                  <li>**Program length 8 months to less than 2 years:** PGWP valid for the same length as your study program.</li>
                  <li>**Program length 2 years or more:** PGWP valid for 3 years.</li>
                  <li>**Multiple programs combined:** If you completed more than one program, your PGWP could be valid for up to 3 years.</li>
                </ul>
              </div>
              <div className="p-4 bg-blue-100 rounded-lg shadow-sm">
                <h5 className="font-bold text-blue-800 mb-2">Benefits of PGWP</h5>
                <p className="text-blue-700 text-sm">The PGWP allows international graduates to gain valuable Canadian work experience, which can help them qualify for permanent residence through programs like Express Entry.</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400">
            <h4 className="font-semibold text-purple-800 mb-4 text-lg flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span>Pathways to Permanent Residency</span>
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h5 className="font-bold text-purple-800 mb-2">Express Entry</h5>
                <p className="text-purple-700 text-sm">Manages applications for skilled workers. Canadian work experience gained through PGWP significantly boosts Comprehensive Ranking System (CRS) score.</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h5 className="font-bold text-purple-800 mb-2">Provincial Nominee Programs (PNP)</h5>
                <p className="text-purple-700 text-sm">Provinces and territories can nominate individuals who meet specific labor market needs. Many PNPs have streams specifically for international graduates.</p>
              </div>
              <div className="p-4 bg-purple-100 rounded-lg shadow-sm">
                <h5 className="font-bold text-purple-800 mb-2">Other Programs</h5>
                <p className="text-purple-700 text-sm">Rural and Northern Immigration Pilot, Atlantic Immigration Program, and Quebec immigration programs are other potential avenues for permanent residency.</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 bg-white dark:bg-gray-900">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-8 sm:mb-12 leading-tight">
        Your Comprehensive <span className="text-red-600">Canada</span> Study Guide
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
        {/* Sidebar Navigation */}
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
        </div>

        {/* Main Content Area */}
        <main className="w-full lg:w-3/4 bg-white rounded-3xl shadow-xl p-4 sm:p-6 lg:p-8">
          {sections.map(
            (section) =>
              activeSection === section.id && (
                <section key={section.id} id={section.id} className="fade-in">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <div className="flex-shrink-0">{section.icon}</div>
                    <span>{section.title}</span>
                  </h2>
                  {section.content}
                </section>
              )
          )}
        </main>
      </div>
    </div>
  )
}

export default CanadaStudyGuide
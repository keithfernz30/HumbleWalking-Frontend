"use client"

import type React from "react"
import { useState } from "react"
import {
  Home,
  FileText,
  Euro,
  TrendingUp,
  Briefcase,
  Languages,
  Thermometer,
  Bus,
  GraduationCap,
  MapPin,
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

const GermanyStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("economic")

  const sections: Section[] = [
    {
      id: "economic",
      title: "Economic Environment",
      icon: <TrendingUp className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-800 mb-4 text-lg">GDP & Economic Overview</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">GDP</span>
                  <span className="font-bold text-blue-600">$4.5T USD</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">GDP Growth Rate</span>
                  <span className="font-bold text-green-600">+0.2%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">GDP per Capita</span>
                  <span className="font-bold text-blue-600">$53,770</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">Inflation Rate</span>
                  <span className="font-bold text-indigo-600">2.5%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">Unemployment</span>
                  <span className="font-bold text-green-600">5.7%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">Average Income</span>
                  <span className="font-bold text-blue-600">€49,200</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg border-l-4 border-indigo-400">
            <h4 className="font-semibold text-indigo-800 mb-4 text-lg">Income Distribution</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="font-medium">Gini Index</span>
                <span className="font-bold text-indigo-600">31.9 (Relatively low inequality)</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">11.6%</div>
                  <div className="text-sm text-red-700">Top 1%</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">36.3%</div>
                  <div className="text-sm text-blue-700">Top 10%</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">24.5%</div>
                  <div className="text-sm text-purple-700">Bottom 50%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
            <h4 className="font-semibold text-green-800 mb-4 text-lg flex items-center space-x-2">
              <Building2 className="w-5 h-5" />
              <span>Major Industries</span>
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                "Automotive",
                "Machinery",
                "Chemicals",
                "Electrical Equipment",
                "Pharmaceuticals",
                "Renewable Energy",
                "Information Technology",
                "Biotechnology",
                "Logistics",
                "Environmental Tech",
              ].map((industry, index) => (
                <div key={index} className="bg-white p-3 rounded-lg text-center shadow-sm">
                  <span className="text-sm font-medium text-gray-700">{industry}</span>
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
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">400+</div>
              <p className="text-lg font-semibold">Total Universities</p>
              <p className="text-blue-100 mt-1">100+ Public + 300+ Private/Applied Sciences</p>
            </div>
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">3M+</div>
              <p className="text-lg font-semibold">Total Students</p>
              <p className="text-indigo-100 mt-1">400,000+ International</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">9th</div>
              <p className="text-lg font-semibold">Global Innovation</p>
              <p className="text-purple-100 mt-1">Among 133 economies</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Technical University of Munich (TUM)",
                ranking: "#1 in Germany",
                students: "50,000",
                location: "Munich",
                specialties: ["Engineering", "Natural Sciences", "Life Sciences"],
              },
              {
                name: "Ludwig Maximilian University of Munich (LMU)",
                ranking: "Top 50 Global",
                students: "52,000",
                location: "Munich",
                specialties: ["Humanities", "Social Sciences", "Medicine"],
              },
              {
                name: "Heidelberg University",
                ranking: "Top 100 Global",
                students: "30,000",
                location: "Heidelberg",
                specialties: ["Medicine", "Law", "Natural Sciences"],
              },
              {
                name: "Humboldt University of Berlin",
                ranking: "Top 150 Global",
                students: "38,000",
                location: "Berlin",
                specialties: ["Arts & Humanities", "Social Sciences", "Law"],
              },
              {
                name: "RWTH Aachen University",
                ranking: "Leading Technical University",
                students: "47,000",
                location: "Aachen",
                specialties: ["Engineering", "Computer Science", "Physics"],
              },
              {
                name: "Free University of Berlin",
                ranking: "Strong Research Focus",
                students: "38,000",
                location: "Berlin",
                specialties: ["Humanities", "Social Sciences", "Natural Sciences"],
              },
            ].map((university, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="mb-4">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {university.ranking}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{university.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{university.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{university.students} students</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {university.specialties.map((specialty, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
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
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <span className="text-2xl">🇩🇪</span>
                </div>
                <h4 className="font-semibold text-green-800 text-lg">German Programs</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg">
                  <h5 className="font-bold text-green-800 mb-2">TestDaF/Goethe-Zertifikat Required</h5>
                  <p className="text-green-700 text-sm mb-3">Recognized German language proficiency tests</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>TestDaF:</span>
                      <span className="font-bold">TDN 4 in all sections</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Goethe-Zertifikat:</span>
                      <span className="font-bold">C1/C2 Level</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-lime-50 rounded-lg">
                  <h5 className="font-bold text-lime-800 mb-2">Alternative Options</h5>
                  <ul className="text-lime-700 text-sm space-y-1">
                    <li>• DSH (Deutsche Sprachprüfung für den Hochschulzugang)</li>
                    <li>• Telc Deutsch C1 Hochschule</li>
                    <li>• Previous education in German</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <span className="text-2xl">🇬🇧</span>
                </div>
                <h4 className="font-semibold text-blue-800 text-lg">English Programs</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg">
                  <h5 className="font-bold text-blue-800 mb-2">IELTS Requirements</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Overall Score:</span>
                      <span className="font-bold">6.0-7.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Each Section:</span>
                      <span className="font-bold">5.5-6.5</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-cyan-50 rounded-lg">
                  <h5 className="font-bold text-cyan-800 mb-2">TOEFL Requirements</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>iBT Score:</span>
                      <span className="font-bold">80-100</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Each Section:</span>
                      <span className="font-bold">20+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-400 to-green-500 text-white rounded-2xl p-8">
            <h4 className="text-2xl font-bold mb-6 text-center">Why Learn German?</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100M+</div>
                <p className="text-teal-100">German speakers worldwide</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">6</div>
                <p className="text-teal-100">Countries with German as official language</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">1st</div>
                <p className="text-teal-100">Most common native language in Europe</p>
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
              <div className="text-3xl font-bold mb-2">~90%</div>
              <p className="text-lg font-semibold">Visa Success Rate for Indian Students</p>
              <p className="text-white-100 mt-2">Germany is a popular destination for international students</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Visa Application Timeline</h4>
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Appointment Booking",
                  description: "Book an appointment at the German Embassy/Consulate (can take months)",
                  duration: "2-4 months prior",
                  color: "purple",
                },
                {
                  step: "2",
                  title: "Document Preparation",
                  description: "Gather all required documents including acceptance letter, blocked account proof",
                  duration: "1-2 weeks",
                  color: "indigo",
                },
                {
                  step: "3",
                  title: "Interview & Submission",
                  description: "Attend the visa interview and submit your application",
                  duration: "1 day",
                  color: "blue",
                },
                {
                  step: "4",
                  title: "Processing Period",
                  description: "Immigration office reviews your application",
                  duration: "4-6 weeks (can vary)",
                  color: "green",
                },
                {
                  step: "5",
                  title: "Decision & Collection",
                  description: "Receive decision and collect your visa if approved",
                  duration: "1-3 days",
                  color: "teal",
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
                  "Valid passport (6+ months validity)",
                  "University admission letter",
                  "Proof of financial resources (Blocked Account: €11,208 for 1 year)",
                  "Health insurance coverage (e.g., public/private insurance)",
                  "Academic transcripts & certificates",
                  "Language proficiency proof (German/English)",
                  "CV and Letter of Motivation",
                  "Travel insurance (for initial entry)",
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
                  "Apply 3-6 months before study start",
                  "Book embassy appointment well in advance",
                  "Ensure all documents are translated into German/English",
                  "Prepare thoroughly for the visa interview",
                  "Keep original documents and copies ready",
                  "Track application status online (if available)",
                  "Consider opening a blocked account early",
                  "Understand post-arrival registration requirements",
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
                type: "Student Dormitories ( Studentenwohnheim )",
                price: "€250-450/month",
                pros: ["Affordable", "Utilities included", "Social environment", "Close to university"],
                cons: ["High demand", "Limited availability", "Basic facilities"],
                color: "blue",
                icon: <Building2 className="w-6 h-6" />,
              },
              {
                type: "Shared Apartments ( WG - Wohngemeinschaft )",
                price: "€300-600/month",
                pros: ["Cost-effective", "Cultural exchange", "Shared utilities", "More freedom"],
                cons: ["Roommate compatibility", "Shared responsibilities", "Finding suitable WG can be competitive"],
                color: "indigo",
                icon: <Users className="w-6 h-6" />,
              },
              {
                type: "Private Apartments/Studios",
                price: "€400-800+/month",
                pros: ["Complete privacy", "Own kitchen/bathroom", "Flexible lifestyle", "Can be furnished"],
                cons: ["Higher cost", "Utilities often separate", "Requires more effort to find"],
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
                        <li key={i} className="flex items-center space-x-2 text-sm">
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
                        <li key={i} className="flex items-center space-x-2 text-sm">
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
                { city: "Munich", range: "€500-900+", level: "Very High", color: "red" },
                { city: "Berlin", range: "€400-750", level: "High", color: "orange" },
                { city: "Hamburg", range: "€350-700", level: "High", color: "red" },
                { city: "Cologne", range: "€300-600", level: "Medium", color: "orange" },
                { city: "Frankfurt", range: "€400-750", level: "High", color: "red" },
                { city: "Leipzig", range: "€250-450", level: "Low", color: "green" },
                { city: "Dresden", range: "€250-450", level: "Low", color: "green" },
                { city: "Stuttgart", range: "€350-650", level: "Medium", color: "orange" },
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
      icon: <Euro className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span>Public Universities</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <span className="font-medium">Bachelor's Degree</span>
                  <span className="font-bold text-green-600">Mostly Free (Semester Contribution only)</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <span className="font-medium">Master's Degree</span>
                  <span className="font-bold text-green-600">Mostly Free (Semester Contribution only)</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <span className="font-medium">Doctoral Degree</span>
                  <span className="font-bold text-green-600">Mostly Free (Semester Contribution only)</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <span className="font-medium">Semester Contribution</span>
                  <span className="font-bold text-green-600">€100-350/semester</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <Building2 className="w-6 h-6 text-purple-600" />
                <span>Private Universities</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium">Bachelor's Degree</span>
                  <span className="font-bold text-purple-600">€5,000-20,000/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium">Master's Degree</span>
                  <span className="font-bold text-purple-600">€6,000-30,000/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium">MBA Programs</span>
                  <span className="font-bold text-purple-600">€15,000-45,000+/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-100 rounded-lg">
                  <span className="font-medium">Application Fee</span>
                  <span className="font-bold text-purple-600">€50-150+</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Monthly Living Expenses</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { category: "Accommodation", amount: "€250-800", icon: <Home className="w-5 h-5" />, color: "blue" },
                {
                  category: "Food & Groceries",
                  amount: "€150-300",
                  icon: <Heart className="w-5 h-5" />,
                  color: "indigo",
                },
                { category: "Transportation", amount: "€30-70", icon: <Bus className="w-5 h-5" />, color: "purple" },
                {
                  category: "Books & Materials",
                  amount: "€30-70",
                  icon: <GraduationCap className="w-5 h-5" />,
                  color: "pink",
                },
                {
                  category: "Personal Expenses",
                  amount: "€100-200",
                  icon: <CreditCard className="w-5 h-5" />,
                  color: "red",
                },
                {
                  category: "Health Insurance",
                  amount: "€110-120 (Public)",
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
                { name: "DAAD Scholarships", coverage: "Various, often full funding", deadline: "Varies (Sept-Mar)" },
                { name: "Erasmus+ Program", coverage: "Mobility grants for exchange", deadline: "Varies" },
                { name: "Deutschlandstipendium", coverage: "€300/month for talented students", deadline: "Varies" },
                { name: "Heinrich Böll Foundation", coverage: "Full funding for graduate studies", deadline: "Mar/Sept" },
                { name: "Friedrich Ebert Foundation", coverage: "Support for committed students", deadline: "Varies" },
                { name: "University-Specific Scholarships", coverage: "Varies by institution/program", deadline: "Varies" },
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
      id: "transport",
      title: "Transportation",
      icon: <Bus className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                type: "U-Bahn (Subway)",
                cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Stuttgart"],
                cost: "€2.80-3.50/single ticket",
                icon: "🚇",
                color: "blue",
              },
              {
                type: "S-Bahn (Suburban Train)",
                cities: ["Major metropolitan areas"],
                cost: "Included in public transport tickets",
                icon: "🚆",
                color: "indigo",
              },
              {
                type: "Tram/Bus Networks",
                cities: ["All cities and towns", "Extensive local coverage"],
                cost: "€2.00-3.00/single ticket",
                icon: "🚌",
                color: "purple",
              },
              {
                type: "Regional & Long-distance Trains (Deutsche Bahn)",
                cities: ["ICE High-speed", "Regionalbahn (RB)", "Regional-Express (RE)"],
                cost: "Varies by distance & type",
                icon: "🚄",
                color: "pink",
              },
              {
                type: "Student Semester Ticket",
                cities: ["Most universities"],
                cost: "Included in Semester Contribution (often)",
                icon: "🎓",
                color: "green",
              },
              {
                type: "Bicycles",
                cities: ["Very popular in all cities"],
                cost: "Purchase: €100-500, Rental: €10-15/day",
                icon: "🚴",
                color: "teal",
              },
            ].map((transport, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{transport.icon}</div>
                  <h4 className="text-xl font-bold text-gray-800">{transport.type}</h4>
                </div>

                <div className="space-y-2 mb-4">
                  <h5 className="font-semibold text-gray-700">Available in:</h5>
                  <div className="flex flex-wrap gap-2">
                    {transport.cities.map((city, i) => (
                      <span key={i} className={`px-2 py-1 bg-${transport.color}-100 text-${transport.color}-700 rounded-full text-xs`}>
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold text-gray-700 mb-2">Typical Cost:</h5>
                  <div className={`text-xl font-bold text-${transport.color}-600`}>{transport.cost}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-300 to-cyan-500 text-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-6 text-center">Important Transportation Tips</h4>
            <ul className="space-y-3 list-disc list-inside text-lg">
              <li>
                The <strong className="font-bold">Semester Ticket (Semesterticket)</strong> is often included in your semester contribution and allows free travel on public transport within your region.
              </li>
              <li>
                Consider purchasing a <strong className="font-bold">BahnCard</strong> if you plan to travel frequently by train across Germany, as it offers discounts.
              </li>
              <li>
                <strong className="font-bold">Cycling</strong> is a very popular and environmentally friendly way to get around German cities. Many cities have excellent bike lanes.
              </li>
              <li>
                Use apps like <strong className="font-bold">DB Navigator</strong> (for trains) and local public transport apps (e.g., MVG, BVG) for planning routes and buying tickets.
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "climate",
      title: "Climate & Weather",
      icon: <Thermometer className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-sky-400 to-blue-600 text-white rounded-2xl p-8 ">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">Temperate Climate with Four Distinct Seasons</h3>
              <p className="text-lg text-sky-100">
                Germany experiences a temperate climate with warm summers and cold, snowy winters.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                season: "Spring (März - Mai)",
                description: "Mild temperatures, blossoming trees, increasing sunshine. Can still be chilly.",
                temp: "5°C to 15°C",
                icon: "🌷",
                color: "green",
              },
              {
                season: "Summer (Juni - August)",
                description: "Warm to hot, with occasional thunderstorms. Ideal for outdoor activities.",
                temp: "18°C to 30°C",
                icon: "☀️",
                color: "yellow",
              },
              {
                season: "Autumn (September - November)",
                description: "Cooler, with vibrant fall foliage. Often rainy and misty.",
                temp: "8°C to 15°C",
                icon: "🍂",
                color: "orange",
              },
              {
                season: "Winter (Dezember - Februar)",
                description: "Cold, with frequent snow, especially in southern and eastern regions. Below freezing.",
                temp: "-5°C to 5°C",
                icon: "❄️",
                color: "blue",
              },
            ].map((season, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{season.icon}</div>
                  <h4 className="text-xl font-bold text-gray-800">{season.season}</h4>
                </div>
                <p className="text-gray-600 text-sm mb-3">{season.description}</p>
                <div className={`text-lg font-bold text-${season.color}-600 text-center`}>Avg. Temp: {season.temp}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Regional Climate Variations</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-400">
                <h5 className="font-bold text-red-800 mb-2">Southern Germany (Bavaria, Baden-Württemberg)</h5>
                <p className="text-gray-700">
                  Generally colder winters with more snow due to proximity to the Alps. Summers can be quite warm.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
                <h5 className="font-bold text-green-800 mb-2">Northern Germany (Coastal regions)</h5>
                <p className="text-gray-700">
                  Milder winters and cooler summers, with more influence from the North Sea and Baltic Sea, leading to more rainfall.
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400">
                <h5 className="font-bold text-blue-800 mb-2">Eastern Germany (Brandenburg, Saxony)</h5>
                <p className="text-gray-700">
                  More continental climate with colder, drier winters and hotter summers compared to the west.
                </p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400">
                <h5 className="font-bold text-yellow-800 mb-2">Western Germany (NRW, Rhineland-Palatinate)</h5>
                <p className="text-gray-700">
                  Influenced by the Atlantic, resulting in milder temperatures year-round and more consistent rainfall.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "career",
      title: "Career Opportunities",
      icon: <Briefcase className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-2xl p-8 ">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">Strong Job Market for Skilled Professionals</h3>
              <p className="text-lg text-green-100">
                Germany boasts a robust economy and high demand for qualified workers, especially in STEM fields.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">In-Demand Sectors & Roles</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { sector: "Engineering", roles: ["Mechanical", "Automotive", "Electrical", "Software"] },
                { sector: "IT & Digital", roles: ["Software Developer", "Data Scientist", "Cybersecurity", "AI Specialist"] },
                { sector: "Healthcare", roles: ["Doctors", "Nurses", "Medical Researchers"] },
                { sector: "Science & Research", roles: ["Biotechnology", "Chemistry", "Physics"] },
                { sector: "Skilled Trades", roles: ["Mechatronics", "Electronics", "Craftsmanship"] },
                { sector: "Business & Management", roles: ["Supply Chain", "Finance", "Marketing (with German)"] },
              ].map((item, index) => (
                <div key={index} className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-400">
                  <h5 className="font-bold text-blue-800 mb-3 text-lg">{item.sector}</h5>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    {item.roles.map((role, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle className="w-3 h-3 text-blue-500" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Post-Study Work Options</h4>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
                <h5 className="font-bold text-green-800 mb-2 flex items-center space-x-2">
                  <Clock className="w-5 h-5" /> <span>Job Seeker Visa Extension</span>
                </h5>
                <p className="text-gray-700">
                  International graduates can extend their residence permit for up to <strong className="font-bold">18 months</strong> to seek employment relevant to their qualification.
                </p>
                <ul className="list-disc list-inside text-sm mt-3 text-gray-600">
                  <li>Must find a job within this period.</li>
                  <li>Proof of financial means required for the extension period.</li>
                </ul>
              </div>
              <div className="bg-teal-50 p-6 rounded-lg border-l-4 border-teal-400">
                <h5 className="font-bold text-teal-800 mb-2 flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" /> <span>EU Blue Card</span>
                </h5>
                <p className="text-gray-700">
                  Highly-qualified international graduates can apply for an EU Blue Card, offering a fast track to permanent residency.
                </p>
                <ul className="list-disc list-inside text-sm mt-3 text-gray-600">
                  <li>Requires a university degree and a job offer with a minimum gross annual salary (currently approx. €45,300, lower for shortage occupations).</li>
                  <li>Facilitates family reunification and allows travel within the Schengen area.</li>
                </ul>
              </div>
              <div className="bg-cyan-50 p-6 rounded-lg border-l-4 border-cyan-400">
                <h5 className="font-bold text-cyan-800 mb-2 flex items-center space-x-2">
                  <Star className="w-5 h-5" /> <span>Permanent Residency (Niederlassungserlaubnis)</span>
                </h5>
                <p className="text-gray-700">
                  After working for a certain period on a regular work permit or EU Blue Card, graduates can apply for permanent residency.
                </p>
                <ul className="list-disc list-inside text-sm mt-3 text-gray-600">
                  <li>Typically after 21-33 months with an EU Blue Card, or longer for other work permits.</li>
                  <li>Requires sufficient German language skills (B1 for most cases).</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Tips for Job Seeking</h4>
            <ul className="space-y-3 list-disc list-inside text-lg text-gray-700">
              <li>
                <strong className="font-bold">Learn German:</strong> Essential for most job roles, especially outside of IT/Tech. Aim for B2/C1.
              </li>
              <li>
                <strong className="font-bold">Networking:</strong> Attend career fairs, university events, and connect on LinkedIn.
              </li>
              <li>
                <strong className="font-bold">Internships:</strong> Gain practical experience during your studies.
              </li>
              <li>
                <strong className="font-bold">University Career Services:</strong> Utilize their resources for job search, CV checks, and interview preparation.
              </li>
              <li>
                <strong className="font-bold">Online Job Portals:</strong> LinkedIn, Xing, StepStone, Indeed, Jobware are popular.
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <header className="bg-gradient-to-r from-gray-700 to-gray-900 p-8 text-white text-center">
          <h1 className="text-4xl font-extrabold mb-2">Germany Study Guide</h1>
          <p className="text-gray-300 text-xl">Your comprehensive resource for studying in Germany</p>
        </header>

        <div className="flex flex-col lg:flex-row">
          <nav className="w-full lg:w-1/4 bg-gray-800 p-6">
            <ul className="space-y-4">
              {sections.map((section) => (
                <li key={section.id}>
                  <button
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center space-x-3 w-full py-3 px-4 rounded-lg transition-all duration-200 ${
                      activeSection === section.id
                        ? "bg-blue-600 text-white shadow-lg"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white"
                    }`}
                  >
                    {section.icon}
                    <span className="font-medium">{section.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <main className="w-full lg:w-3/4 p-8 bg-gray-50">
            {sections.map(
              (section) =>
                activeSection === section.id && (
                  <section key={section.id} className="fade-in">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-blue-500 pb-3">
                      {section.title}
                    </h2>
                    {section.content}
                  </section>
                )
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default GermanyStudyGuide
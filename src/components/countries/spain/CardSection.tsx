"use client"

import type React from "react"
import { useState } from "react"
import {
  Calendar,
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

const SpainStudyGuide = () => {
  const [activeSection, setActiveSection] = useState<string>("economic")

  const sections: Section[] = [
    {
      id: "economic",
      title: "Economic Environment",
      icon: <TrendingUp className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400">
            <h4 className="font-semibold text-orange-800 mb-4 text-lg">GDP & Economic Overview</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">GDP</span>
                  <span className="font-bold text-orange-600">$1.8T USD</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">GDP Growth Rate</span>
                  <span className="font-bold text-green-600">+2.5%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">GDP per Capita</span>
                  <span className="font-bold text-orange-600">$36,190</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">Inflation Rate</span>
                  <span className="font-bold text-amber-600">2.2%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">Unemployment</span>
                  <span className="font-bold text-red-600">11.1%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span className="font-medium text-gray-700">Average Income</span>
                  <span className="font-bold text-orange-600">€35,579</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-400">
            <h4 className="font-semibold text-amber-800 mb-4 text-lg">Income Distribution</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="font-medium dark:text-black">Gini Index</span>
                <span className="font-bold text-amber-600">33.9 (Moderate inequality)</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">12.1%</div>
                  <div className="text-sm text-red-700">Top 1%</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">34.17%</div>
                  <div className="text-sm text-orange-700">Top 10%</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">21.23%</div>
                  <div className="text-sm text-yellow-700">Bottom 50%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-400">
            <h4 className="font-semibold text-red-800 mb-4 text-lg flex items-center space-x-2">
              <Building2 className="w-5 h-5" />
              <span>Major Industries</span>
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                "Aerospace",
                "Automotive",
                "Tourism",
                "Renewable Energy",
                "Technology",
                "Agri-food",
                "Chemical",
                "Life Sciences",
                "Logistics",
                "Audiovisual",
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
            <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">76</div>
              <p className="text-lg font-semibold">Total Universities</p>
              <p className="text-orange-100 mt-1">50 Public + 26 Private</p>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">1.6M</div>
              <p className="text-lg font-semibold">Total Students</p>
              <p className="text-amber-100 mt-1">40,000+ International</p>
            </div>
            <div className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">28th</div>
              <p className="text-lg font-semibold">Global Innovation</p>
              <p className="text-yellow-100 mt-1">Among 133 economies</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Universidad Complutense Madrid",
                ranking: "#1 in Spain",
                students: "86,000",
                location: "Madrid",
                specialties: ["Medicine", "Law", "Literature"],
              },
              {
                name: "Universidad de Barcelona",
                ranking: "Top 5 Global",
                students: "63,000",
                location: "Barcelona",
                specialties: ["Research", "Sciences", "Humanities"],
              },
              {
                name: "Universidad Autónoma Madrid",
                ranking: "Top 200 Global",
                students: "36,000",
                location: "Madrid",
                specialties: ["Medicine", "Sciences", "Economics"],
              },
              {
                name: "IE University",
                ranking: "Top Business School",
                students: "7,000",
                location: "Madrid & Segovia",
                specialties: ["Business", "Innovation", "Entrepreneurship"],
              },
              {
                name: "Universidad Pompeu Fabra",
                ranking: "Top Young University",
                students: "16,000",
                location: "Barcelona",
                specialties: ["Economics", "Political Science", "Communication"],
              },
              {
                name: "Universidad Carlos III Madrid",
                ranking: "Top Engineering",
                students: "21,000",
                location: "Madrid",
                specialties: ["Engineering", "Technology", "Social Sciences"],
              },
            ].map((university, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="mb-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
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
                      <span key={i} className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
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
            <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <span className="text-2xl dark:text-black">🇪🇸</span>
                </div>
                <h4 className="font-semibold text-orange-800 text-lg">Spanish Programs</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg">
                  <h5 className="font-bold text-orange-800 mb-2">DELE Test Required</h5>
                  <p className="text-orange-700 text-sm mb-3">Diploma de Español como Lengua Extranjera</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="dark:text-black">Undergraduate:</span>
                      <span className="font-bold dark:text-black">B2 Level</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="dark:text-black">Graduate:</span>
                      <span className="font-bold dark:text-black">C1-C2 Level</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg">
                  <h5 className="font-bold text-amber-800 mb-2">Alternative Options</h5>
                  <ul className="text-amber-700 text-sm space-y-1">
                    <li>• Previous education in Spanish</li>
                    <li>• University language courses</li>
                    <li>• Preparatory programs available</li>
                  </ul>
                </div>
              </div>
            </div>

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
                      <span className="dark:text-black">Overall Score:</span>
                      <span className="font-bold dark:text-black">6.0-6.5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="dark:text-black">Each Section:</span>
                      <span className="font-bold dark:text-black">5.5-6.0</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h5 className="font-bold text-green-800 mb-2">TOEFL Requirements</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="dark:text-black">iBT Score:</span>
                      <span className="font-bold dark:text-black">80-90</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="dark:text-black">Each Section:</span>
                      <span className="font-bold dark:text-black">20+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-2xl p-8">
            <h4 className="text-2xl font-bold mb-6 text-center">Why Learn Spanish?</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">300M+</div>
                <p className="text-yellow-100">Spanish speakers worldwide</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">21</div>
                <p className="text-yellow-100">Countries with Spanish as official language</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">2nd</div>
                <p className="text-yellow-100">Most spoken language globally</p>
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
          <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl p-8 ">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">84.5%</div>
              <p className="text-lg font-semibold">Visa Success Rate for Indian Students</p>
              <p className="text-white-100 mt-2">One of the highest success rates in Europe</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Visa Application Timeline</h4>
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Document Preparation",
                  description: "Gather all required documents including acceptance letter, financial proof",
                  duration: "1-2 weeks",
                  color: "orange",
                },
                {
                  step: "2",
                  title: "Application Submission",
                  description: "Submit your application at the Spanish consulate",
                  duration: "1 day",
                  color: "orange",
                },
                {
                  step: "3",
                  title: "Processing Period",
                  description: "Immigration office reviews your application (maximum 30 days by law)",
                  duration: "15-30 days",
                  color: "orange",
                },
                {
                  step: "4",
                  title: "Decision & Collection",
                  description: "Receive decision and collect your visa if approved",
                  duration: "1-3 days",
                  color: "orange",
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
            <div className="bg-orange-50 p-6 rounded-lg">
              <h4 className="text-lg font-bold text-orange-800 mb-4 flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Required Documents</span>
              </h4>
              <ul className="space-y-2">
                {[
                  "Valid passport (6+ months validity)",
                  "University acceptance letter",
                  "Proof of financial resources (€6,000+)",
                  "Health insurance coverage",
                  "Academic transcripts & certificates",
                  "Language proficiency proof",
                  "Criminal background check",
                  "Medical certificate",
                ].map((doc, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700 text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 p-6 rounded-lg">
              <h4 className="text-lg font-bold text-amber-800 mb-4 flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Processing Tips</span>
              </h4>
              <ul className="space-y-2">
                {[
                  "Apply 2-3 months before travel date",
                  "Book appointment early (high demand)",
                  "Ensure all documents are translated",
                  "Keep original documents ready",
                  "Prepare for possible interview",
                  "Track application status online",
                  "Have backup financial documents",
                  "Consider visa insurance",
                ].map((tip, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <ArrowRight className="w-4 h-4 text-amber-500" />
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
                type: "On-Campus Housing",
                price: "€300-600/month",
                pros: ["Furnished rooms", "Utilities included", "Social environment", "Close to campus"],
                cons: ["Limited availability", "Less privacy", "Strict rules"],
                color: "orange",
                icon: <Building2 className="w-6 h-6" />,
              },
              {
                type: "Shared Apartments",
                price: "€250-450/month",
                pros: ["Cost-effective", "Cultural exchange", "Shared utilities", "More freedom"],
                cons: ["Roommate compatibility", "Shared spaces", "Joint responsibility"],
                color: "amber",
                icon: <Users className="w-6 h-6" />,
              },
              {
                type: "Private Studios",
                price: "€400-800/month",
                pros: ["Complete privacy", "Own kitchen", "No sharing", "Flexible lifestyle"],
                cons: ["Higher cost", "Utilities separate", "Can be isolating"],
                color: "yellow",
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
                { city: "Madrid", range: "€400-800", level: "High", color: "red" },
                { city: "Barcelona", range: "€350-750", level: "High", color: "orange" },
                { city: "Valencia", range: "€250-500", level: "Medium", color: "yellow" },
                { city: "Seville", range: "€200-450", level: "Low", color: "red" },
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
                <GraduationCap className="w-6 h-6 text-red-600" />
                <span>Public Universities</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                  <span className="font-medium text-black">Bachelor's Degree</span>
                  <span className="font-bold text-red-600">€1,200/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                  <span className="font-medium text-black">Master's Degree</span>
                  <span className="font-bold text-red-600">€1,800/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                  <span className="font-medium text-black">Doctoral Degree</span>
                  <span className="font-bold text-red-600">€3,300/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                  <span className="font-medium text-black">Application Fee</span>
                  <span className="font-bold text-red-600">€30-150</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <Building2 className="w-6 h-6 text-red-600" />
                <span>Private Universities</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-amber-100 rounded-lg">
                  <span className="font-medium text-black">Bachelor's Degree</span>
                  <span className="font-bold text-red-600">€6,000-20,000/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-amber-100 rounded-lg">
                  <span className="font-medium text-black">Master's Degree</span>
                  <span className="font-bold text-red-600">€8,000-25,000/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-amber-100 rounded-lg">
                  <span className="font-medium text-black">MBA Programs</span>
                  <span className="font-bold text-red-600">€15,000-40,000/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-amber-100 rounded-lg">
                  <span className="font-medium text-black">Application Fee</span>
                  <span className="font-bold text-red-600">€200+</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Monthly Living Expenses</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { category: "Accommodation", amount: "€250-800", icon: <Home className="w-5 h-5" />, color: "red" },
                {
                  category: "Food & Groceries",
                  amount: "€200-400",
                  icon: <Heart className="w-5 h-5" />,
                  color: "orange",
                },
                { category: "Transportation", amount: "€20-50", icon: <Bus className="w-5 h-5" />, color: "yellow" },
                {
                  category: "Books & Materials",
                  amount: "€50-100",
                  icon: <GraduationCap className="w-5 h-5" />,
                  color: "red",
                },
                {
                  category: "Personal Expenses",
                  amount: "€100-200",
                  icon: <CreditCard className="w-5 h-5" />,
                  color: "orange",
                },
                {
                  category: "Health Insurance",
                  amount: "€50-100",
                  icon: <Heart className="w-5 h-5" />,
                  color: "yellow",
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

          <div className="bg-gradient-to-r  from-orange-300 to-orange-500 text-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-6 text-center">Available Scholarships</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Erasmus Mundus", coverage: "Full tuition + stipend", deadline: "Dec-Feb" },
                { name: "MAEC-AECID", coverage: "Tuition + allowance", deadline: "Mar-Apr" },
                { name: "La Caixa Foundation", coverage: "Full coverage", deadline: "Jan-Feb" },
                { name: "Santander Scholarships", coverage: "Partial funding", deadline: "Varies" },
                { name: "UIMP Scholarships", coverage: "Merit-based", deadline: "Apr-Jun" },
                { name: "University Specific", coverage: "Varies", deadline: "Varies" },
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
                type: "Metro Systems",
                cities: ["Madrid", "Barcelona", "Valencia", "Seville"],
                cost: "€1.50-2.00",
                icon: "🚇",
                color: "red",
              },
              {
                type: "Bus Networks",
                cities: ["All major cities", "Inter-city routes"],
                cost: "€1.40-2.00",
                icon: "🚌",
                color: "orange",
              },
              {
                type: "Train Services",
                cities: ["AVE High-speed", "Regional trains"],
                cost: "Varies by distance",
                icon: "🚄",
                color: "yellow",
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

                <div className="space-y-3">
                  <div className={`p-3 bg-${transport.color}-50 rounded-lg`}>
                    <p className="font-semibold text-gray-800 mb-1">Coverage:</p>
                    {transport.cities.map((city, i) => (
                      <span
                        key={i}
                        className={`inline-block px-2 py-1 bg-${transport.color}-100 text-${transport.color}-700 rounded text-xs mr-1 mb-1`}
                      >
                        {city}
                      </span>
                    ))}
                  </div>

                  <div className={`p-3 bg-${transport.color}-50 rounded-lg text-center`}>
                    <p className="font-semibold text-gray-800">Average Cost</p>
                    <p className={`text-xl font-bold text-${transport.color}-600`}>{transport.cost}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Monthly Transport Passes</h4>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { city: "Madrid", cost: "€54.60", features: ["Metro", "Bus", "Light Rail"] },
                { city: "Barcelona", cost: "€40.00", features: ["Metro", "Bus", "Tram"] },
                { city: "Valencia", cost: "€35.00", features: ["Metro", "Bus", "Tram"] },
                { city: "Seville", cost: "€30.00", features: ["Metro", "Bus", "Tram"] },
              ].map((city, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                  <h5 className="text-xl font-bold text-gray-800 mb-2">{city.city}</h5>
                  <div className="text-3xl font-bold text-blue-600 mb-3">{city.cost}</div>
                  <div className="space-y-1">
                    {city.features.map((feature, i) => (
                      <div key={i} className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-6 text-center">Student Transport Tips</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-bold mb-3">Money-Saving Tips:</h5>
                <ul className="space-y-2 text-green-100">
                  <li>• Get student discounts on monthly passes</li>
                  <li>• Use city-specific transport apps</li>
                  <li>• Consider bike-sharing programs</li>
                  <li>• Walk for short distances</li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold mb-3">Safety Tips:</h5>
                <ul className="space-y-2 text-green-100">
                  <li>• Be cautious of pickpocketing</li>
                  <li>• Keep belongings secure</li>
                  <li>• Avoid empty carriages at night</li>
                  <li>• Stay alert in crowded areas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "climate",
      title: "Climate & Culture",
      icon: <Thermometer className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400">
            <h4 className="font-semibold text-orange-800 mb-4 text-lg">Climate Overview</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-gray-700">Madrid</p>
                  <p className="text-sm text-gray-600">Continental - Hot summers, cold winters</p>
                  <p className="text-orange-600 font-semibold">Avg: 15°C | Summer: 32°C | Winter: 6°C</p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-gray-700">Barcelona</p>
                  <p className="text-sm text-gray-600">Mediterranean - Mild winters, warm summers</p>
                  <p className="text-orange-600 font-semibold">Avg: 18°C | Summer: 28°C | Winter: 10°C</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-gray-700">Seville</p>
                  <p className="text-sm text-gray-600">Hot Mediterranean - Very hot summers</p>
                  <p className="text-orange-600 font-semibold">Avg: 19°C | Summer: 36°C | Winter: 10°C</p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-gray-700">Valencia</p>
                  <p className="text-sm text-gray-600">Coastal Mediterranean - Perfect balance</p>
                  <p className="text-orange-600 font-semibold">Avg: 17°C | Summer: 30°C | Winter: 8°C</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                aspect: "Work-Life Balance",
                description: "Long lunches, family priorities, siesta culture",
                icon: "⚖️",
                color: "red",
              },
              {
                aspect: "Social Culture",
                description: "Personal relationships important, hierarchy respected",
                icon: "🤝",
                color: "orange",
              },
              {
                aspect: "Food Culture",
                description: "Late dining (9-10 PM), tapas tradition, regional cuisines",
                icon: "🥘",
                color: "yellow",
              },
              {
                aspect: "Festivals",
                description: "Rich tradition of local and national celebrations",
                icon: "🎉",
                color: "green",
              },
            ].map((culture, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{culture.icon}</div>
                  <h4 className="text-lg font-bold text-gray-800">{culture.aspect}</h4>
                </div>
                <p className="text-gray-600 text-sm text-center">{culture.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-6 text-center">Student Life in Spain</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-bold mb-4 flex items-center space-x-2">
                  <span>🎓</span>
                  <span>Academic Culture</span>
                </h5>
                <ul className="space-y-2 text-orange-100">
                  <li>• Practical education highly valued</li>
                  <li>• STEM subjects prioritized</li>
                  <li>• English skills important for global mobility</li>
                  <li>• Research opportunities available</li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold mb-4 flex items-center space-x-2">
                  <span>🌟</span>
                  <span>Lifestyle Tips</span>
                </h5>
                <ul className="space-y-2 text-orange-100">
                  <li>• Embrace the late dining culture</li>
                  <li>• Learn basic Spanish for daily life</li>
                  <li>• Participate in local festivals</li>
                  <li>• Enjoy outdoor café culture</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "work",
      title: "Work & Immigration",
      icon: <Briefcase className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold mb-2">87.7%</div>
              <p className="text-xl font-semibold">Employment Rate for Recent Graduates</p>
              <p className="text-green-100 mt-2">One of the highest in Europe</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-red-600" />
              <span>High-Demand Career Fields</span>
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { field: "Healthcare", icon: "🏥", demand: "95%" },
                { field: "Technology", icon: "💻", demand: "92%" },
                { field: "Engineering", icon: "⚙️", demand: "85%" },
                { field: "Business", icon: "💼", demand: "80%" },
                { field: "Tourism", icon: "✈️", demand: "78%" },
                { field: "Renewable Energy", icon: "🌱", demand: "75%" },
                { field: "Aerospace", icon: "🚀", demand: "70%" },
                { field: "Automotive", icon: "🚗", demand: "68%" },
                { field: "Hospitality", icon: "🏨", demand: "65%" },
                { field: "Education", icon: "📚", demand: "60%" },
              ].map((field, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-2xl mb-2">{field.icon}</div>
                  <h5 className="font-semibold text-gray-800 text-sm mb-1">{field.field}</h5>
                  <div className="text-lg font-bold text-green-600">{field.demand}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span>Post-Study Work Visa</span>
              </h4>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-semibold text-blue-800 mb-2">12-Month Extension</h5>
                  <p className="text-blue-700 text-sm mb-2">
                    Stay after graduation to seek employment or start business
                  </p>
                  <div className="text-2xl font-bold text-blue-600">€60-100</div>
                  <p className="text-xs text-blue-600">Application cost for Indian citizens</p>
                </div>

                <div className="space-y-2">
                  <h5 className="font-semibold text-gray-800">Requirements:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Completed degree in Spain</li>
                    <li>• Clean criminal record</li>
                    <li>• Proof of financial resources</li>
                    <li>• Valid health insurance</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <Star className="w-5 h-5 text-purple-600" />
                <span>Permanent Residency Path</span>
              </h4>
              <div className="space-y-4">
                {[
                  { step: "1", title: "Complete Studies", description: "Finish your degree in Spain" },
                  { step: "2", title: "Work Permit", description: "Obtain work and residence permit" },
                  { step: "3", title: "5-Year Residency", description: "Live and work legally for 5 years" },
                  { step: "4", title: "Apply for PR", description: "Submit permanent residency application" },
                ].map((step, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 text-sm">{step.title}</h5>
                      <p className="text-xs text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Work Hour Regulations</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { metric: "Standard Week", value: "40 hours", description: "Maximum weekly hours", icon: "📅" },
                { metric: "Daily Maximum", value: "9 hours", description: "Maximum daily hours", icon: "⏰" },
                { metric: "Rest Period", value: "12 hours", description: "Between workdays", icon: "😴" },
                { metric: "Overtime Limit", value: "80 hours/year", description: "Annual overtime cap", icon: "⚡" },
              ].map((regulation, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
                  <div className="text-3xl mb-2">{regulation.icon}</div>
                  <div className="text-2xl font-bold text-gray-800 mb-1">{regulation.value}</div>
                  <h5 className="font-semibold text-gray-700 mb-1">{regulation.metric}</h5>
                  <p className="text-xs text-gray-600">{regulation.description}</p>
                </div>
              ))}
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
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400">
            <h4 className="font-semibold text-orange-800 mb-3 text-lg">National Holidays 2025</h4>
            <p className="text-orange-700">
              Plan your academic year around Spain's national holidays and celebrations.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-red-500 to-orange-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Date</th>
                    <th className="px-6 py-4 text-left font-semibold">Holiday</th>
                    <th className="px-6 py-4 text-left font-semibold">Spanish Name</th>
                    <th className="px-6 py-4 text-left font-semibold">Type</th>
                    <th className="px-6 py-4 text-left font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      date: "1 January",
                      english: "New Year's Day",
                      spanish: "Año Nuevo",
                      type: "National",
                      notes: "Public holiday",
                    },
                    {
                      date: "6 January",
                      english: "Epiphany",
                      spanish: "Día de Reyes",
                      type: "Religious",
                      notes: "Three Kings Day",
                    },
                    {
                      date: "18 April",
                      english: "Good Friday",
                      spanish: "Viernes Santo",
                      type: "Religious",
                      notes: "Easter weekend",
                    },
                    {
                      date: "1 May",
                      english: "Labor Day",
                      spanish: "Día del Trabajador",
                      type: "National",
                      notes: "Workers' Day",
                    },
                    {
                      date: "15 August",
                      english: "Assumption of Mary",
                      spanish: "Asunción de la Virgen",
                      type: "Religious",
                      notes: "Summer holiday",
                    },
                    {
                      date: "12 October",
                      english: "National Day",
                      spanish: "Día de la Hispanidad",
                      type: "National",
                      notes: "Hispanic Day",
                    },
                    {
                      date: "1 November",
                      english: "All Saints' Day",
                      spanish: "Día de Todos los Santos",
                      type: "Religious",
                      notes: "Memorial day",
                    },
                    {
                      date: "6 December",
                      english: "Constitution Day",
                      spanish: "Día de la Constitución",
                      type: "National",
                      notes: "Democracy celebration",
                    },
                    {
                      date: "8 December",
                      english: "Immaculate Conception",
                      spanish: "Inmaculada Concepción",
                      type: "Religious",
                      notes: "Catholic holiday",
                    },
                    {
                      date: "25 December",
                      english: "Christmas Day",
                      spanish: "Navidad",
                      type: "Religious",
                      notes: "Christmas celebration",
                    },
                  ].map((holiday, index) => (
                    <tr
                      key={index}
                      className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-red-50 transition-colors duration-200`}
                    >
                      <td className="px-6 py-4 font-medium text-gray-800">{holiday.date}</td>
                      <td className="px-6 py-4 text-gray-700">{holiday.english}</td>
                      <td className="px-6 py-4 text-gray-700 italic">{holiday.spanish}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            holiday.type === "National" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {holiday.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{holiday.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
            <h4 className="font-bold text-yellow-800 mb-2 flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>Regional Variations</span>
            </h4>
            <p className="text-yellow-700">
              Each autonomous community in Spain may have additional regional holidays. Check with your local university
              for specific regional observances that may affect academic schedules. Popular regional holidays include
              Sant Jordi in Catalonia, Día de Andalucía in Andalusia, and Día de la Comunidad in Madrid.
            </p>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <span className="text-4xl">🇪🇸</span>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Complete Guide to Studying in Spain</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
          Everything you need to know about economics, education, visas, accommodation, and living in Spain
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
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
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {sections.map((section) => (
              <div key={section.id} className={activeSection === section.id ? "block" : "hidden"}>
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/20 rounded-xl">{section.icon}</div>
                    <h2 className="text-3xl font-bold">{section.title}</h2>
                  </div>
                </div>
                <div className="p-8">{section.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-12 bg-gradient-to-r from-red-600 to-orange-700 text-white rounded-2xl p-8 shadow-xl">
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Spanish Adventure?</h3>
          <p className="text-xl mb-8 text-red-100">
            Join thousands of international students who have chosen Spain for their education journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg">
              Start Your Application
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-red-600 transition-colors duration-300">
              Download Complete Guide
            </button>
          </div>
        </div>
      </div>

      {/* Important Note */}
      <div className="mt-8 bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
        <h4 className="font-bold text-gray-800 dark:text-white mb-2">Important Note</h4>
        <p className="text-gray-600 dark:text-gray-300">
          Always verify requirements with official university websites and Spanish government sources, as policies and
          requirements can change. This guide provides general information based on current data.
        </p>
      </div>
    </div>
  )
}

export default SpainStudyGuide

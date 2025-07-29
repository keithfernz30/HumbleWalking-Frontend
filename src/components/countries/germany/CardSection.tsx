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
  CheckCircle,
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
          <div className="bg-gray-800 p-6 rounded-lg border-l-4 border-blue-400">
            <h4 className="font-semibold text-blue-400 mb-4 text-lg">GDP & Economic Overview</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">GDP</span>
                  <span className="font-bold text-blue-400">$4.5T USD</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">GDP Growth</span>
                  <span className="font-bold text-green-400">+0.2%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Per Capita</span>
                  <span className="font-bold text-blue-400">$53,770</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Inflation</span>
                  <span className="font-bold text-purple-400">2.5%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Unemployment</span>
                  <span className="font-bold text-green-400">5.7%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Avg Income</span>
                  <span className="font-bold text-blue-400">€49,200</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border-l-4 border-purple-400">
            <h4 className="font-semibold text-purple-400 mb-4 text-lg">Major Industries</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Automotive",
                "Machinery", 
                "Chemicals",
                "IT",
                "Pharmaceuticals",
                "Renewable Energy",
              ].map((industry, index) => (
                <div key={index} className="bg-gray-700 p-3 rounded-lg text-center">
                  <span className="text-sm font-medium text-gray-300">{industry}</span>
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
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Technical University of Munich (TUM)",
                ranking: "#1 in Germany",
                students: "50,000",
                location: "Munich",
                specialties: ["Engineering", "Natural Sciences", "Life Sciences"],
              },
              {
                name: "Ludwig Maximilian University (LMU)",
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
                name: "RWTH Aachen University",
                ranking: "Leading Technical",
                students: "47,000",
                location: "Aachen",
                specialties: ["Engineering", "Computer Science", "Physics"],
              },
            ].map((university, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="mb-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {university.ranking}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{university.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{university.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>{university.students} students</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {university.specialties.map((specialty, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-900 text-blue-300 rounded-full text-xs">
                      {specialty}
                    </span>
                  ))}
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
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h4 className="font-semibold text-green-400 text-lg mb-4">German Programs</h4>
              <div className="space-y-3">
                <div className="p-3 bg-gray-700 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-300">TestDaF:</span>
                    <span className="font-bold text-green-400">TDN 4 all sections</span>
                  </div>
                </div>
                <div className="p-3 bg-gray-700 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Goethe:</span>
                    <span className="font-bold text-green-400">C1/C2 Level</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h4 className="font-semibold text-blue-400 text-lg mb-4">English Programs</h4>
              <div className="space-y-3">
                <div className="p-3 bg-gray-700 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-300">IELTS:</span>
                    <span className="font-bold text-blue-400">6.0-7.0</span>
                  </div>
                </div>
                <div className="p-3 bg-gray-700 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-300">TOEFL:</span>
                    <span className="font-bold text-blue-400">80-100</span>
                  </div>
                </div>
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
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h4 className="text-lg font-bold text-blue-400 mb-4">Required Documents</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Valid passport (6+ months)",
                "University admission letter",
                "Blocked Account (€11,208)",
                "Health insurance proof",
                "Academic transcripts",
                "Language proficiency proof",
                "CV and motivation letter",
                "Travel insurance",
              ].map((doc, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-gray-300 text-sm">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h4 className="text-lg font-bold text-purple-400 mb-4">Timeline</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Embassy Appointment</span>
                <span className="text-purple-400 font-bold">2-4 months prior</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Processing</span>
                <span className="text-purple-400 font-bold">4-6 weeks</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Success Rate</span>
                <span className="text-green-400 font-bold">~90%</span>
              </div>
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
                type: "Student Dormitories",
                price: "€250-450/month",
                pros: ["Affordable", "Utilities included", "Social environment"],
                cons: ["High demand", "Limited availability"],
              },
              {
                type: "Shared Apartments (WG)",
                price: "€300-600/month",
                pros: ["Cost-effective", "Cultural exchange", "Shared utilities"],
                cons: ["Roommate compatibility", "Shared responsibilities"],
              },
              {
                type: "Private Apartments",
                price: "€400-800+/month",
                pros: ["Complete privacy", "Own facilities", "Flexible lifestyle"],
                cons: ["Higher cost", "Separate utilities"],
              },
            ].map((option, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h4 className="text-lg font-bold text-white mb-2">{option.type}</h4>
                <div className="text-xl font-bold text-blue-400 mb-4">{option.price}</div>
                
                <div className="space-y-3">
                  <div>
                    <h5 className="font-semibold text-green-400 mb-1">Pros:</h5>
                    <ul className="space-y-1">
                      {option.pros.map((pro, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm text-gray-300">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-red-400 mb-1">Cons:</h5>
                    <ul className="space-y-1">
                      {option.cons.map((con, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm text-gray-300">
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
        </div>
      ),
    },
    {
      id: "tuition",
      title: "Tuition & Costs",
      icon: <Euro className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h4 className="text-lg font-bold text-green-400 mb-4">Public Universities</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Tuition</span>
                  <span className="font-bold text-green-400">Mostly Free</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Semester Fee</span>
                  <span className="font-bold text-green-400">€100-350</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h4 className="text-lg font-bold text-purple-400 mb-4">Private Universities</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Bachelor's</span>
                  <span className="font-bold text-purple-400">€5,000-20,000/year</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">Master's</span>
                  <span className="font-bold text-purple-400">€6,000-30,000/year</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h4 className="text-lg font-bold text-blue-400 mb-4">Monthly Living Expenses</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { category: "Accommodation", amount: "€250-800" },
                { category: "Food", amount: "€150-300" },
                { category: "Transportation", amount: "€30-70" },
                { category: "Health Insurance", amount: "€110-120" },
                { category: "Personal", amount: "€100-200" },
                { category: "Books", amount: "€30-70" },
              ].map((expense, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                  <span className="font-medium text-gray-300">{expense.category}</span>
                  <span className="font-bold text-blue-400">{expense.amount}</span>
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
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                type: "Public Transport",
                cost: "€2.00-3.50/ticket",
                description: "U-Bahn, S-Bahn, Tram, Bus networks in all cities",
              },
              {
                type: "Student Semester Ticket",
                cost: "Often included in fees",
                description: "Free local transport with semester contribution",
              },
              {
                type: "Deutsche Bahn (Trains)",
                cost: "Varies by distance",
                description: "ICE high-speed and regional trains nationwide",
              },
              {
                type: "Bicycles",
                cost: "€100-500 purchase",
                description: "Very popular, excellent bike lanes in cities",
              },
            ].map((transport, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h4 className="text-lg font-bold text-white mb-2">{transport.type}</h4>
                <div className="text-xl font-bold text-blue-400 mb-3">{transport.cost}</div>
                <p className="text-gray-300 text-sm">{transport.description}</p>
              </div>
            ))}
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
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                season: "Spring (Mar-May)",
                temp: "5°C to 15°C",
                icon: "🌷",
                description: "Mild temperatures, blossoming trees",
              },
              {
                season: "Summer (Jun-Aug)",
                temp: "18°C to 30°C",
                icon: "☀️",
                description: "Warm to hot, occasional thunderstorms",
              },
              {
                season: "Autumn (Sep-Nov)",
                temp: "8°C to 15°C",
                icon: "🍂",
                description: "Cooler, vibrant foliage, often rainy",
              },
              {
                season: "Winter (Dec-Feb)",
                temp: "-5°C to 5°C",
                icon: "❄️",
                description: "Cold with snow, especially in south",
              },
            ].map((season, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700 text-center">
                <div className="text-3xl mb-2">{season.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2">{season.season}</h4>
                <div className="text-lg font-bold text-blue-400 mb-2">{season.temp}</div>
                <p className="text-gray-300 text-sm">{season.description}</p>
              </div>
            ))}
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
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h4 className="text-lg font-bold text-green-400 mb-4">In-Demand Sectors</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { sector: "Engineering", roles: ["Mechanical", "Automotive", "Electrical"] },
                { sector: "IT & Digital", roles: ["Software Dev", "Data Science", "AI"] },
                { sector: "Healthcare", roles: ["Doctors", "Nurses", "Research"] },
                { sector: "Business", roles: ["Finance", "Management", "Marketing"] },
              ].map((item, index) => (
                <div key={index} className="bg-gray-700 rounded-lg p-4">
                  <h5 className="font-bold text-blue-400 mb-2">{item.sector}</h5>
                  <div className="flex flex-wrap gap-2">
                    {item.roles.map((role, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-600 text-gray-300 rounded text-xs">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h4 className="text-lg font-bold text-purple-400 mb-4">Post-Study Work Options</h4>
            <div className="space-y-4">
              <div className="bg-gray-700 p-4 rounded-lg">
                <h5 className="font-bold text-blue-400 mb-2">Job Seeker Visa Extension</h5>
                <p className="text-gray-300 text-sm">18 months to find relevant employment after graduation</p>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <h5 className="font-bold text-green-400 mb-2">EU Blue Card</h5>
                <p className="text-gray-300 text-sm">Fast track to permanent residency for skilled workers</p>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <h5 className="font-bold text-purple-400 mb-2">Key Tips</h5>
                <p className="text-gray-300 text-sm">Learn German (B2/C1), network actively, use university career services</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 p-4 font-sans">
      <div className="max-w-7xl mx-auto bg-gray-800 dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden">
        <header className="bg-gradient-to-r from-blue-600 to-purple-700 p-6 text-white dark:text-gray-200 text-center">
          <h1 className="text-3xl font-extrabold mb-2 text-gray-900 dark:text-white">🇩🇪 Germany Study Guide</h1>
          <p className="text-blue-100 dark:text-blue-200 text-lg">Your comprehensive resource for studying in Germany</p>
        </header>

        <div className="flex flex-col lg:flex-row">
          <nav className="w-full lg:w-1/4 bg-gray-900 p-4">
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <button
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center space-x-3 w-full py-3 px-4 rounded-lg transition-all duration-200 ${
                      activeSection === section.id
                        ? "bg-blue-600 text-white shadow-lg"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`}
                  >
                    {section.icon}
                    <span className="font-medium">{section.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <main className="w-full lg:w-3/4 p-6 bg-gray-900">
            {sections.map(
              (section) =>
                activeSection === section.id && (
                  <section key={section.id} className="fade-in">
                    <h2 className="text-2xl font-bold text-white mb-6 border-b-4 border-blue-500 pb-3">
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

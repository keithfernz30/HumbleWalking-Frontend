"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  Building2,
  GraduationCap,
  Star,
  Globe,
  Award,
  Sparkles,
  DollarSign, // Changed from Euro to DollarSign for CAD
} from "lucide-react"

interface Slide {
  image: string
  title: string
  subtitle: string
  location: string
  students: string
  ranking: string
}

interface Stat {
  icon: React.ReactNode
  label: string
  value: string
  detail: string
  color: string
  bgColor: string
  textColor: string
}

interface Feature {
  icon: React.ReactNode
  text: string
  color: string
}

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0)
  const [isAnimating, setIsAnimating] = useState<boolean>(false)

  // Data for the university slides, updated for Canada
  const slides: Slide[] = [
    {
      image:
        "https://cdn.britannica.com/62/127362-050-CECE8AFE/Main-Hall-Trinity-College-University-of-Toronto.jpg",
      title: "University of Toronto",
      subtitle: "Canada's top-ranked university",
      location: "Toronto, Ontario",
      students: "95,000+ students",
      ranking: "#1 in Canada",
    },
    {
      image:
        "https://campusguides.ca/wp-content/uploads/2020/06/mcgill.jpeg",
      title: "McGill University",
      subtitle: "Globally recognized research powerhouse",
      location: "Montreal, Quebec",
      students: "40,000+ students",
      ranking: "Top Research",
    },
    {
      image:
        "https://www.usnews.com/cmsmedia/87/3c/e2fd26374a3a95c1fde3f3198e51/160623-ubc-submitted.jpg",
      title: "University of British Columbia (UBC)",
      subtitle: "Leading West Coast institution",
      location: "Vancouver, British Columbia",
      students: "65,000+ students",
      ranking: "Top 40 Global",
    },
    {
      image:
        "https://tse3.mm.bing.net/th/id/OIP.Gfs5NvEKyCa08O3dSvv-fgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "University of Calgary",
      subtitle: "Innovation in a vibrant city",
      location: "Calgary, Alberta",
      students: "35,000+ students",
      ranking: "Top Research",
    },
    {
      image:
        "https://www.ouinfo.ca/assets/files/images/9c94a63f-da55-4c10-aa5a-9a40f1352b6a_2.jpg",
      title: "University of Ottawa",
      subtitle: "Bilingual and research-intensive",
      location: "Ottawa, Ontario",
      students: "45,000+ students",
      ranking: "Comprehensive Leader",
    },
  ]

  const stats: Stat[] = [
    {
      icon: <Users className="w-6 h-6" />,
      label: "Population",
      value: "41M+",
      detail: "Diverse & welcoming",
      color: "from-red-600 to-rose-600",
      bgColor: "bg-red-50",
      textColor: "text-red-700",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      label: "Universities",
      value: "100+",
      detail: "World-class institutions",
      color: "from-indigo-600 to-purple-600",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-700",
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      label: "Average Fees",
      value: "~CA$20K-30K", // Updated to reflect Canadian dollar
      detail: "Per year for int. students",
      color: "from-green-600 to-emerald-600",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      label: "Job Market",
      value: "Growing",
      detail: "Post-graduation work permits",
      color: "from-orange-600 to-amber-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-700",
    },
  ]

  // Data for key features, updated for Canada
  const features: Feature[] = [
    {
      icon: <Award className="w-5 h-5" />,
      text: "High-quality, recognized education",
      color: "text-red-600",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Multicultural & inclusive society",
      color: "text-indigo-600",
    },
    {
      icon: <Star className="w-5 h-5" />,
      text: "Safe cities & stunning nature",
      color: "text-green-600",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      text: "Pathways to permanent residency",
      color: "text-blue-600",
    },
  ]

  // Automatic slider functionality
  useEffect(() => {
    const SLIDER_INTERVAL = 4000 // 4 seconds
    const timer = setInterval(() => {
      if (!isAnimating) {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }
    }, SLIDER_INTERVAL)
    return () => clearInterval(timer)
  }, [isAnimating, slides.length]) // `slides.length` is static, but included for clarity

  // Handler for next slide button
  const nextSlide = (): void => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setTimeout(() => setIsAnimating(false), 600) // Match CSS transition duration
    }
  }

  // Handler for previous slide button
  const prevSlide = (): void => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setTimeout(() => setIsAnimating(false), 600) // Match CSS transition duration
    }
  }

  // Handler for direct slide navigation via dots
  const goToSlide = (index: number): void => {
    if (!isAnimating && index !== currentSlide) {
      setIsAnimating(true)
      setCurrentSlide(index)
      setTimeout(() => setIsAnimating(false), 600) // Match CSS transition duration
    }
  }

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-100/60 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-white-100/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-red-100/30 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Canadian Flag Accent (Red, White, Red) */}
      <div className="absolute top-0 left-0 w-full h-3">
        <div className="h-1 bg-red-600"></div>
        <div className="h-1 bg-white"></div>
        <div className="h-1 bg-red-600"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Header */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-full">
                  <MapPin className="w-5 h-5 text-red-600 animate-bounce" />
                  <span className="text-sm font-bold text-red-700 tracking-wide uppercase">Study Abroad</span>
                </div>
                <div className="text-3xl animate-bounce">🇨🇦</div>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                  <span className="bg-gradient-to-r from-red-600 via-red-800 to-gray-500 bg-clip-text text-transparent">
                    Canada
                  </span>
                </h1>
                <p className="text-2xl lg:text-3xl font-bold text-gray-800 leading-tight">
                  Discover Your Future,
                  <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                    {" "}
                    Study in Canada
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed font-medium">
                Embark on an enriching academic journey in Canada, home to{" "}
                <span className="font-bold text-red-600">over 100 globally recognized universities</span>. Immerse
                yourself in a vibrant multicultural environment, benefit from a high quality of life, and explore
                numerous opportunities for post-graduation success and permanent residency.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group relative overflow-hidden bg-gradient-to-r from-red-600 to-pink-700 hover:from-red-700 hover:to-pink-800 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg">
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Explore Programs</span>
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
                <button className="border-2 border-gray-300 hover:border-red-500 text-gray-800 hover:text-red-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-red-50 hover:shadow-lg transform hover:scale-105">
                  Get Free Consultation
                </button>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-center space-x-4 bg-white border border-gray-200 hover:border-red-300 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <div
                    className={`p-3 bg-gradient-to-br from-red-50 to-white-50 rounded-xl ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-red-600 to-pink-700 text-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <DollarSign className="w-6 h-6" />
                  <span className="text-3xl font-black">CA$</span>
                </div>
                <p className="text-sm font-semibold opacity-90">Avg. Tuition Fees (Int. Students)</p>
              </div>
              <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <Award className="w-6 h-6" />
                  <span className="text-3xl font-black">100+</span>
                </div>
                <p className="text-sm font-semibold opacity-90">Universities & Colleges</p>
              </div>
            </div>
          </div>

          {/* Right Content - Slider & Stats */}
          <div className="space-y-8 order-1 lg:order-2">
            {/* University Slider */}
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl group bg-white border border-gray-200"
              role="region"
              aria-roledescription="carousel"
              aria-label="Canadian University Slider"
            >
              <div className="relative h-80 lg:h-96" aria-live="polite">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ${
                      index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-110"
                    }`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${slide.title} - Slide ${index + 1} of ${slides.length}`}
                  >
                    <img
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* University Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                            {slide.ranking}
                          </span>
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-black">{slide.title}</h3>
                        <p className="text-base text-gray-200 font-medium">{slide.subtitle}</p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-blue-400" />
                            <span className="font-semibold">{slide.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-yellow-400" />
                            <span className="font-semibold">{slide.students}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Controls */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Progress Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === currentSlide ? "bg-red-500 w-8 h-3" : "bg-white/60 hover:bg-white/80 w-3 h-3"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`group ${stat.bgColor} border border-gray-200 hover:border-gray-300 rounded-2xl p-6 transition-all duration-500 transform hover:scale-105 hover:shadow-xl cursor-pointer`}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className={`p-3 bg-gradient-to-r ${stat.color} rounded-xl text-white group-hover:scale-110 transition-transform duration-300`}
                    >
                      {stat.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className={`text-sm font-bold ${stat.textColor}`}>{stat.label}</p>
                    <p className="text-2xl lg:text-3xl font-black text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-600 font-medium">{stat.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional CTA Card */}
            <div className="bg-gradient-to-r from-red-600 to-pink-700 text-white rounded-2xl p-6 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Your Canadian Journey Awaits!</h3>
                  <p className="text-sm opacity-90 mb-4">
                    Join international students in Canada for a world-class education, diverse experiences, and a clear
                    path to a thriving career.
                  </p>
                  <button className="bg-white text-red-700 px-6 py-2 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors duration-300">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400/40 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white-400/40 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-1/3 left-3/4 w-3 h-3 bg-red-400/30 rounded-full animate-ping delay-500"></div>
      </div>

      {/* Bottom Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="currentColor"
            className="text-red-100"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="currentColor"
            className="text-white-50"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
            className="text-gray-50"
          ></path>
        </svg>
      </div>
    </div>
  )
}

export default HeroSection
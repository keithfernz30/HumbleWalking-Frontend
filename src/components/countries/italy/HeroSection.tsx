import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  Building2,
  GraduationCap,
  Heart,
  Star,
  Globe,
  Award,
  Sparkles,
} from "lucide-react";

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Top Italian universities
  const slides = [
    {
      image:
    "https://univerlist.com/media/images/university/University-of-Bologna.jpg", // University of Bologna
      title: "University of Bologna",
      subtitle: "Founded in 1088 • World's oldest university",
      location: "Bologna",
      students: "87,000 students",
      ranking: "#1 in Italy",
    },
    {
      image:
    "http://cdn2.prtl.eu/img/nx455/54db2a217e789.jpg", // Sapienza University of Rome
      title: "Sapienza University of Rome",
      subtitle: "Excellence in research & innovation",
      location: "Rome",
      students: "115,000 students",
      ranking: "Top 3 in Italy",
    },
    {
      image:
    "https://q6.informazione.it/pics/8b6e0e2f-3f82-4e5b-96f2-1e9aaeba05c5.jpg", // Politecnico di Milano
      title: "Politecnico di Milano",
      subtitle: "Leading engineering & design university",
      location: "Milan",
      students: "47,000 students",
      ranking: "#1 Engineering",
    },
    {
      image:
      "https://reservoir-prima.org/uploads/editor/source/padua-italy.jpg", // University of Padua
      title: "University of Padua",
      subtitle: "Historic excellence since 1222",
      location: "Padua",
      students: "61,000 students",
      ranking: "Top 5 in Italy",
    },
    {
      image:
      "https://www.metalocus.es/sites/default/files/styles/mopis_news_carousel_item_desktop/public/metalocus_sanaa_bocconi_40_ph_mh.jpg",
      title: "Bocconi University",
      subtitle: "Top business & economics school",
      location: "Milan",
      students: "14,000 students",
      ranking: "#1 Business School",
    },
  ];

  // Italy stats
  const stats = [
    {
      icon: <Users className="w-6 h-6" />,
      label: "Population",
      value: "59M",
      detail: "23rd largest globally",
      color: "from-yellow-600 to-red-800",
      bgColor: "bg-white dark:bg-gray-800",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      label: "Universities",
      value: "90+",
      detail: "Historic & modern institutions",
      color: "from-red-600 to-orange-600",
      bgColor: "bg-white dark:bg-gray-800",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      label: "Healthcare",
      value: "Ranked #2",
      detail: "WHO global ranking",
      color: "from-green-500 to-teal-600",
      bgColor: "bg-white dark:bg-gray-800",
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      label: "Study Cost",
      value: "€900–4,000",
      detail: "Annual tuition (Bachelor's)",
      color: "from-emerald-600 to-teal-600",
      bgColor: "bg-white dark:bg-gray-800",
    },
  ];

  // Italy features
  const features = [
    {
      icon: <Award className="w-5 h-5" />,
      text: "Affordable, high-quality education",
      color: "text-red-600",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Visa-free for EU/EEA students",
      color: "text-green-600",
    },
    {
      icon: <Star className="w-5 h-5" />,
      text: "Rich history & culture",
      color: "text-yellow-600",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      text: "World-famous cuisine & lifestyle",
      color: "text-orange-600",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAnimating) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [isAnimating, slides.length]);

  const nextSlide = (): void => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevSlide = (): void => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const goToSlide = (index: number): void => {
    if (!isAnimating && index !== currentSlide) {
      setIsAnimating(true);
      setCurrentSlide(index);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-900 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-100/60 dark:bg-yellow-900/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-green-100/40 dark:bg-green-900/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-red-100/30 dark:bg-red-900/30 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Italy Flag Accent */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-green-600 via-white to-red-600 shadow-sm"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Header */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full">
                  <MapPin className="w-5 h-5 text-green-600 animate-bounce" />
                  <span className="text-sm font-bold text-green-700 tracking-wide uppercase">
                    Study Abroad
                  </span>
                </div>
                <img src="https://flagcdn.com/w80/it.png" alt="it Flag"  className="w-10 h-6 mt-3 animate-bounce rounded-sm shadow"/>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight text-gray-900 dark:text-white">
                  <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">
                    Italy
                  </span>
                </h1>
                <p className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white leading-tight">
                  Where History Inspires
                  <span className="text-transparent bg-gradient-to-r from-green-600 to-red-600 bg-clip-text">
                    {" "}
                    Ambition
                  </span>
                </p>
              </div>
            </div>
            {/* Description */}
            <div className="space-y-6">
              <p className="mt-6 text-lg text-gray-600 dark:text-white max-w-2xl">
                Join <span className="font-bold text-green-700 dark:text-green-400">30,000+ international students</span> at Italy's prestigious universities. Experience affordable tuition, world-class research, and immerse yourself in a country celebrated for its art, culture, and Mediterranean lifestyle.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group relative overflow-hidden bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg">
                  <Link to="/contact" className="j">
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Start Your Journey</span>
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </Link>
                </button>
                <button className="border-2 border-gray-300 hover:border-green-500 text-white-800 hover:text-green-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-green-50 hover:shadow-lg transform hover:scale-105">
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-center space-x-4 dark:bg-gray-800 bg-white border border-gray-200 hover:border-green-300 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <div
                    className={`p-3 bg-gradient-to-br from-green-50 to-red-50 dark:from-blue-900/20 rounded-xl ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 dark:text-gray-300 group-hover:dark:text-white transition-colors duration-300">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-green-600 to-red-600 text-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <Star className="w-6 h-6" />
                  <span className="text-3xl font-black">Top 10</span>
                </div>
                <p className="text-sm font-semibold opacity-90">
                  Most Popular Study Destination in Europe
                </p>
              </div>
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <Award className="w-6 h-6" />
                  <span className="text-3xl font-black">€900</span>
                </div>
                <p className="text-sm font-semibold opacity-90">
                  Starting Annual Tuition
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Slider & Stats */}
          <div className="space-y-8 order-1 lg:order-2">
            {/* University Slider */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group bg-white border border-gray-200">
              <div className="relative h-80 lg:h-96">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ${
                      index === currentSlide
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-110"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* University Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                            {slide.ranking}
                          </span>
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-black">
                          {slide.title}
                        </h3>
                        <p className="text-base text-gray-200 font-medium">
                          {slide.subtitle}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-green-400" />
                            <span className="font-semibold">
                              {slide.location}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-red-400" />
                            <span className="font-semibold">
                              {slide.students}
                            </span>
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
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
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
                      index === currentSlide
                        ? "bg-green-500 w-8 h-3"
                        : "bg-white/60 hover:bg-white/80 w-3 h-3"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`group ${stat.bgColor} border border-gray-800 hover:border-gray-700 rounded-2xl p-6 transition-all duration-500 transform hover:scale-105 hover:shadow-xl cursor-pointer`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`rounded-full p-2 text-black dark:text-white ${stat.color}`}>
                      {stat.icon}
                    </span>
                    <span className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{stat.label}</p>
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-300">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

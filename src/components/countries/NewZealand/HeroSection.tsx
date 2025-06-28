import React, { useState, useEffect } from "react";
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

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  location: string;
  students: string;
  ranking: string;
}

interface Stat {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
  color: string;
  bgColor: string;
  textColor: string;
}

interface Feature {
  icon: React.ReactNode;
  text: string;
  color: string;
}

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

const slides: Slide[] = [
  {
    image: "https://media.rnztools.nz/rnz/image/upload/s--C0TdRwqH--/c_scale%2Cf_auto%2Cq_auto%2Cw_1050/v1643788748/4MDYFTQ_image_crop_118747?_a=BACCd2AD",
    title: "University of Auckland",
    subtitle: "Founded in 1883 • Leading research hub",
    location: "Auckland",
    students: "42,000 students",
    ranking: "#65 Global (QS 2025)",
  },
  {
  image:
    "https://uceap.universityofcalifornia.edu/sites/default/files/marketing-images/program-page-images/university-of-otago-gallery-1.jpg",
  title: "University of Otago",
  subtitle: "Established 1869 • Scenic Gothic‑revival campus",
  location: "Dunedin",
  students: "21,000 students",
  ranking: "#214 Global (QS 2025)",
},

  {
    image: "https://www.canterbury.ac.nz/content/dam/uoc-main-site/images/1-exterior-images/b-buildings/UC-buildings.jpeg",
    title: "University of Canterbury",
    subtitle: "Since 1873 • Engineering excellence",
    location: "Christchurch",
    students: "18,000 students",
    ranking: "#270 Global (QS 2025)",
  },
  {
    image: "https://architectus.co.nz/wp-content/uploads/2019/09/Hub328-1-2400x1655.jpg",
    title: "Victoria University of Wellington",
    subtitle: "Top for law & humanities",
    location: "Wellington",
    students: "22,000 students",
    ranking: "#241 Global (QS 2025)",
  },
  {
    image: "https://www.waikato.ac.nz/assets/Uploads/About-us/Our-campuses/our-campuses-tauranga-campus-exterior-v2.webp",
    title: "University of Waikato",
    subtitle: "Innovative business & Māori studies",
    location: "Hamilton",
    students: "12,000 students",
    ranking: "#235 Global (QS 2025)",
  },
];

 const stats: Stat[] = [
    {
      icon: <Users className="w-7 h-7" />,
      label: "Population",
      value: "5.2M",
      detail: "Multicultural society",
      color: "from-teal-700 to-emerald-800",
      bgColor: "bg-teal-50/90",
      textColor: "text-teal-800",
    },
    {
      icon: <GraduationCap className="w-7 h-7" />,
      label: "Universities",
      value: "8",
      detail: "All globally ranked",
      color: "from-blue-700 to-indigo-800",
      bgColor: "bg-blue-50/90",
      textColor: "text-blue-800",
    },
    {
      icon: <Heart className="w-7 h-7" />,
      label: "Quality of Life",
      value: "Top 10",
      detail: "Safe & scenic",
      color: "from-emerald-600 to-green-700",
      bgColor: "bg-emerald-50/90",
      textColor: "text-emerald-800",
    },
    {
      icon: <Building2 className="w-7 h-7" />,
      label: "Study Cost",
      value: "NZ$25,000",
      detail: "Annual tuition (avg.)",
      color: "from-cyan-700 to-teal-800",
      bgColor: "bg-cyan-50/90",
      textColor: "text-cyan-800",
    },
  ];

  const features: Feature[] = [
    {
      icon: <Award className="w-6 h-6" />,
      text: "Affordable world-class education",
      color: "text-teal-700",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      text: "Post-study work visa up to 3 years",
      color: "text-blue-700",
    },
    {
      icon: <Star className="w-6 h-6" />,
      text: "Top 3% universities globally",
      color: "text-indigo-700",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      text: "Stunning natural landscapes",
      color: "text-green-700",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAnimating) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 5000);
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 100 / (5000 / 100);
        if (newProgress >= 100) {
          setCurrentSlide((prev) => (prev + 1) % slides.length);
          return 0;
        }
        return newProgress;
      });
    }, 100);
    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    };
  }, [isAnimating, slides.length]);

  const nextSlide = (): void => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setProgress(0);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  const prevSlide = (): void => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setProgress(0);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  const goToSlide = (index: number): void => {
    if (!isAnimating && index !== currentSlide) {
      setIsAnimating(true);
      setCurrentSlide(index);
      setProgress(0);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-50 overflow-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
          .gradient-text {
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .animate-slide-in {
            animation: slideIn 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          }
          @keyframes slideIn {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-scale-pulse {
            animation: scalePulse 2s ease-in-out infinite;
          }
          @keyframes scalePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .custom-wave path {
            transition: all 0.3s ease-in-out;
          }
          .hover\\:glow:hover {
            box-shadow: 0 0 20px rgba(20, 184, 166, 0.3);
          }
          .progress-bar {
            transition: width 5s linear;
          }
        `}
      </style>

      {/* Enhanced Decorative Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-10 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>

      {/* New Zealand Flag Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-900 via-red-700 to-blue-900 shadow-lg"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 pt-24 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-10 order-2 lg:order-1">
            {/* Header with Flag */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4 animate-slide-in">
                <div className="flex items-center space-x-3 bg-teal-100/70 px-5 py-2 rounded-full shadow-sm">
                  <MapPin className="w-6 h-6 text-teal-700 animate-pulse" />
                  <span className="text-sm font-semibold text-teal-800 tracking-wider uppercase">
                    Study Abroad
                  </span>
                </div>
                <div className="text-4xl animate-bounce">🇳🇿</div>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
                  <span className="gradient-text bg-gradient-to-r from-teal-700 via-blue-800 to-emerald-700">
                    New Zealand
                  </span>
                  <span className="ml-3 text-3xl">🇳🇿</span>
                </h1>
                <p className="text-2xl lg:text-3xl font-semibold text-gray-900 leading-tight">
                  Where Nature Meets
                  <span className="gradient-text bg-gradient-to-r from-teal-700 to-emerald-700">
                    {" "}
                    Excellence
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6 animate-slide-in" style={{ animationDelay: "0.2s" }}>
              <p className="text-lg text-gray-700 leading-relaxed font-medium max-w-lg">
                Join{" "}
                <span className="font-semibold text-teal-700">
                  20,000+ international students
                </span>{" "}
                in New Zealand’s globally renowned universities. Immerse yourself in cutting-edge education, breathtaking landscapes, and a vibrant, inclusive culture.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-5">
                <button className="group relative overflow-hidden bg-gradient-to-r from-teal-700 to-blue-800 hover:from-teal-800 hover:to-blue-900 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:glow shadow-xl">
                  <span className="relative z-10 flex items-center justify-center space-x-3">
                    <span>Begin Your Adventure</span>
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </span>
                  <div className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group Ascendancy group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
                <button className="border-2 border-gray-300 hover:border-teal-600 text-gray-900 hover:text-teal-700 px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-500 hover:bg-teal-100/50 hover:shadow-lg transform hover:scale-105">
                  Request Brochure
                </button>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-slide-in" style={{ animationDelay: "0.4s" }}>
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-center space-x-4 bg-white border border-gray-200 hover:border-teal-400 rounded-xl p-5 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:glow"
                >
                  <div
                    className={`p-3 bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-gray-900">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 animate-slide-in" style={{ animationDelay: "0.6s" }}>
              <div className="bg-gradient-to-r from-teal-700 to-blue-800 text-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:glow">
                <div className="flex items-center space-x-3 mb-3">
                  <Star className="w-7 h-7" />
                  <span className="text-3xl font-extrabold">Top 3%</span>
                </div>
                <p className="text-sm font-semibold opacity-90">
                  Universities in Global Rankings
                </p>
              </div>
              <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:glow">
                <div className="flex items-center space-x-3 mb-3">
                  <Award className="w-7 h-7" />
                  <span className="text-3xl font-extrabold">NZ$25K</span>
                </div>
                <p className="text-sm font-semibold opacity-90">
                  Average Annual Tuition
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Slider & Stats */}
          <div className="space-y-10 order-1 lg:order-2">
            {/* University Slider */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group bg-white border border-gray-200 hover:border-teal-400 transition-all duration-500 hover:glow">
              <div className="relative h-80 lg:h-[28rem]">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      index === currentSlide
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>

                    {/* University Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <span className="bg-teal-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm">
                            {slide.ranking}
                          </span>
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-extrabold">
                          {slide.title}
                        </h3>
                        <p className="text-base text-gray-200 font-medium">
                          {slide.subtitle}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-5 h-5 text-teal-400 animate-pulse" />
                            <span className="font-semibold">
                              {slide.location}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="w-5 h-5 text-emerald-400 animate-pulse" />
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
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white text-gray-900 p-3 rounded-full shadow-xl transition-all duration-500 opacity-0 group-hover:opacity-100 hover:scale-110 hover:glow"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white text-gray-900 p-3 rounded-full shadow-xl transition-all duration-500 opacity-0 group-hover:opacity-100 hover:scale-110 hover:glow"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Progress Bar */}
              <div className="absolute bottom-4 left-0 right-0 px-6">
                <div className="w-full bg-white/30 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-teal-600 h-full progress-bar"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Progress Dots */}
              <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-500 rounded-full ${
                      index === currentSlide
                        ? "bg-teal-600 w-10 h-3"
                        : "bg-white/70 hover:bg-white/90 w-3 h-3"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`group ${stat.bgColor} border border-gray-200 hover:border-teal-400 rounded-xl p-6 transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:glow cursor-pointer`}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className={`p-3 bg-gradient-to-r ${stat.color} rounded-lg text-white group-hover:scale-110 transition-transform duration-300`}
                    >
                      {stat.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className={`text-sm font-semibold ${stat.textColor}`}>
                      {stat.label}
                    </p>
                    <p className="text-2xl lg:text-3xl font-extrabold text-gray-900">
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-600 font-medium">
                      {stat.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional CTA Card */}
            <div className="bg-gradient-to-r from-teal-700 to-blue-800 text-white rounded-xl p-6 shadow-2xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:glow">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/20 rounded-lg">
                  <Globe className="w-7 h-7 animate-spin-slow" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-extrabold mb-2">
                    Shape Your Global Future
                  </h3>
                  <p className="text-sm opacity-90 mb-4">
                    Join thousands of successful graduates from New Zealand’s prestigious institutions. Your path to academic and professional excellence begins here.
                  </p>
                  <button className="bg-white text-teal-800 px-6 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors duration-500 hover:shadow-lg">
                    Start Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/5 left-1/5 w-3 h-3 bg-teal-500/30 rounded-full animate-ping delay-200"></div>
        <div className="absolute top-3/5 right-1/5 w-2 h-2 bg-blue-500/30 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-1/4 left-3/5 w-4 h-4 bg-emerald-500/30 rounded-full animate-ping delay-500"></div>
      </div>

      {/* Enhanced Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-24"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".3"
            fill="currentColor"
            className="text-teal-200 custom-wave"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="currentColor"
            className="text-blue-100 custom-wave"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
            className="text-gray-100 custom-wave"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;

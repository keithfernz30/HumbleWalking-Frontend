import React, { useState } from "react";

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
  Briefcase,
  Clock,
  Plane,
  BookOpen,
  Sun,
} from "lucide-react";

// Interface for carousel or feature slides
export interface Slide {
  image: string;
  title: string;
  subtitle: string;
  location: string;
  students: string;
  ranking: string;
}

// Interface for quick statistics cards (e.g., total int’l students, rankings)
export interface Stat {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail?: string; // optional for flexibility
  color?: string; // e.g., border color
  bgColor?: string; // optional background
  textColor?: string; // text styling
}

// Interface for feature highlights (e.g., "Safe & Friendly", "English-speaking")
export interface Feature {
  icon: React.ReactNode;
  text: string;
  color?: string; // optional — used for icon color or emphasis
}



const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Carousel navigation handlers
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slides: Slide[] = [
    {
      image: "https://images.shiksha.com/mediadata/images/1539748284phpkXrez1.jpeg",
      title: "University of Melbourne",
      subtitle: "Founded in 1853 • Australia's top-ranked university",
      location: "Melbourne",
      students: "54,000+ students",
      ranking: "Top 30 globally",
    },
    {
      image: "https://www.anu.edu.au/files/styles/anu_full_1180_660/public/2024-10/Aerial%20of%20Kambri.jpg?h=c3635fa2&itok=OQFEK3Mk",
      title: "Australian National University (ANU)",
      subtitle: "Renowned for research and policy influence",
      location: "Canberra",
      students: "20,000+ students",
      ranking: "Top 50 globally",
    },
    {
      image: "https://keystoneacademic-res.cloudinary.com/image/upload/c_fill,w_1920,h_636,g_auto/dpr_auto/f_auto/q_auto/v1/element/18/181958_181668_Main_Quadrangle_University_of_Sydney_1.jpg",
      title: "University of Sydney",
      subtitle: "Australia’s oldest university • Founded in 1850",
      location: "Sydney",
      students: "70,000+ students",
      ranking: "Top 40 globally",
    },
    {
      image: "https://www.avanse.com/blogs/images/st-louis-missouri-08222022-brookings-hall-danforth-campus-washington-university-st-louis_1048944-21621914.jpeg",
      title: "University of Queensland (UQ)",
      subtitle: "Leader in science and innovation",
      location: "Brisbane",
      students: "55,000+ students",
      ranking: "Top 50 globally",
    },
    {
      image: "https://www.qschina.cn/sites/default/files/profiles-slideshow/course-guide-5.jpg",
      title: "Monash University",
      subtitle: "Strong focus on global engagement & STEM",
      location: "Melbourne",
      students: "86,000+ students",
      ranking: "Top 50 globally",
    },
  ];
  
  

  const stats: Stat[] = [
    {
      icon: <Users className="w-6 h-6" />,
      label: "Population",
      value: "26M",
      detail: "Diverse and multicultural society",
      color: "from-blue-600 to-blue-800",
      bgColor: "bg-blue-50",
      textColor: "text-blue-700",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      label: "Universities",
      value: "40+",
      detail: "Group of Eight (Go8) are top research universities",
      color: "from-indigo-600 to-purple-600",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-700",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      label: "Healthcare",
      value: "Medicare + OSHC",
      detail: "Mandatory Overseas Student Health Cover",
      color: "from-red-500 to-pink-600",
      bgColor: "bg-red-50",
      textColor: "text-red-700",
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      label: "Study Cost",
      value: "AUD 20K–45K",
      detail: "Annual tuition for international students",
      color: "from-emerald-600 to-teal-600",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-700",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      label: "Post-Study Visa",
      value: "2–4 Years",
      detail: "485 visa based on qualification & location",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-700",
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      label: "Employment Rate",
      value: "~85%",
      detail: "Graduates employed within 4 months",
      color: "from-cyan-600 to-sky-600",
      bgColor: "bg-cyan-50",
      textColor: "text-cyan-700",
    },
  ];
  
  

  const features: Feature[] = [
    {
      icon: <Award className="w-5 h-5" />,
      text: "Globally recognized degrees from top universities",
      color: "text-blue-600",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Extremely popular with international students",
      color: "text-green-600",
    },
    {
      icon: <Star className="w-5 h-5" />,
      text: "High graduate employability and quality of life",
      color: "text-yellow-600",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      text: "Safe, inclusive, and multicultural environment",
      color: "text-emerald-600",
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      text: "Generous post-study work rights (up to 4 years)",
      color: "text-indigo-600",
    },
    {
      icon: <Plane className="w-5 h-5" />,
      text: "Strong regional migration pathways & PR options",
      color: "text-red-600",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      text: "Research-intensive institutions with global impact",
      color: "text-purple-600",
    },
    {
      icon: <Sun className="w-5 h-5" />,
      text: "Great climate and outdoor lifestyle year-round",
      color: "text-orange-600",
    },
  ];
  

 return (
     <div className="relative min-h-screen bg-white overflow-hidden">
       {/* Decorative Background Elements */}
       <div className="absolute inset-0">
         <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/60 rounded-full blur-3xl animate-pulse"></div>
         <div className="absolute bottom-32 right-16 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
         <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl animate-pulse delay-500"></div>
       </div>
 
       {/* Ireland Flag Accent */}
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-white to-red-600 shadow-sm"></div>
 
       <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
           {/* Left Content */}
           <div className="space-y-8 order-2 lg:order-1">
             {/* Header */}
             <div className="space-y-6">
               <div className="flex items-center space-x-3">
                 <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full">
                   <MapPin className="w-5 h-5 text-blue-600 animate-bounce" />
                   <span className="text-sm font-bold text-blue-700 tracking-wide uppercase">
                     Study Abroad
                   </span>
                 </div>
                 <div className="text-3xl animate-bounce">🇫🇮</div>
               </div>
 
               <div className="space-y-4">
                 <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                   <span className="bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-700 bg-clip-text text-transparent">
                     Ireland
                   </span>
                 </h1>
                 <p className="text-2xl lg:text-3xl font-bold text-gray-800 leading-tight">
                   Where Excellence Meets
                   <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                     {" "}
                     Opportunity
                   </span>
                 </p>
               </div>
             </div>
 
             {/* Description */}
             <div className="space-y-6">
               <p className="text-lg text-gray-700 leading-relaxed font-medium">
                 Join{" "}
                 <span className="font-bold text-blue-600">
                   40,000+ international students
                 </span>{" "}
                 in Ireland's world-renowned universities. Experience premium
                 education with government-subsidized costs, cutting-edge
                 research facilities, and unparalleled cultural immersion in the
                 heart of Europe.
               </p>
 
               {/* Action Buttons */}
               <div className="flex flex-col sm:flex-row gap-4">
                 <button className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg">
                   <span className="relative z-10 flex items-center justify-center space-x-2">
                     <span>Start Your Journey</span>
                     <Sparkles className="w-5 h-5" />
                   </span>
                   <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                 </button>
                 <button className="border-2 border-gray-300 hover:border-blue-500 text-gray-800 hover:text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-blue-50 hover:shadow-lg transform hover:scale-105">
                   Download Brochure
                 </button>
               </div>
             </div>
 
             {/* Features Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {features.map((feature, index) => (
                 <div
                   key={index}
                   className="group flex items-center space-x-4 bg-white border border-gray-200 hover:border-blue-300 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                 >
                   <div
                     className={`p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl ${feature.color} group-hover:scale-110 transition-transform duration-300`}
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
               <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-lg">
                 <div className="flex items-center space-x-3 mb-2">
                   <Star className="w-6 h-6" />
                   <span className="text-3xl font-black">4th</span>
                 </div>
                 <p className="text-sm font-semibold opacity-90">
                   Most Popular Study Destination
                 </p>
               </div>
               <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-6 shadow-lg">
                 <div className="flex items-center space-x-3 mb-2">
                   <Award className="w-6 h-6" />
                   <span className="text-3xl font-black">€1,500</span>
                 </div>
                 <p className="text-sm font-semibold opacity-90">
                   Annual Bachelor's Tuition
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
                           <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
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
                             <MapPin className="w-4 h-4 text-blue-400" />
                             <span className="font-semibold">
                               {slide.location}
                             </span>
                           </div>
                           <div className="flex items-center space-x-2">
                             <Users className="w-4 h-4 text-green-400" />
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
                         ? "bg-blue-500 w-8 h-3"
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
                     <p className={`text-sm font-bold ${stat.textColor}`}>
                       {stat.label}
                     </p>
                     <p className="text-2xl lg:text-3xl font-black text-gray-900">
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
             <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-2xl p-6 shadow-xl">
               <div className="flex items-start space-x-4">
                 <div className="p-3 bg-white/20 rounded-xl">
                   <Globe className="w-6 h-6" />
                 </div>
                 <div className="flex-1">
                   <h3 className="text-xl font-bold mb-2">
                     Ready to Transform Your Future?
                   </h3>
                   <p className="text-sm opacity-90 mb-4">
                     Join thousands of successful graduates from Ireland's elite
                     institutions. Your journey to academic excellence starts
                     here.
                   </p>
                   <button className="bg-white text-blue-700 px-6 py-2 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors duration-300">
                     Get Started Today
                   </button>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </div>
 
       {/* Floating Particles */}
       <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/40 rounded-full animate-ping"></div>
         <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-indigo-400/40 rounded-full animate-ping delay-1000"></div>
         <div className="absolute bottom-1/3 left-3/4 w-3 h-3 bg-purple-400/30 rounded-full animate-ping delay-500"></div>
       </div>
 
       {/* Bottom Decorative Wave */}
       <div className="absolute bottom-0 left-0 right-0">
         <svg
           viewBox="0 0 1200 120"
           preserveAspectRatio="none"
           className="relative block w-full h-20"
         >
           <path
             d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
             opacity=".25"
             fill="currentColor"
             className="text-blue-100"
           ></path>
           <path
             d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
             opacity=".5"
             fill="currentColor"
             className="text-blue-50"
           ></path>
           <path
             d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
             fill="currentColor"
             className="text-gray-50"
           ></path>
         </svg>
       </div>
     </div>
   );
 };
 
 export default HeroSection;
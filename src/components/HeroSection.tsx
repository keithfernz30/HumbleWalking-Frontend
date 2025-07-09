import React, { useState } from 'react'; 
import { Button } from "./ui/button";
import { ArrowRight, Play, Globe, Users, TrendingUp } from "lucide-react"; 
import { Link } from "react-router-dom";


// Import CircularGallery again
import CircularGallery from './CircularGallery'; 

const FadeInText = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  return (
    <div
      className="animate-fade-in opacity-0"
      style={{
        animationDelay: `${delay}s`,
        animationFillMode: "forwards",
      }}
    >
      {children}
    </div>
  );
};

const SlideInUp = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  return (
    <div
      className="animate-slide-up opacity-0 translate-y-8 "
      style={{
        animationDelay: `${delay}s`,
        animationFillMode: "forwards",
      }}
    >
      {children}
    </div>
  );
};

const InteractiveStatsCard = ({
  icon: Icon,
  number,
  label,
  color,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  number: string;
  label: string;
  color: string;
  onClick: () => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative p-6 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        isHovered ? "rotate-1" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div
        className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 transform transition-transform duration-300 ${
          isHovered ? "scale-110" : ""
        }`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div
        className={`text-3xl font-bold ${color.replace("bg-", "text-")} mb-2`}
      >
        {number}
      </div>
      <div
        className="text-sm font-medium text-gray-600 dark:text-gray-400"
      >
        {label}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
    </div>
  );
};


const Hero = () => { 
  const handleStatsClick = (type: string) => {
   
    console.log(`Showing ${type} stats`);
  };

  const heroGalleryItems = [
    { 
      image: '/harvard.jpg', 
      text: 'Harvard University',
      link: '/universities/harvard',
      title: 'Harvard University',
      description: 'Prestigious education in the US.'
    },
    { 
      image: '/grads.webp', 
      text: 'MIT',
      link: '/universities/mit',
      title: 'MIT',
      description: 'Leading innovation and technology.'
    },
    { 
      image: '/hull.jpg', 
      text: 'Oxford University',
      link: '/universities/oxford',
      title: 'Oxford University',
      description: 'Ancient and esteemed UK institution.'
    },
    { 
      image: '/japan.webp', 
      text: 'Stanford University',
      link: '/universities/stanford',
      title: 'Stanford University',
      description: 'Innovation hub in Silicon Valley.'
    },
    { 
      image: '/MIT.jpg', 
      text: 'University of Toronto',
      link: '/universities/uoft',
      title: 'University of Toronto',
      description: 'Top research university in Canada.'
    },
    { 
      image: '/paris.jpg', 
      text: 'Sorbonne University',
      link: '/universities/sorbonne',
      title: 'Sorbonne University',
      description: 'Historic institution in Paris.'
    },
    { 
      image: '/spain.jpg', 
      text: 'TU Munich',
      link: '/universities/tum',
      title: 'TU Munich',
      description: 'Excellence in engineering and tech.'
    },
    { 
      image: '/uk.jpg', 
      text: 'NUS Singapore',
      link: '/universities/nus',
      title: 'NUS Singapore',
      description: 'Leading university in Asia.'
    },
    { 
      image: '/tokyo.jpg', 
      text: 'Global Campus',
      link: '/universities/generic',
      title: 'Global Campus',
      description: 'A place for everyone.'
    },
    {
      image: '/grad.jpg', 
      text: 'Madrid University',
      link: '/universities/madrid',
      title: 'Madrid University',
      description: 'Study in sunny Spain.'
    },
    {
      image: '/nijmegen.webp', 
      text: 'Tokyo University',
      link: '/universities/tokyo',
      title: 'Tokyo University',
      description: 'Explore Japanese academics.'
    },
    {
      image: '/stanford.jpg', 
      text: 'My Alma Mater',
      link: '/universities/original',
      title: 'My Alma Mater',
      description: 'Where my journey began.'
    },
    {
      image: '/j.jpg', 
      text: 'My Alma Mater',
      link: '/universities/original',
      title: 'My Alma Mater',
      description: 'Where my journey began.'
    },
  ];


  return (
    <section className="relative min-h-screen flex items-start justify-center pt-16 sm:pt-20 lg:pt-[70px] pb-8 sm:pb-10 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%236366f1%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>

        {/* Floating orbs with parallax effect */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 sm:w-32 sm:h-32 lg:w-48 lg:h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float [animation-delay:2s]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Enhanced Content Section */}
          <div className="max-w-2xl space-y-6 sm:space-y-8">
            {/* Advanced Animated Headline */}
            <div className="space-y-3 sm:space-y-4 pt-8 sm:pt-12 lg:pt-[60px]">
              <FadeInText delay={0.2}>
                <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-gray-900 dark:text-white">
                  Study Abroad &{" "}
                </h1>
              </FadeInText>
              <SlideInUp delay={0.4}>
                <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
                    Transform Your Future
                  </span>
                </h1>
              </SlideInUp>
            </div>

            {/* Enhanced Subheadline */}
            <FadeInText delay={0.6}>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                Expert guidance to secure admissions in world's top
                universities.
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {" "}
                  Your dream education awaits.
                </span>
              </p>
            </FadeInText>

            {/* Interactive Stats Grid */}
            <SlideInUp delay={0.8}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 py-4 sm:py-6">
                <InteractiveStatsCard
                  icon={Users}
                  number="500+"
                  label="Success Stories"
                  color="bg-blue-500"
                  onClick={() => handleStatsClick("success-stories")}
                />
                <InteractiveStatsCard
                  icon={Globe}
                  number="50+"
                  label="Countries"
                  color="bg-purple-500"
                  onClick={() => handleStatsClick("countries")}
                />
                <InteractiveStatsCard
                  icon={TrendingUp}
                  number="98%"
                  label="Success Rate"
                  color="bg-green-500"
                  onClick={() => handleStatsClick("success-rate")}
                />
              </div>
            </SlideInUp>

            {/* Enhanced CTA Buttons */}
            <SlideInUp delay={1.0}>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button
                  size="lg"
                  className="relative font-semibold text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
                >
                  <Link to="/contact"
                  className="inline-flex items-center">
                    Start Your Journey
                    <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="font-semibold text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 border-2 border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 group"
                  asChild
                >
                  <Link to="/success-stories">
                    <Play className="mr-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                    Watch Success Stories
                  </Link>
                </Button>
              </div>
            </SlideInUp>

            {/* Enhanced Trust Indicators */}
            <FadeInText delay={1.2}>
              <div className="space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-medium">
                  🎓 Trusted by students for admissions to top universities
                  worldwide
                </p>
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    ISO Certified
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    24/7 Support
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    Free Consultation
                  </span>
                </div>
              </div>
            </FadeInText>
          </div> {/* Closing div for content section */}

          {/* Enhanced Visual Section */}
          <div className="relative lg:flex lg:justify-end">
            <div className="relative w-full max-w-lg mx-auto lg:mx-0">
              {/* Main Hero Image */}
              <div className="relative z-10">
                <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/src/assets/founder_photo.jpg"
                    alt="Study Abroad Success"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-xl flex items-center justify-center transform rotate-12 animate-float">
                <div className="text-white text-center">
                  <div className="text-lg sm:text-xl font-bold">500+</div>
                  <div className="text-xs">Students</div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl flex items-center justify-center transform -rotate-12 animate-float [animation-delay:1s]">
                <div className="text-white text-center">
                  <div className="text-sm sm:text-base font-bold">98%</div>
                  <div className="text-xs">Success</div>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="currentColor"
            className="text-white/10 dark:text-white/5"
          />
        </svg>
      </div>

      {/* CSS Animations */}
      <style>{`
         @keyframes fade-in {
           from { opacity: 0; transform: translateY(20px); }
           to { opacity: 1; transform: translateY(0); }
         }
         
         @keyframes slide-up {
           from { opacity: 0; transform: translateY(30px); }
           to { opacity: 1; transform: translateY(0); }
         }
         

         
         @keyframes gradient {
           0%, 100% { background-position: 0% 50%; }
           50% { background-position: 100% 50%; }
         }
         
         .animate-fade-in { animation: fade-in 0.8s ease-out; }
         .animate-slide-up { animation: slide-up 0.8s ease-out; }
         .animate-gradient { 
           background-size: 200% 200%; 
           animation: gradient 3s ease infinite; 
         }
       `}</style>
    </section>
  );
};

export default Hero;
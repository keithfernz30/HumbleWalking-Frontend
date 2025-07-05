import { Card, CardContent } from "./ui/card";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  MapPin,
  GraduationCap,
  Star,
  Trophy,
  Globe,
  Calendar,
} from "lucide-react";
import { useState, useEffect } from "react";

const SuccessVideos = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const videos = [
    {
      title: "From Mumbai to MIT Dreams",
      subtitle: "Breaking Barriers in Engineering",
      thumbnail:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      duration: "4:25",
      student: "Arjun Patel",
      destination: "Massachusetts Institute of Technology",
      country: "USA",
      course: "Computer Science & AI",
      rating: 5,
      year: "2024",
      scholarship: "₹45L",
      gradient: "from-purple-600 via-blue-600 to-cyan-500",
    },
    {
      title: "Culinary Excellence in Paris",
      subtitle: "Mastering French Cuisine",
      thumbnail:
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      duration: "3:45",
      student: "Priya Sharma",
      destination: "Le Cordon Bleu",
      country: "France",
      course: "Culinary Arts & Management",
      rating: 5,
      year: "2024",
      scholarship: "₹25L",
      gradient: "from-rose-500 via-pink-500 to-orange-400",
    },
    {
      title: "Medical Breakthrough",
      subtitle: "Healing Lives, Changing Futures",
      thumbnail:
        "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      duration: "5:12",
      student: "Dr. Rahul Gupta",
      destination: "University of Toronto",
      country: "Canada",
      course: "Medicine (MBBS)",
      rating: 5,
      year: "2023",
      scholarship: "₹60L",
      gradient: "from-emerald-500 via-green-500 to-teal-400",
    },
    {
      title: "Oxford Business Leadership",
      subtitle: "Shaping Global Markets",
      thumbnail:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      duration: "4:58",
      student: "Sneha Reddy",
      destination: "Oxford University",
      country: "United Kingdom",
      course: "MBA - International Business",
      rating: 5,
      year: "2024",
      scholarship: "₹50L",
      gradient: "from-indigo-600 via-purple-600 to-pink-500",
    },
    {
      title: "AI Research at Stanford",
      subtitle: "Pioneering Tomorrow's Technology",
      thumbnail:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      duration: "3:33",
      student: "Vikram Singh",
      destination: "Stanford University",
      country: "USA",
      course: "PhD in Artificial Intelligence",
      rating: 5,
      year: "2024",
      scholarship: "₹80L",
      gradient: "from-blue-600 via-cyan-500 to-emerald-400",
    },
    {
      title: "Architecture in Melbourne",
      subtitle: "Building Sustainable Cities",
      thumbnail:
        "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      duration: "4:17",
      student: "Ananya Iyer",
      destination: "University of Melbourne",
      country: "Australia",
      course: "Masters in Architecture",
      rating: 5,
      year: "2023",
      scholarship: "₹35L",
      gradient: "from-amber-500 via-orange-500 to-red-400",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  // Mouse tracking for parallax effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const currentVideo = videos[currentIndex];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500/20 rounded-full filter blur-3xl animate-pulse delay-2000"></div>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-16 lg:py-24">
        {/* Premium Header Section */}
        <div className="text-center mb-12 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 mb-6">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
            <span className="text-white font-medium">
              🎓 Success Stories That Inspire
            </span>
            <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse delay-1000"></div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
            Dreams Take Flight with{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
              Our Guidance
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            Watch how we've transformed the lives of thousands of students,
            turning their international education dreams into reality
          </p>
        </div>

        {/* Main Featured Video */}
        <div
          className="relative mb-12 group max-w-6xl mx-auto"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative">
            {/* Glass Card Container */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={currentVideo.thumbnail}
                  alt={currentVideo.title}
                  className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-110"
                  style={{
                    transform: `scale(${
                      1 + mousePosition.x * 0.02
                    }) translateX(${mousePosition.x * 5}px) translateY(${
                      mousePosition.y * 5
                    }px)`,
                  }}
                />

                {/* Dynamic Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${currentVideo.gradient} opacity-60`}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                {/* Floating Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative group/play">
                    <div className="absolute inset-0 w-24 h-24 bg-white/20 rounded-full animate-ping"></div>
                    <div className="absolute inset-0 w-32 h-32 bg-white/10 rounded-full animate-ping animation-delay-1000"></div>
                    <div className="relative w-24 h-24 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-500 group-hover/play:scale-125 group-hover/play:rotate-12 shadow-2xl">
                      <Play className="w-10 h-10 text-gray-800 fill-current ml-1" />
                    </div>
                  </div>
                </div>

                {/* Premium Badges */}
                <div className="absolute top-6 left-6 flex gap-3">
                  <div className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold border border-white/30">
                    🏆 Featured
                  </div>
                  <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    {currentVideo.scholarship} Scholarship
                  </div>
                </div>

                <div className="absolute top-6 right-6 flex gap-3">
                  <div className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold border border-white/30">
                    {currentVideo.duration}
                  </div>
                  <div className="bg-blue-500/80 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold">
                    {currentVideo.year}
                  </div>
                </div>

                {/* Enhanced Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-black text-white mb-2 group-hover:text-blue-300 transition-colors">
                          {currentVideo.title}
                        </h2>
                        <p className="text-blue-200 text-base md:text-lg font-medium mb-3">
                          {currentVideo.subtitle}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-white/90">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                              <GraduationCap className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <p className="font-bold text-sm">
                                {currentVideo.student}
                              </p>
                              <p className="text-xs text-white/70">
                                {currentVideo.course}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                              <Globe className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <p className="font-bold text-sm">
                                {currentVideo.destination}
                              </p>
                              <p className="text-xs text-white/70">
                                {currentVideo.country}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mt-3">
                          <div className="flex">
                            {[...Array(currentVideo.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 text-yellow-400 fill-current"
                              />
                            ))}
                          </div>
                          <span className="text-white/80 ml-2 text-sm">
                            Exceptional Journey
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/30 hover:bg-white/30 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group/nav"
            >
              <ChevronLeft className="w-8 h-8 text-white group-hover/nav:text-blue-300 transition-colors" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/30 hover:bg-white/30 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group/nav"
            >
              <ChevronRight className="w-8 h-8 text-white group-hover/nav:text-blue-300 transition-colors" />
            </button>
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center gap-4 mb-12">
          {videos.map((video, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative overflow-hidden rounded-xl transition-all duration-500 ${
                index === currentIndex
                  ? "w-16 h-16 ring-4 ring-blue-400 ring-opacity-60"
                  : "w-12 h-12 hover:w-14 hover:h-14 opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${video.gradient} opacity-40`}
              ></div>
              {index === currentIndex && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Premium Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[
            {
              number: "5,000+",
              label: "Dreams Fulfilled",
              icon: Trophy,
              color: "from-yellow-400 to-orange-500",
            },
            {
              number: "50+",
              label: "Countries",
              icon: Globe,
              color: "from-blue-400 to-purple-500",
            },
            {
              number: "98%",
              label: "Success Rate",
              icon: Star,
              color: "from-green-400 to-emerald-500",
            },
            {
              number: "15+",
              label: "Years Excellence",
              icon: Calendar,
              color: "from-pink-400 to-rose-500",
            },
          ].map((stat, index) => (
            <div key={index} className="group">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:bg-white/20">
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-black text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {stat.number}
                </div>
                <div className="text-white/70 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-12 py-4 rounded-2xl hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 text-lg font-bold shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105">
              🎬 Watch All Success Stories
            </button>
            <button className="bg-white/10 backdrop-blur-xl text-white border-2 border-white/30 px-12 py-4 rounded-2xl hover:bg-white/20 transition-all duration-300 text-lg font-bold shadow-2xl transform hover:scale-105">
              🚀 Start Your Journey Today
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
};

export default SuccessVideos;

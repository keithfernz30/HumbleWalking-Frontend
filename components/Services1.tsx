import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Check,
  Star,
  Users,
  Zap,
  Shield,
  GraduationCap,
  FileText,
  DollarSign,
  Plane,
  BookOpen,
  HeartHandshake,
  Play,
  Pause,
} from "lucide-react";


const Services1 = () => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const services = [
    {
      id: "university-selection",
      title: "University Selection",
      description:
        "Get personalized recommendations based on your academic profile and career goals.",
      features: [
        "Profile assessment",
        "University matching",
        "Program recommendations",
      ],
      icon: <GraduationCap className="h-8 w-8" />,
      popular: false,


      delay: "0ms",
    },
    {
      id: "application-support",
      title: "Application Support",
      description:
        "Complete assistance with applications, essays, and documentation.",
      features: ["Essay writing", "Document preparation", "Application review"],
      icon: <FileText className="h-8 w-8" />,
      popular: true,
      color: "from-black to-blue-800 dark:from-blue-600 dark:to-blue-400",
      delay: "100ms",
    },
    {
      id: "scholarship-guidance",
      title: "Scholarship Guidance",
      description:
        "Find and apply for scholarships and financial aid opportunities.",
      features: [
        "Scholarship search",
        "Application assistance",
        "Interview preparation",
      ],
      icon: <DollarSign className="h-8 w-8" />,
      popular: false,

      color: "from-black to-blue-800 dark:from-blue-600 dark:to-blue-400",

      delay: "200ms",
    },
    {
      id: "visa-assistance",
      title: "Visa Assistance",
      description:
        "Navigate the visa process with our expert guidance and support.",
      features: [
        "Visa documentation",
        "Process guidance",
        "Interview preparation",
      ],
      icon: <Plane className="h-8 w-8" />,
      popular: false,
      color: "from-black to-blue-800 dark:from-blue-600 dark:to-blue-400",
      delay: "300ms",
    },
    {
      id: "test-preparation",
      title: "Test Preparation",
      description:
        "Comprehensive preparation for IELTS, TOEFL, GRE, GMAT, and other tests.",
      features: ["Study materials", "Practice tests", "Expert tutoring"],
      icon: <BookOpen className="h-8 w-8" />,
      popular: false,
      color: "from-black to-blue-800 dark:from-blue-600 dark:to-blue-400",
      delay: "400ms",
    },
    {
      id: "settlement-support",
      title: "Settlement Support",
      description:
        "Continued guidance throughout your academic journey abroad.",
      features: [
        "Pre-departure briefing",
        "Accommodation assistance",
        "Career guidance",
      ],
      icon: <HeartHandshake className="h-8 w-8" />,
      popular: false,
      color: "from-black to-blue-800 dark:from-blue-600 dark:to-blue-400",
      delay: "500ms",
    },
    {
      id: "strategy",
      step: "02",
      title: "Strategy",
      description: "We develop a tailored plan to achieve your objectives.",
      icon: <Zap className="h-6 w-6" />,
      position: 1,
    },
    {
      id: "execution",
      step: "03",
      title: "Execution",
      description: "We implement the solution with precision and care.",
      icon: <Shield className="h-6 w-6" />,
      position: 2,
    },
    {
      id: "optimization",
      step: "04",
      title: "Optimization",
      description: "We monitor, analyze, and improve for best results.",
      icon: <Star className="h-6 w-6" />,
      position: 3,
    },
  ];

  // Define process steps for the interactive process section
  const processSteps = [
    {
      id: "strategy",
      step: "02",
      title: "Strategy",
      description: "We develop a tailored plan to achieve your objectives.",
      icon: <Zap className="h-6 w-6" />,
      position: 1,
    },
    {
      id: "execution",
      step: "03",
      title: "Execution",
      description: "We implement the solution with precision and care.",
      icon: <Shield className="h-6 w-6" />,
      position: 2,
    },
    {
      id: "optimization",
      step: "04",
      title: "Optimization",
      description: "We monitor, analyze, and improve for best results.",
      icon: <Star className="h-6 w-6" />,
      position: 3,
    },
  ];

  const testimonials = [
    {
      id: "sarah-johnson",
      name: "Sarah Johnson",
      company: "University of Oxford Graduate",
      text: "The team delivered exceptional results that exceeded our expectations. Got into my dream university!",
      rating: 5,
      image: "👩‍🎓",
      delay: "0ms",
    },
    {
      id: "michael-chen",
      name: "Michael Chen",
      company: "Stanford University",
      text: "Professional, timely, and incredibly talented. They transformed my application completely.",
      rating: 5,
      image: "👨‍💼",
      delay: "200ms",
    },
    {
      id: "emily-rodriguez",
      name: "Emily Rodriguez",
      company: "Harvard Business School",
      text: "Outstanding service and attention to detail. The scholarship guidance was remarkable.",
      rating: 5,
      image: "👩‍💻",
      delay: "400ms",
    },
  ];

  // Auto-advance process steps
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % processSteps.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, processSteps.length]);

  const handleStepClick = (stepPosition: React.SetStateAction<number>) => {
    setActiveStep(stepPosition);
    setIsAutoPlaying(false);
  };

  return (
    <>
      <style>{`
        @keyframes fade-up {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
       
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
       
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 1; }
          100% { transform: scale(2.4); opacity: 0; }
        }
       
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
       
        .animate-fade-up {
          animation: fade-up 0.7s ease forwards;
        }
       
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
       
        .animate-pulse-ring {
          animation: pulse-ring 2s infinite;
        }
       
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
       
        .gradient-border {
          background: linear-gradient(45deg, #3b82f6, #8b5cf6, #06b6d4, #10b981);
          background-size: 400% 400%;
          animation: gradient-shift 3s ease infinite;
        }
       
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
        

        <section
          id="services"
          className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-900 to-blue-500 dark:from-blue-600 dark:to-blue-400 rounded-full mb-6 animate-float">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-black to-blue-600 dark:from-white dark:to-blue-400 bg-clip-text text-transparent mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive support for every step of your study abroad journey,
              from university selection to settling in your new country.
            </p>
            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-blue-900 to-blue-500 dark:from-blue-600 dark:to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className={`relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg dark:shadow-2xl transform transition-all duration-700 ease-out hover:shadow-2xl hover:scale-105 p-8 group cursor-pointer overflow-hidden ${
                  service.popular
                    ? "ring-2 ring-purple-500 dark:ring-purple-400"
                    : ""
                }`}
                style={{
                  animationDelay: service.delay,
                  transform:
                    hoveredService === service.id
                      ? "translateY(-8px) scale(1.02)"
                      : "translateY(0) scale(1)",
                }}
              >
                {/* Animated background gradient */}
                {hoveredService === service.id && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 dark:opacity-20 transition-opacity duration-500`}
                  />
                )}
                {/* Shimmer effect on hover */}
                {hoveredService === service.id && (
                  <div className="absolute inset-0 shimmer opacity-90" />
                )}
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="pt-3.5 bg-gradient-to-r from-black to-blue-500 dark:from-blue-600 dark:to-blue-400 bg-opacity-100 text-white px-4 py-1 rounded-full font-semibold text-sm shadow-lg">
                      ⭐ Most Popular
                    </div>
                  </div>
                )}

                <div className="flex items-center mb-6">
                  <div
                    className={`relative bg-gradient-to-br ${service.color} p-4 rounded-2xl mr-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110`}
                  >
                    {hoveredService === service.id && (
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl animate-pulse-ring`}
                      />
                    )}
                    <div className="relative text-white">{service.icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-black group-hover:to-blue-600 dark:group-hover:from-white dark:group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-500">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features?.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center group-hover:translate-x-2 transition-transform duration-300"
                    >
                      <div className="relative">
                        <Check className="h-5 w-5 text-green-500 dark:text-green-400 mr-3 transition-all duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:scale-110" />
                        {hoveredService === service.id && (
                          <div className="absolute inset-0 bg-gray-500 dark:bg-gray-400 rounded-full animate-pulse-ring opacity-30" />
                        )}
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full relative overflow-hidden bg-gradient-to-r ${service.color} text-white py-4 rounded-2xl font-semibold transform transition-all duration-500 hover:shadow-lg group-hover:scale-105 active:scale-95`}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                  {hoveredService === service.id && (
                    <div className="absolute inset-0 bg-white opacity-20 shimmer" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>
      {/* Interactive Process Section */}
  
      <section className="bg-gradient-to-r from-blue-400 via-blue-600 to-blue-800 py-20 relative overflow-hidden"></section>
        <div className="absolute inset-0 bg-black opacity-10"></div>

      <section className="bg-gradient-to-r from-blue-400 via-blue-600 to-blue-800 dark:from-gray-800 dark:via-gray-700 dark:to-gray-600 py-20 relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-black opacity-10 dark:opacity-30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">
              Our Interactive Process
            </h2>
            </div>

            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8"></p>

            <p className="text-xl text-blue-100 dark:text-gray-200 max-w-2xl mx-auto mb-8">

              A streamlined approach that ensures quality results and
              transparent communication.
            </p>

            <div className="flex items-center justify-center gap-4 mb-8">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className={`flex items-center gap-2 bg-white bg-opacity-20 text-white px-4 py-2 rounded-full hover:bg-opacity-30 transition-all duration-300 ${
                  isAutoPlaying ? "animate-pulse" : ""
                }`}
              >
                {isAutoPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                {isAutoPlaying ? "Pause" : "Play"} Demo
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connection lines */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-white bg-opacity-30"></div>

{processSteps.map((process) => (
  <div
    key={process.id}
    className={`text-center transition-all duration-700 ${
      activeStep === process.position
        ? "transform scale-110"
        : "transform scale-100"
    }`}
    onClick={() => handleStepClick(process.position)}
  >
    <div
      className={`relative mx-auto mb-6 cursor-pointer transition-all duration-500 ${
        activeStep === process.position ? "animate-float" : ""
      }`}
    >
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mx-auto transition-all duration-500 ${
          activeStep === process.position
            ? "bg-white text-blue-600 dark:text-gray-800 shadow-2xl"
            : "bg-white bg-opacity-20 text-white hover:bg-opacity-30"
        }`}
      >
        {activeStep === process.position
          ? process.icon
          : process.step}
      </div>

      {activeStep === process.position && (
        <>
          <div className="absolute inset-0 bg-white rounded-full opacity-30"></div>
          <div className="absolute -inset-2 bg-white rounded-full animate-pulse-ring opacity-20"></div>
        </>
      )}
    </div>

    <h3
      className={`text-xl font-semibold mb-2 transition-all duration-500 ${
        activeStep === process.position
          ? "text-white text-2xl"
          : "text-blue-100 dark:text-gray-200"
      }`}
    >
      {process.title}
    </h3>

    <p
      className={`transition-all duration-500 ${
        activeStep === process.position
          ? "text-blue-100 dark:text-gray-200 text-lg"
          : "text-blue-200 dark:text-gray-300 text-base"
      }`}
    >
      {process.description}
    </p>
  </div>
))}
          </div>

          {/* Progress bar */}
          <div className="mt-12 max-w-md mx-auto">
            <div className="bg-white bg-opacity-20 h-2 rounded-full overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${((activeStep + 1) / processSteps.length) * 100}%`,
                }}
              ></div>
            </div>

            <div className="text-center mt-2 text-blue-100">

            <div className="text-center mt-2 text-blue-100 dark:text-gray-200">

              Step {activeStep + 1} of {processSteps.length}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}

      <section className="bg-gray-50 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600"></p>
            </div>
            </div>
            </section>

      <section className="bg-gray-50 dark:bg-gray-900 py-20 overflow-hidden transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">

              Don't just take our word for it - hear from our satisfied clients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}

                className="group relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg dark:shadow-2xl p-8 cursor-pointer transition-all duration-700 hover:shadow-2xl hover:scale-105 hover:-translate-y-4 active:scale-95 overflow-hidden"

                style={{ animationDelay: testimonial.delay }}
              >
                {/* Gradient border effect */}
                <div className="absolute inset-0 gradient-border rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute inset-[2px] bg-white rounded-3xl"></div>

                <div className="absolute inset-[2px] bg-white dark:bg-gray-800 rounded-3xl"></div>


                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      {Array.from(
                        { length: testimonial.rating },
                        (_, starIndex) => (
                          <Star
                            key={`${testimonial.id}-star-${starIndex}`}
                            className="h-5 w-5 text-yellow-400 fill-current transition-all duration-300 group-hover:scale-125 group-hover:rotate-12"
                            style={{ transitionDelay: `${starIndex * 100}ms` }}
                          />
                        )
                      )}
                    </div>
                    <div
                      className="text-4xl animate-float"
                      style={{ animationDelay: testimonial.delay }}
                    >
                      {testimonial.image}
                    </div>
                  </div>


                  <p className="text-gray-700 mb-6 italic text-lg leading-relaxed group-hover:text-gray-900 transition-colors duration-300"></p>

                  <p className="text-gray-700 dark:text-gray-300 mb-6 italic text-lg leading-relaxed group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">

                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center">
                    <div>

                      <h4 className="font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-blue-600 font-semibold"></p>

                      <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold">

                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}

      <section className="relative bg-gradient-to-r from-black via blue-800 to-blue-400 text-white py-20 overflow-hidden">
      </section>
      <section className="relative bg-gradient-to-r from-black via-blue-800 to-blue-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 text-white py-20 overflow-hidden transition-colors duration-300">

        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white bg-opacity-10 rounded-full animate-float"></div>
          <div
            className="absolute top-20 right-20 w-16 h-16 bg-white bg-opacity-10 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute bottom-10 left-1/4 w-12 h-12 bg-white bg-opacity-10 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-20 right-1/3 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-float"
            style={{ animationDelay: "0.5s" }}
          ></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold mb-6 animate-fade-up">
            Ready to Get Started?
          </h2>
          <p
            className="text-xl mb-8 opacity-90 animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            Let's discuss how we can help transform your dreams into reality
            with our services.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
            style={{ animationDelay: "400ms" }}
          >

            <button className="group relative overflow-hidden bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold transition-all duration-500 hover:shadow-2xl hover:scale-105 active:scale-95"></button>

            <button className="group relative overflow-hidden bg-white text-blue-600 dark:text-gray-800 px-8 py-4 rounded-2xl font-bold transition-all duration-500 hover:shadow-2xl hover:scale-105 active:scale-95">

              <span className="relative z-10 flex items-center justify-center">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
              </span>

              <div className="absolute inset-0 bg-gradient-to-r from-black to-blue-800 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
          </div>

          <div className="mt-8 text-blue-100">

              <div className="absolute inset-0 bg-gradient-to-r from-black to-blue-800 dark:from-gray-700 dark:to-gray-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          </div>

          <div className="mt-8 text-blue-100 dark:text-gray-200">

            <p className="animate-fade-up" style={{ animationDelay: "600ms" }}>
              🎓 Join 10,000+ students who achieved their dreams
            </p>
          </div>
        </div>
      </section>
      
    </>
  );
};

export default Services1;

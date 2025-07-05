import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppSticky from "../components/whatsapp_icon";
import Contact_Page from "../components/tools/Contact_Page";
import Gpa_calci from "../components/tools/Gpa_calci";
import CountryComp from "../components/tools/CountryComp";
import { useState } from "react";
import OwlScrollIndicator from "../components/OwlScrollIndicator";
import {
  Calculator,
  HelpCircle,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles,
  BookOpen,
  GraduationCap,
  Users,
  Award,
  CheckCircle,
  Star,
  TrendingUp,
} from "lucide-react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Tools data
const tools = [
  {
    id: "gpa",
    icon: <Calculator className="w-8 h-8" />,
    title: "GPA Calculator",
    description:
      "Calculate your GPA accurately with our advanced calculator that supports multiple grading systems.",
    color: "from-blue-500 to-cyan-500",
    features: [
      "Multiple grading systems",
      "Semester tracking",
      "Export results",
    ],
    popular: true,
  },
  {
    id: "quiz",
    icon: <HelpCircle className="w-8 h-8" />,
    title: "Study Destination Quiz",
    description:
      "Discover your ideal study destination based on your preferences, budget, and academic background.",
    color: "from-purple-500 to-pink-500",
    features: [
      "Personalized results",
      "Country matching",
      "University suggestions",
    ],
    comingSoon: true,
  },
  {
    id: "Callback",
    icon: <Phone className="w-8 h-8" />,
    title: "Request Callback",
    description:
      "Schedule a free consultation with our expert counselors to discuss your study abroad plans.",
    color: "from-green-500 to-emerald-500",
    features: ["Free consultation", "Expert guidance", "24/7 support"],
  },
  {
    id: "country",
    icon: <MapPin className="w-8 h-8" />,
    title: "Country Comparison",
    description:
      "Compare study destinations side-by-side to make informed decisions about your education.",
    color: "from-orange-500 to-red-500",
    features: ["Side-by-side comparison", "Cost analysis", "Visa requirements"],
  },
];

// Success metrics
const metrics = [
  {
    icon: <Users className="w-6 h-6" />,
    number: "15,000+",
    label: "Students Helped",
  },
  { icon: <Award className="w-6 h-6" />, number: "98%", label: "Success Rate" },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    number: "500+",
    label: "Universities",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    number: "25+",
    label: "Countries",
  },
];

const StudyQuiz = () => (
  <motion.div
    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
  >
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6">
        <Sparkles className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Study Destination Quiz
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
        Coming soon: A comprehensive quiz to guide you to your ideal study
        destination based on your preferences, budget, and academic background.
      </p>
      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
        <p className="text-purple-700 dark:text-purple-300 font-medium">
          🚀 Feature launching soon with AI-powered recommendations!
        </p>
      </div>
    </div>
  </motion.div>
);

const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
      {/* Hero Section */}
      <section className="pt-24 pb-16 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="order-2 lg:order-1"
            >
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6 shadow-lg shadow-blue-500/25"
                variants={fadeInUp}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <BookOpen className="w-8 h-8 text-white" />
              </motion.div>

              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                variants={fadeInUp}
              >
                <span className="text-gray-900 dark:text-white">Explore </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Student Tools
                </span>
                <span className="text-gray-900 dark:text-white"> and </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-500">
                  Services
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
                variants={fadeInUp}
              >
                Everything you need to plan your{" "}
                <span className="font-bold text-red-500">Study Abroad</span>{" "}
                journey — from{" "}
                <span className="font-bold text-purple-500">
                  GPA calculators
                </span>{" "}
                to{" "}
                <span className="font-bold text-green-500">
                  Country comparisons
                </span>
                .
              </motion.p>

              {/* Success Metrics */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                variants={fadeInUp}
              >
                {metrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg mb-2 text-white">
                      {metric.icon}
                    </div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {metric.number}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div className="flex flex-wrap gap-4" variants={fadeInUp}>
                <button className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105">
                  <span className="relative z-10 flex items-center">
                    Get Started
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                <button className="group border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:border-blue-500 hover:text-blue-500 dark:hover:text-blue-400">
                  Learn More
                </button>
              </motion.div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInRight}
              className="order-1 lg:order-2 text-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                  alt="Students using study tools"
                  className="relative rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Free Tools
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Choose Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Perfect Tool
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Select from our comprehensive suite of tools designed to make your
              study abroad journey smoother.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {tools.map((tool) => (
              <motion.div
                key={tool.id}
                className="relative group cursor-pointer"
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={() =>
                  setActiveTool(activeTool === tool.id ? null : tool.id)
                }
              >
                <div
                  className={`relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50 group-hover:shadow-xl transition-all duration-300 ${
                    activeTool === tool.id
                      ? "ring-2 ring-blue-500 shadow-blue-500/25"
                      : ""
                  }`}
                >
                  {/* Popular Badge */}
                  {tool.popular && (
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Popular
                    </div>
                  )}

                  {/* Coming Soon Badge */}
                  {tool.comingSoon && (
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Coming Soon
                    </div>
                  )}

                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${tool.color} rounded-full mb-4 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {tool.icon}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {tool.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {tool.description}
                  </p>

                  <div className="space-y-2">
                    {tool.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span
                      className={`text-sm font-semibold ${
                        activeTool === tool.id
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {activeTool === tool.id ? "Active" : "Click to use"}
                    </span>
                    <ArrowRight
                      className={`w-5 h-5 transition-all duration-300 ${
                        activeTool === tool.id
                          ? "text-blue-600 dark:text-blue-400 translate-x-1"
                          : "text-gray-400 group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Active Tool Display */}
          <AnimatePresence mode="wait">
            {activeTool && (
              <motion.div
                key={activeTool}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto"
              >
                {activeTool === "quiz" && <StudyQuiz />}
                {activeTool === "Callback" && (
                  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                    <Contact_Page />
                  </div>
                )}
                {activeTool === "country" && (
                  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                    <CountryComp />
                  </div>
                )}
                {activeTool === "gpa" && (
                  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                    <Gpa_calci />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6"
              variants={fadeInUp}
            >
              Need Personalized Guidance?
            </motion.h2>
            <motion.p
              className="text-xl md:text-2xl mb-8 opacity-90"
              variants={fadeInUp}
            >
              Let our expert counselors help you create a customized study
              abroad plan.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <button className="group relative overflow-hidden bg-white text-blue-600 px-8 py-4 rounded-full font-semibold shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
                <span className="relative z-10 flex items-center justify-center">
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
              <button className="group border-2 border-white text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-white hover:text-blue-600">
                Explore Services
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tools;

import Header from "../components/Header";
import Footer from "../components/Footer";
// import About from '../components/About';
// import Globe from '../components/Globe';
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  Award,
  MapPin,
  Star,
  CheckCircle,
  ArrowRight,
  Quote,
  Heart,
  Building,
  Target,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Statistics data
const stats = [
  {
    icon: <Users className="w-8 h-8" />,
    number: "15,000+",
    label: "Students",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Award className="w-8 h-8" />,
    number: "98%",
    label: "Success Rate",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: <MapPin className="w-8 h-8" />,
    number: "25+",
    label: "Countries",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <Building className="w-8 h-8" />,
    number: "500+",
    label: "Universities",
    color: "from-orange-500 to-red-500",
  },
];

// Mission values
const values = [
  {
    icon: <Target className="w-12 h-12" />,
    title: "Our Mission",
    description:
      "To democratize global education by making study abroad accessible, affordable, and achievable for every ambitious student.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: <Lightbulb className="w-12 h-12" />,
    title: "Our Vision",
    description:
      "To be the world's most trusted platform connecting students with their dream universities and creating a borderless educational ecosystem.",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Our Values",
    description:
      "Integrity, Excellence, Innovation, and Student-centricity guide everything we do. Your success is our ultimate measure of achievement.",
    color: "from-green-500 to-teal-600",
  },
];

// Team testimonials
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Senior Education Counselor",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
    quote:
      "Seeing students achieve their dreams of studying abroad is what drives me every day. Every success story motivates us to do better.",
  },
  {
    name: "Michael Chen",
    role: "Visa Specialist",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote:
      "The visa process doesn't have to be daunting. With the right guidance and preparation, students can navigate it confidently.",
  },
  {
    name: "Emily Rodriguez",
    role: "University Relations Manager",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote:
      "Building strong relationships with universities worldwide ensures our students get the best opportunities and support.",
  },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />

      {/* Hero Section */}
      <section className="pt-24 pb-16 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-8 shadow-lg shadow-blue-500/25"
              variants={fadeInUp}
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <GraduationCap className="w-10 h-10 text-white" />
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-600 to-indigo-600 dark:from-white dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent mb-6"
              variants={fadeInUp}
            >
              About{" "}
              <span className="relative bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                HumbleWalking
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
              </span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed px-4 sm:px-0"
              variants={fadeInUp}
            >
              Your trusted partner in achieving global education dreams,
              transforming aspirations into achievements.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-4"
              variants={fadeInUp}
            >
              <Link
                to="/services"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105 text-sm sm:text-base inline-flex items-center justify-center" // Added inline-flex for Link consistency
              >
                <span className="relative z-10 flex items-center">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center shadow-lg shadow-gray-200/50 dark:shadow-gray-700/25 border border-gray-200/50 dark:border-gray-700/50 group-hover:shadow-xl transition-all duration-300">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${stat.color} rounded-full mb-3 sm:mb-4 text-white shadow-lg`}
                  >
                    {stat.icon}
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop"
                  alt="Students studying abroad"
                  className="relative rounded-2xl shadow-2xl w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white dark:bg-gray-800 rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                      4.9/5 Rating
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Journey{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  & Story
                </span>
              </h2>
              <div className="space-y-4 sm:space-y-6 text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
                <p>
                  Founded in 2018, HumbleWalking began with a simple yet
                  powerful vision: to make quality international education
                  accessible to every deserving student, regardless of their
                  background or circumstances.
                </p>
                <p>
                  What started as a small consultancy has grown into a
                  comprehensive platform serving thousands of students
                  worldwide. Our team of dedicated professionals brings together
                  decades of experience in international education, visa
                  processing, and student support services.
                </p>
                <p>
                  Today, we're proud to have helped over 15,000 students achieve
                  their dreams of studying abroad, with partnerships spanning
                  25+ countries and 500+ universities globally.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
                {[
                  "Personalized counseling for every student",
                  "End-to-end support from application to arrival",
                  "Transparent and affordable services",
                  "24/7 student support system",
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium text-sm sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 sm:py-20 bg-white/50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Drives Us{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Forward
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4 sm:px-0">
              Our core principles that guide every decision and shape every
              interaction with our students.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6 sm:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50 group-hover:shadow-xl transition-all duration-300">
                  <div
                    className={`flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${value.color} rounded-2xl mb-4 sm:mb-6 text-white shadow-lg mx-auto md:mx-0`}
                  >
                    {value.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 text-center md:text-left">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base text-center md:text-left">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Expert Team
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4 sm:px-0">
              Passionate professionals dedicated to your success.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6 sm:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50 group-hover:shadow-xl transition-all duration-300">
                  <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500 mb-3 sm:mb-4" />
                  <p className="text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 italic leading-relaxed text-sm sm:text-base">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                        {testimonial.name}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
              variants={fadeInUp}
            >
              Ready to Start Your Journey?
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 opacity-90 px-4 sm:px-0"
              variants={fadeInUp}
            >
              Join thousands of successful students who trusted us with their
              dreams.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0"
              variants={fadeInUp}
            >
              <Link
                to="/careers" 
                className="group relative overflow-hidden bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 text-sm sm:text-base inline-flex items-center justify-center" // Added inline-flex for Link consistency
              >
                <span className="relative z-10 flex items-center justify-center">
                  Start Your Application
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              <Link
                to="/contact" 
                className="group border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-300 hover:bg-white hover:text-blue-600 text-sm sm:text-base inline-flex items-center justify-center" // Added inline-flex for Link consistency
              >
                Schedule Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
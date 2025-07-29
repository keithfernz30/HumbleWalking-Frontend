import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Icon components as inline SVGs
  const EnvelopeIcon = () => (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );

  const PhoneIcon = () => (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );

  const MapPinIcon = () => (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );

  // Study destinations data
  const studyDestinations = [
    { name: "United Kingdom", href: "/uk" },
    { name: "Ireland", href: "/ireland" },
    { name: "Spain", href: "/spain" },
    { name: "France", href: "/france" },
    { name: "Sweden", href: "/sweden" },
    { name: "Japan", href: "/japan" },
    { name: "South Korea", href: "/south-korea" },
    { name: "Germany", href: "/germany" },
    { name: "Netherlands", href: "/netherlands" },
    { name: "Australia", href: "/australia" },
    { name: "Canada", href: "/canada" },
    { name: "United States", href: "/usa" },
    { name: "Italy", href: "/italy" },
    { name: "Switzerland", href: "/switzerland" },
    { name: "Austria", href: "/austria" },
    { name: "NewZealand", href: "/NewZealand" },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-100 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-indigo-900/20"></div>
      
      {/* Main Footer Content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Brand Column */}
            <div className="lg:col-span-1 text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start space-y-4">
                <div className="flex items-center space-x-3">
                  <img
                    src="/logo-mascot.png"
                    alt="HumbleWalking Logo"
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <h3 className="text-2xl font-bold text-white">
                    HumbleWalking
                  </h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                  Your trusted partner for overseas education. We guide students to
                  achieve their dreams of studying in top universities worldwide
                  with personalized support and expert guidance.
                </p>
                <div className="flex space-x-3">
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-gray-800 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                    aria-label="X"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.5 0h-4.7L12 9.3 6.2 0H0l9 13.4L0 24h4.7l6.9-10.3L17.8 24H24l-9.3-13.4L22.5 0z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/humble.walking/"
                    className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/yash-shah-47a835307/"
                    className="w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors duration-300"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Services Column */}
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-gray-700">
                Our Services
              </h3>
              <ul className="space-y-2">
                {[
                  "University Selection",
                  "Application Support", 
                  "Visa Guidance",
                  "Scholarship Assistance",
                  "Test Preparation",
                  "Career Counseling"
                ].map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Study Destinations Column */}
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-gray-700">
                Study Destinations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {studyDestinations.slice(0, 8).map((destination, index) => (
                  <Link
                    key={index}
                    to={destination.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {destination.name}
                  </Link>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  to="/#study-destinations-globe"
                  className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors duration-300"
                >
                  View All Destinations →
                </Link>
              </div>
            </div>

            {/* Contact Column */}
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-gray-700">
                Contact Us
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-center lg:justify-start space-x-3">
                  <EnvelopeIcon />
                  <span className="text-gray-300 text-sm">info@humblewalking.com</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-3">
                  <PhoneIcon />
                  <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-3">
                  <MapPinIcon />
                  <span className="text-gray-300 text-sm">Global Offices</span>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <Link
                  to="/contact"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg transition-colors duration-300 text-sm font-medium"
                >
                  Get Free Consultation
                </Link>
                <Link
                  to="/tools"
                  className="block w-full border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white text-center py-2 px-4 rounded-lg transition-colors duration-300 text-sm font-medium"
                >
                  Download Brochure
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <div className="text-center sm:text-left">
                <p className="text-gray-400 text-sm">
                  © {currentYear} HumbleWalking. All rights reserved.
                </p>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-end space-x-6">
                <Link to="/about" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                  About Us
                </Link>
                <Link to="/services" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                  Services
                </Link>
                <Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                  Contact
                </Link>
                <Link to="/careers" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                  Careers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

const navigation = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Tools", href: "/tools" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(href);

  const renderNavLinks = (onClick?: () => void, className = "") =>
    navigation.map((item) => (
      <Link
        key={item.name}
        to={item.href}
        className={`relative group font-body text-sm font-medium transition-all duration-300 ease-out hover:text-blue-600 dark:hover:text-blue-400 ${
          isActive(item.href) 
            ? "text-blue-600 dark:text-blue-400" 
            : "text-gray-700 dark:text-gray-300"
        } ${className}`}
        onClick={onClick}
      >
        {item.name}
        <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full ${
          isActive(item.href) ? "w-full" : ""
        }`} />
      </Link>
    ));

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
      scrolled 
        ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-white/5 border-b border-gray-200/50 dark:border-gray-700/50" 
        : "bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border-b border-transparent"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo with enhanced styling */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              <img
                src="/logo-mascot.png"
                alt="HumbleWalking Logo"
                className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl object-cover ring-2 ring-white/20 shadow-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                HumbleWalking
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium hidden sm:block">
                Study Abroad Experts
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with enhanced styling */}
 jai_dev
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">

          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-10">
 master
            {renderNavLinks()}

            {/* Enhanced Join Community Dropdown */}
            <div className="relative">
              <button
                className="group font-body text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 flex items-center gap-2 focus:outline-none px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
              >
                <Sparkles className="h-4 w-4 text-yellow-500" />
                <span className="hidden xl:inline">Join Community</span>
                <span className="xl:hidden">Community</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 group-hover:text-blue-500 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute z-50 top-full left-0 w-64 mt-3 rounded-2xl shadow-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 overflow-hidden ${
                  isDropdownOpen
                    ? "opacity-100 visible translate-y-0 scale-100"
                    : "opacity-0 invisible -translate-y-3 scale-95"
                }`}
              >
                <div className="p-1">
                  <a
                    href="https://www.linkedin.com/groups/14719414/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                      in
                    </div>
                    <div>
                      <div className="font-medium">LinkedIn Community</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Connect with peers</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <Link
              to="/careers"
              className="relative group font-body text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
            >
              Careers
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          </nav>

          {/* Enhanced Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-4">
            <DarkModeToggle />
            <Button className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 hover:from-blue-700 hover:via-purple-700 hover:to-blue-900 text-white font-medium px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group">
              <span className="relative z-10 text-sm sm:text-base">Sign Up</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          </div>

          {/* Enhanced Mobile Right Side */}
          <div className="lg:hidden flex items-center space-x-2 sm:space-x-3">
            <DarkModeToggle />
            <button
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
            <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-2">
              {renderNavLinks(
                () => setIsMenuOpen(false),
                "block px-4 py-3 text-base rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              )}

              {/* Enhanced Mobile Join Community */}
              <a
                href="https://www.linkedin.com/groups/14719414/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 font-body text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                <Sparkles className="h-4 w-4 text-yellow-500" />
                Join Community
              </a>

              <Link
                to="/careers"
                className="block px-4 py-3 font-body text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Careers
              </Link>

              <div className="pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                <Button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 hover:from-blue-700 hover:via-purple-700 hover:to-blue-900 text-white font-medium py-3 rounded-xl shadow-lg transform hover:scale-[1.02] transition-all duration-300">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

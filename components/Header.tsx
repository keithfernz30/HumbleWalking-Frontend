import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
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
  const location = useLocation();

  const isActive = (href: string) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(href);

  const renderNavLinks = (onClick?: () => void, className = "") =>
    navigation.map((item) => (
      <Link
        key={item.name}
        to={item.href}
        className={`font-body text-sm font-medium transition-colors hover:text-primary ${
          isActive(item.href) ? "text-primary" : "text-muted-foreground"
        } ${className}`}
        onClick={onClick}
      >
        {item.name}
      </Link>
    ));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/logo-mascot.png"
              alt="HumbleWalking Logo"
              className="w-10 h-10 rounded-lg object-cover"
            />
            <span className="font-heading text-xl md:text-2xl font-bold text-foreground">
              HumbleWalking
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {renderNavLinks()}

            {/* Join Community Dropdown */}
            <div className="relative">
              <button
                className="font-body text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 focus:outline-none"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
              >
                Join Community
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute z-50 top-full left-0 w-56 mt-2 rounded-md shadow-lg bg-white dark:bg-gray-800 border border-border transition-all duration-200 ${
                  isDropdownOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                <a
                  href="https://www.linkedin.com/groups/14719414/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition"
                >
                  LinkedIn Community
                </a>
              </div>
            </div>

            <Link
              to="/careers"
              className="font-body text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Careers
            </Link>
          </nav>

          {/* Desktop Right Side - Dark Mode + CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <DarkModeToggle />
            <Button className="gradient-blue text-primary-foreground text-sm px-4 py-2 rounded-md">
              Sign Up
            </Button>
          </div>

          {/* Mobile Right Side - Dark Mode + Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <DarkModeToggle />
            <button
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {renderNavLinks(
                () => setIsMenuOpen(false),
                "block px-3 py-2 text-base"
              )}

              {/* Join Community Link for Mobile */}
              <a
                href="https://www.linkedin.com/groups/14719414/"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 font-body text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded transition"
              >
                Join Community
              </a>

              <Link
                to="/careers"
                className="block px-3 py-2 font-body text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Careers
              </Link>

              <Button className="w-full gradient-blue text-primary-foreground mt-2">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

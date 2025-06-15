// import SocialMediaLinks from "./SocialMediaLinks";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 gradient-subtle rounded-lg flex items-center justify-center">
                <span className="font-heading text-xs text-white font-bold">
                  HW
                </span>
              </div>
              <span className="font-heading text-xl font-bold">
                HumbleWalking
              </span>
            </div>
            <p className="font-body text-primary-foreground/80 mb-4">
              Making quality international education accessible to students
              worldwide.
            </p>
            {/* <SocialMediaLinks /> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-subheading text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="font-body text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="font-body text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="font-body text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/tools"
                  className="font-body text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-subheading text-lg font-semibold mb-4">
              Services
            </h3>
            <ul className="space-y-2 font-body text-primary-foreground/80">
              <li>University Selection</li>
              <li>Application Support</li>
              <li>Visa Assistance</li>
              <li>Test Preparation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-subheading text-lg font-semibold mb-4">
              Contact Info
            </h3>
            <div className="space-y-2 font-body text-primary-foreground/80">
              <p>123 Education Street</p>
              <p>Study City, SC 12345</p>
              <p>+1 (555) 123-4567</p>
              <p>info@humblewalking.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="font-body text-primary-foreground/80">
            © 2024 HumbleWalking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

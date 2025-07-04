import React from "react";
import "./ContactPage.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const ContactPage: React.FC = () => {
  return (
    <div className="contact-page">
      <header className="header">
        <div className="left-section">
          <div className="logo-circle">HW</div>
          <span className="brand-text">HumbleWalking</span>
        </div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
          <a href="#">Tools</a>
        </nav>
        <button className="login-button">Login</button>
      </header>

      <main className="main-content">
        <h1 className="get-in-touch-heading">
          Get In <span className="highlight-touch">Touch</span>
        </h1>
        <p className="subtext">
          Ready to start your study abroad journey? We're here to help you every
          step of the way. Contact us today for personalized guidance.
        </p>

        <div className="form-contact-section">
          <form className="contact-form">
            <h2>Send us a Message</h2>
            <div className="input-group">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>
            <input type="email" placeholder="your.email@example.com" required />
            <input type="text" placeholder="+1 (555) 123-4567" />
            <input type="text" placeholder="e.g., United States, Canada, UK" />
            <textarea placeholder="Tell us about your study abroad goals..." />
            <button type="submit">Send Message</button>
          </form>

          <div className="contact-details">
            <div className="detail-box">
              <h4>Office Address</h4>
              <p>
                123 Education Street
                <br />
                Study City, SC 12345
                <br />
                United States
              </p>
            </div>
            <div className="detail-box">
              <h4>Phone Number</h4>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="detail-box">
              <h4>Email Address</h4>
              <p>info@humblewalking.com</p>
            </div>
            <div className="detail-box">
              <h4>Office Hours</h4>
              <p>
                Monday - Friday: 9:00 AM - 6:00 PM
                <br />
                Saturday: 10:00 AM - 4:00 PM
                <br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-section">
          <h4>Humblewalking</h4>
          <p>
            Your trusted partner for overseas education. We guide students to
            achieve their dreams of studying in top universities worldwide.
          </p>
          <div className="social-icons">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-linkedin"></i>
            <i className="fab fa-youtube"></i>
          </div>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <p>
            University Selection
            <br />
            Application Support
            <br />
            Visa Guidance
            <br />
            Scholarship Assistance
          </p>
        </div>

        <div className="footer-section">
          <h4>Study Destinations</h4>
          <p>
            USA
            <br />
            UK
            <br />
            Canada
            <br />
            Australia
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>
            +1 (555) 123-4567
            <br />
            info@humblewalking.com
            <br />
            Live Chat Support
            <br />
            Book Consultation
          </p>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Humblewalking. All rights reserved.</p>
          <p>
            <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;

import "./Footer.css"; // Using your original CSS

const Footer = () => {
  return (

    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column brand">
          <div className="footer-logo">
            <div className="circle-icon"></div>
            <span className="brand-name">Humblewalking</span>
          </div>
          <p>
            Your trusted partner for overseas education. We guide students to
            achieve their dreams of studying in top universities worldwide.
          </p>
          <div className="social-icons">
            <a href="#">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/facebook--v1.png"
                alt="Facebook"
              />
            </a>
            <a href="#">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/twitter.png"
                alt="Twitter"
              />
            </a>
            <a href="#">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png"
                alt="Instagram"
              />
            </a>
            <a href="#">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png"
                alt="LinkedIn"
              />
            </a>
            <a href="#">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/youtube-play.png"
                alt="YouTube"
              />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <ul>
            <li>University Selection</li>
            <li>Application Support</li>
            <li>Visa Guidance</li>
            <li>Scholarship Assistance</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Study Destinations</h3>
          <ul>
            <li>USA</li>
            <li>UK</li>
            <li>Canada</li>
            <li>Australia</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <ul>
            <li>+1 (555) 123-4567</li>
            <li>info@humblewalking.com</li>
            <li>Live Chat Support</li>
            <li>Book Consultation</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Humblewalking. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

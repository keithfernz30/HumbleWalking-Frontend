import React from 'react';

const ContactPage: React.FC = () => {
  const styles = {
    page: {
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#f8f9fb',
      color: '#2c2c2c',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 2rem',
      backgroundColor: 'white',
      borderBottom: '1px solid #e0e0e0',
    },
    logoCircle: {
      backgroundColor: '#d1d5db',
      borderRadius: '50%',
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
    },
    brandText: {
      fontSize: '2.25rem',
      fontWeight: 'bold',
      marginLeft: '0.75rem',
    },
    navLinks: {
      display: 'flex',
      gap: '1rem',
    },
    link: {
      textDecoration: 'none',
      color: '#2c2c2c',
      fontWeight: 500,
    },
    loginButton: {
      backgroundColor: '#5566aa',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: 6,
      cursor: 'pointer',
    },
    main: {
      padding: '2rem',
      textAlign: 'center' as const,
    },
    heading: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: '#2c3e50',
      marginTop: '2rem',
    },
    highlight: {
      color: '#4b6cb7',
    },
    subtext: {
      maxWidth: 600,
      margin: '0 auto 2rem',
      color: '#555',
    },
    formSection: {
      display: 'flex',
      justifyContent: 'center',
      gap: '2rem',
      flexWrap: 'wrap' as const,
    },
    formBox: {
      backgroundColor: '#fff',
      padding: '2rem',
      borderRadius: 10,
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      width: '100%',
      maxWidth: 500,
      textAlign: 'left' as const,
    },
    inputGroup: {
      display: 'flex',
      gap: '1rem',
    },
    input: {
      width: '100%',
      margin: '0.5rem 0',
      padding: '0.75rem',
      border: '1px solid #ccc',
      borderRadius: 6,
      fontSize: '1rem',
    },
    button: {
      width: '100%',
      backgroundColor: '#5566aa',
      color: 'white',
      padding: '0.75rem',
      border: 'none',
      borderRadius: 6,
      marginTop: '1rem',
      cursor: 'pointer',
      fontSize: '1rem',
    },
    detailBox: {
      backgroundColor: '#f9f9f9',
      padding: '1rem',
      marginBottom: '1rem',
      borderRadius: 8,
    },
    footer: {
      backgroundColor: '#1f2a44',
      color: 'white',
      padding: '2rem',
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '2rem',
      justifyContent: 'space-around',
      fontSize: '0.95rem',
    },
    footerSection: {
      maxWidth: 200,
    },
    footerBottom: {
      width: '100%',
      textAlign: 'center' as const,
      marginTop: '2rem',
      borderTop: '1px solid #ccc',
      paddingTop: '1rem',
      fontSize: '0.8rem',
    },
    socialIcon: {
      marginRight: '0.5rem',
      cursor: 'pointer',
    },
    footerLink: {
      color: '#ccc',
      textDecoration: 'none',
      margin: '0 0.5rem',
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={styles.logoCircle}>HW</div>
          <span style={styles.brandText}>HumbleWalking</span>
        </div>
        <nav style={styles.navLinks}>
          <a href="#" style={styles.link}>Home</a>
          <a href="#" style={styles.link}>About Us</a>
          <a href="#" style={styles.link}>Services</a>
          <a href="#" style={styles.link}>Contact</a>
          <a href="#" style={styles.link}>Tools</a>
        </nav>
        <button style={styles.loginButton}>Login</button>
      </header>

      <main style={styles.main}>
        <h1 style={styles.heading}>
          Get In <span style={styles.highlight}>Touch</span>
        </h1>
        <p style={styles.subtext}>
          Ready to start your study abroad journey? We're here to help you every step of the way. Contact us today for personalized guidance.
        </p>

        <div style={styles.formSection}>
          <form style={styles.formBox}>
            <h2>Send us a Message</h2>
            <div style={styles.inputGroup}>
              <input type="text" placeholder="First Name" style={styles.input} />
              <input type="text" placeholder="Last Name" style={styles.input} />
            </div>
            <input type="email" placeholder="your.email@example.com" style={styles.input} />
            <input type="text" placeholder="(555) 123-4567" style={styles.input} />
            <input type="text" placeholder="e.g., United States, Canada, UK" style={styles.input} />
            <textarea placeholder="Tell us about your study abroad goals..." style={{ ...styles.input, height: '100px' }}></textarea>
            <button type="submit" style={styles.button}>Send Message</button>
          </form>

          <div style={styles.formBox}>
            <div style={styles.detailBox}>
              <h4>Office Address</h4>
              <p>123 Education Street<br />Study City, SC 12345<br />United States</p>
            </div>
            <div style={styles.detailBox}>
              <h4>Phone Number</h4>
              <p>+1 (555) 123-4567</p>
            </div>
            <div style={styles.detailBox}>
              <h4>Email Address</h4>
              <p>info@humblewalking.com</p>
            </div>
            <div style={styles.detailBox}>
              <h4>Office Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM<br />Sunday: Closed</p>
            </div>
          </div>
        </div>
      </main>

      <footer style={styles.footer}>
        <div style={styles.footerSection}>
          <h4>Humblewalking</h4>
          <p>Your trusted partner for overseas education...</p>
          <div>
            <i className="fab fa-facebook" style={styles.socialIcon}></i>
            <i className="fab fa-twitter" style={styles.socialIcon}></i>
            <i className="fab fa-instagram" style={styles.socialIcon}></i>
            <i className="fab fa-linkedin" style={styles.socialIcon}></i>
          </div>
        </div>

        <div style={styles.footerSection}>
          <h4>Services</h4>
          <p>University Selection<br />Application Support<br />Visa Guidance<br />Scholarship Assistance</p>
        </div>

        <div style={styles.footerSection}>
          <h4>Study Destinations</h4>
          <p>USA<br />UK<br />Canada<br />Australia</p>
        </div>

        <div style={styles.footerSection}>
          <h4>Contact</h4>
          <p>+1 (555) 123-4567<br />info@humblewalking.com<br />Live Chat Support<br />Book Consultation</p>
        </div>

        <div style={styles.footerBottom}>
          <p>© 2024 Humblewalking. All rights reserved.</p>
          <p>
            <a href="#" style={styles.footerLink}>Privacy Policy</a> | 
            <a href="#" style={styles.footerLink}>Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;

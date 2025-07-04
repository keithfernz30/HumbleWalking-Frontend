import React, { useState, useEffect, useRef } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppSticky from "../components/whatsapp_icon";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const [equalHeight, setEqualHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const formHeight = formRef.current?.offsetHeight || 0;
    const contactHeight = contactRef.current?.offsetHeight || 0;
    const maxHeight = Math.max(formHeight, contactHeight);
    setEqualHeight(maxHeight);
  }, [submitted]);

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        window.location.reload(); // Auto refresh
      }, 5000); // 5 seconds

      return () => clearTimeout(timer); // Cleanup timer on unmount
    }
  }, [submitted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbzJTVsrpfFZuYKVEJxwIvVP5YRfMUFh3k8nNucRFls8Utz78JsMBlzaRSbPJvAEi8FL/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      setSubmitted(true);
      setIsSending(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        country: "",
      });
    } catch (error) {
      console.error("Error!", error);
      setIsSending(false);
    }
  };

  const cardStyles = {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    padding: "1.5rem",
    borderRadius: 16,
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: 600,
    flex: 1,
  };

  const inputStyle = {
    width: "100%",
    padding: "1rem",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: "1rem",
  };

  const infoCardStyle = "bg-gray-100 dark:bg-gray-800 p-4 rounded-lg shadow-md";

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header />
      <WhatsAppSticky />
      <div className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4">
              Get In <span className="text-blue-600">Touch</span>
            </h1>
            <p className="text-md md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Ready to start your study abroad journey? We're here to help you
              every step of the way. Contact us today for personalized guidance.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-start gap-8">
            {/* Form Box */}
            <div
              style={{ ...cardStyles, minHeight: equalHeight }}
              ref={formRef}
            >
              {!submitted ? (
                <>
                  <h3 className="text-black dark:text-white text-xl font-semibold mb-4">
                    Send us a Message
                  </h3>
                  <form onSubmit={handleSubmit}>
                    <div className="flex gap-4 mb-4">
                      <input
                        style={inputStyle}
                        className="bg-white text-black dark:bg-gray-800 dark:text-white"
                        name="firstName"
                        placeholder="First Name (mandatory)"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                      <input
                        style={inputStyle}
                        className="bg-white text-black dark:bg-gray-800 dark:text-white"
                        name="lastName"
                        placeholder="Last Name (mandatory)"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <input
                        style={inputStyle}
                        className="bg-white text-black dark:bg-gray-800 dark:text-white"
                        type="email"
                        name="email"
                        placeholder="your.email@example.com (mandatory)"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <input
                        style={inputStyle}
                        className="bg-white text-black dark:bg-gray-800 dark:text-white"
                        name="phone"
                        placeholder="(555) 123-4567 (mandatory)"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <input
                        style={inputStyle}
                        className="bg-white text-black dark:bg-gray-800 dark:text-white"
                        name="country"
                        placeholder="e.g., United States, Canada, UK (mandatory)"
                        value={formData.country}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full mt-2 py-3 bg-gradient-to-r from-black to-blue-800 hover:from-gray-900 hover:to-blue-900 text-white font-semibold rounded-md transition"
                    >
                      {isSending ? "Sending please Wait..." : "Send Message"}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center">
                  <p className="text-gray-900 dark:text-black text-lg font-semibold mb-2">
                    Thank you! Your response has been submitted.
                  </p>
                  <p className="text-gray-900 dark:text-black">
                    The page will refresh shortly to fill the form again.
                  </p>
                </div>
              )}
            </div>

            {/* Contact Info Box */}
            <div
              style={{ ...cardStyles, minHeight: equalHeight }}
              ref={contactRef}
            >
              <div className={`${infoCardStyle} mb-4`}>
                <h4 className="font-semibold text-black dark:text-white">
                  Office Address
                </h4>
                <p className="text-gray-800 dark:text-gray-300">
                  123 Education Street
                  <br />
                  Study City, SC 12345
                  <br />
                  United States
                </p>
              </div>
              <div className={`${infoCardStyle} mb-4`}>
                <h4 className="font-semibold text-black dark:text-white">
                  Phone Number
                </h4>
                <p className="text-gray-800 dark:text-gray-300">
                  +1 (555) 123-4567
                </p>
              </div>
              <div className={`${infoCardStyle} mb-4`}>
                <h4 className="font-semibold text-black dark:text-white">
                  Email Address
                </h4>
                <p className="text-gray-800 dark:text-gray-300">
                  info@humblewalking.com
                </p>
              </div>
              <div className={infoCardStyle}>
                <h4 className="font-semibold text-black dark:text-white">
                  Office Hours
                </h4>
                <p className="text-gray-800 dark:text-gray-300">
                  Monday - Friday: 9:00 AM - 6:00 PM
                  <br />
                  Saturday: 10:00 AM - 4:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;

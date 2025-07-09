import React, { useState } from "react";

const ContactPage: React.FC<{
  onSubmit: (details: {
    firstName: string;
    lastName: string;
    email: string;
  }) => void;
}> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbx6XKgmU4nPSDeTCZBFzBvkEZYlXCFRsHxv9SjGRAhdbj0VzwOTITvO6ttjeSiGViY-CA/exec",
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
      onSubmit({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
      });
    } catch (error) {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-700 to-purple-600">
      <div className="w-full max-w-md mx-auto p-0">
        <div className="bg-[#101c3a]/90 rounded-3xl shadow-2xl p-8 w-full">
          <h2 className="text-3xl font-extrabold text-center mb-2 text-blue-400">Contact Details</h2>
          <p className="text-center text-blue-100 mb-6 text-base font-medium">
            Please fill your details to get personalized recommendations.
          </p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="w-full">
                <input
                  className="w-full mb-4 p-3 rounded-lg border border-blue-400 bg-[#101c3a] text-white placeholder:text-blue-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <input
                  className="w-full p-3 rounded-lg border border-blue-400 bg-[#101c3a] text-white placeholder:text-blue-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <input
                className="w-full p-3 rounded-lg border border-blue-400 bg-[#101c3a] text-white placeholder:text-blue-200 focus:ring-2 focus:ring-blue-500 outline-none"
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                className="w-full p-3 rounded-lg border border-blue-400 bg-[#101c3a] text-white placeholder:text-blue-200 focus:ring-2 focus:ring-blue-500 outline-none"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <p className="text-xs text-blue-200 mt-1 mb-2">
                Please add number with country code in the following format (e.g., (+91) for India)
              </p>
              <input
                className="w-full p-3 rounded-lg border border-blue-400 bg-white text-blue-900 font-bold placeholder:text-blue-400 focus:ring-2 focus:ring-blue-500 outline-none"
                name="country"
                placeholder="Country"
                value={formData.country}
                onChange={handleChange}
                required
              />
              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg text-lg hover:from-blue-600 hover:to-blue-700 transition"
              >
                {isSending ? "Sending..." : "Submit"}
              </button>
            </form>
          ) : (
            <div className="text-center py-6">
              <p className="text-lg font-semibold text-green-400 mb-2">
                Thank you! Your details have been submitted.
              </p>
              <p className="text-blue-100">
                Redirecting to recommendations...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

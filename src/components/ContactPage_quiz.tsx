import React, { useState } from "react";

// Responsive ContactPage for QuizPopup dialog/modal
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
      }); // Pass contact details to parent
    } catch (error) {
      setIsSending(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-center mb-2 text-blue-700">
        Contact Details
      </h2>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-4 text-sm">
        Please fill your details to get personalized recommendations.
      </p>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex gap-2">
            <input
              className="flex-1 p-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:text-white"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input
              className="flex-1 p-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:text-white"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
          <input
            className="w-full p-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:text-white"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            className="w-full p-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:text-white"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <p className="text-xs text-gray-500 mt-1 mb-2">
            Please add number with country code in the following format (e.g.,
            (+91) for India)
          </p>
          <input
            className="w-full p-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:text-white"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            disabled={isSending}
            className="w-full py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
          >
            {isSending ? "Sending..." : "Submit"}
          </button>
        </form>
      ) : (
        <div className="text-center py-6">
          <p className="text-lg font-semibold text-green-700 mb-2">
            Thank you! Your details have been submitted.
          </p>
          <p className="text-gray-700 dark:text-gray-200">
            Redirecting to recommendations...
          </p>
        </div>
      )}
    </div>
  );
};

export default ContactPage;

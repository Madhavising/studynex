
import React, { useState } from "react";
import { baseUrl } from "../../api";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

const ContactUsForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setFeedback({ type: "", message: "" });

    try {
      const response = await fetch(`${baseUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setFeedback({
        type: "success",
        message: data.message || "Your message has been sent successfully!",
      });

      setFormData(initialFormData);
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Unable to send your message.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-gray-950 border border-gray-800 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-200 focus:border-green-400 focus:ring-2 focus:ring-green-400/10";

  const labelClass =
    "block text-sm font-medium text-gray-300 mb-2";

  return (
    <section className="w-full px-3 mb-8 sm:px-6 ">
      <div className="max-w-2xl mx-auto">

        {/* Form Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">

          {/* Header */}
          <div className="px-5 pt-7 pb-5 sm:px-9 sm:pt-10 sm:pb-7 border-b border-gray-800">

            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-green-400/10 flex items-center justify-center">
                <MessageSquare size={17} className="text-green-400" />
              </span>

              <span className="text-xs font-semibold uppercase tracking-widest text-green-400">
                Contact Us
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              Let's talk about your
              <span className="text-green-400"> next idea.</span>
            </h1>

            <p className="text-sm text-gray-400 mt-3 leading-relaxed max-w-md">
              Have a question, project, or just want to connect?
              Send us a message and we'll get back to you.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-5 sm:p-9 space-y-5">

            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <label className={labelClass}>
                  First Name <span className="text-green-400">*</span>
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type="text"
                    name="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    maxLength={50}
                    autoComplete="given-name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Last Name <span className="text-green-400">*</span>
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    maxLength={50}
                    autoComplete="family-name"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>
                Email Address <span className="text-green-400">*</span>
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className={labelClass}>
                Phone Number
                <span className="text-gray-500 font-normal ml-1">
                  (Optional)
                </span>
              </label>

              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className={labelClass + " mb-0"}>
                  Your Message <span className="text-green-400">*</span>
                </label>

                <span className="text-xs text-gray-500">
                  {formData.message.length}/2000
                </span>
              </div>

              <div className="relative">
                <MessageSquare
                  size={17}
                  className="absolute left-4 top-4 text-gray-500"
                />

                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us a little about your idea..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={2000}
                  className={`${inputClass} pl-11 resize-none min-h-32`}
                />
              </div>
            </div>

            {/* Feedback */}
            {feedback.message && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-3 p-4 rounded-xl border ${
                  feedback.type === "success"
                    ? "bg-green-400/10 border-green-400/20 text-green-400"
                    : "bg-red-400/10 border-red-400/20 text-red-400"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 size={19} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={19} className="shrink-0 mt-0.5" />
                )}

                <p className="text-sm leading-relaxed">
                  {feedback.message}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-400 text-gray-950 px-6 py-4 text-sm font-bold hover:bg-green-300 active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-green-400/10"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending your message...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-500 mt-4">
                Thanks for reaching out. We look forward to hearing from you!
              </p>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactUsForm;

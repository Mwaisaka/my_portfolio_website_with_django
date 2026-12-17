import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  // Email validation
  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailPattern.test(email);
  };

  // Handle email input
  const handleEmailChange = (e) => {
    setEmail(e.target.value);

    // Clear previous messages when editing
    setMessage("");
    setError("");
  };

  // Handle newsletter subscription
  const handleSubscribe = async (e) => {
    e.preventDefault();

    setMessage(""); //Reset messages
    setError(null); // Reset error state

    const trimmedEmail = email.trim();

    // Validate email
    if (!validateEmail(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Check API configuration
    if (!API_URL) {
      setError(
        "Subscription service is currently unavailable. Please try again later.",
      );
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch(`${API_URL}/subscribe/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      if (response.status === 403) {
        throw new Error("EXISTS");
      }

      if (!response.ok) {
        throw new Error("SUBSCRIPTION_FAILED");
      }

      setMessage(
        "Thank you for subscribing! You'll receive updates and insights from me soon.",
      );

      setEmail("");
    } catch (err) {
      if (err.message === "EXISTS") {
        setError(
          "This email address is already subscribed. Please try another email.",
        );
      } else {
        setError(
          "Something went wrong while processing your subscription. Please try again.",
        );
      }
    } finally {
      setIsSending(false); //Reset sending state
    }
  };

  //Automatically clear feedback messages after 5 seconds
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage("");
        setError("");
      }, 5000);

      // Cleanup the timer if the component unmounts before the timer completes
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  return (
    <section className="relative w-full overflow-hidden bg-gray-50 rounded-lg mb-8">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Section heading */}
        <div className="text-center mb-10">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4">
            STAY CONNECTED
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-gray-800 mb-5">
            Let&apos;s Stay <span className="text-orange-500">In Touch</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Great opportunities often begin with a simple conversation. Whether
            you&apos;re interested in collaborating, discussing a project,
            exploring employment opportunities, or simply sharing ideas,
            I&apos;d love to hear from you.
          </p>
          <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto mt-6" />
        </div>
        {/* Newsletter Subscription Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10 max-w-3xl mx-auto">
          <div className="text-center mb-7">
            {/* Newsletter Icon */}
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-8 h-8 text-orange-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
              Subscribe to My Newsletter
            </h3>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Stay updated with my latest projects, technology insights, web
              development tips, and exciting developments in the world of
              software engineering.
            </p>
          </div>

          {/* Subscription form */}
          <form onSubmit={handleSubscribe} className="w-full">
            <label
              htmlFor="subscriber-email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="subscriber-email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email address"
                className="flex-1 min-w-0 px-4 py-3 rounded-lg border border-gray-300 text-gray-700 outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200"
                required
                disabled={isSending}
                autoComplete="email"
              />
              <button
                type="submit"
                disabled={isSending || !email.trim()}
                className={`px-7 py-3 rounded-lg font-semibold text-white transition-all duration-300 shadow-sm whitespace-nowrap ${
                  isSending || !email.trim()
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600 hover:shadow-lg"
                }`}
              >
                {isSending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Subscribing...
                  </span>
                ) : (
                  "Subscribe →"
                )}
              </button>
            </div>
            {/* Success Message */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm text-center"
              >
                <span className="font-semibold">
                  ✓ Subscription Successful!
                </span>

                <p className="mt-1">{message}</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="mt-5 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center"
              >
                {error}
              </div>
            )}
          </form>

          {/* Privacy Message */}
          <p className="text-xs text-gray-400 text-center mt-6">
            Your email address will only be used for relevant updates. No spam,
            just useful information.
          </p>
        </div>

        {/* Additional Contact Invitation */}
        <div className="text-center mt-10">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">
            Have a Project or Opportunity in Mind?
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-5">
            I&apos;d be happy to discuss your ideas, explore possible
            collaborations, or learn more about an employment opportunity.
          </p>
          <Link
            to="/contact/"
            className="inline-flex items-center justify-center gap-2 bg-gray-500 hover:gap-4 text-white font-semibold px-7 py-3 rounded-lg transition-all duration-300 shadow-sm"
          >
            Let&apos;s Talk
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Contact;

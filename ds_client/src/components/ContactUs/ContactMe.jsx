import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faPhone,
  faEnvelope,
  faClock,
  faMessage,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";

function ContactMe() {
  const maxLength = 150;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  // Submit contact form
  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !phone.trim() ||
      !message.trim()
    ) {
      setError("Please complete all the required fields.");
      return;
    }

    setSubmitting(true);

    const date_time = new Date().toLocaleString();

    try {
      const response = await fetch(`${API_URL}/addfeedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          phone: phone.trim(),
          message: message.trim(),
          date_time,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to send your message. Please try again.");
      }

      setSuccess(
        "Your message has been sent successfully! Thank you for reaching out.",
      );

      // Clear form after successful submission
      setName("");
      setEmail("");
      setSubject("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const contactDetails = [
    {
      icon: faHome,
      title: "My Location",
      detail: "Nairobi, Kenya",
      description: "Available for local and remote engagements.",
    },
    {
      icon: faPhone,
      title: "Call Me",
      detail: "+254 716-461951",
      description: "Monday – Friday, 7:00 AM – 5:00 PM",
      link: "tel:+254716461951",
    },
    {
      icon: faEnvelope,
      title: "Email Address",
      detail: "frankkashere@gmail.com",
      description: "Contact me any time!",
      link: "mailto:frankkashere@gmail.com",
    },
  ];

  return (
    <section
      className="animate-swipeUp w-full min-h-screen
      bg-gray-50 py-12 px-4 sm:px-6 lg:px-10 xl:px-16 mt-8 mb-8 rounded-lg"
    >
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Page Heading */}
        <div className="text-center mb-12">
          <span
            className="inline-block text-orange-600
            text-sm font-bold tracking-[0.2em] uppercase mb-3 bg-green-200 rounded-2xl p-1.5"
          >
            Let&apos;s Connect
          </span>

          <h1
            className="text-4xl md:text-5xl
            font-extrabold text-slate-800 mb-5"
          >
            Get In Touch
          </h1>

          <div
            className="w-20 h-1 bg-orange-500
            mx-auto rounded-full mb-6"
          ></div>

          <p
            className="text-slate-600 max-w-2xl
            mx-auto leading-relaxed text-base md:text-lg"
          >
            Have a question, a project in mind, or simply want to connect? I
            would love to hear from you. Feel free to reach out using any of the
            contact options below.
          </p>
        </div>

        {/* Contact Information Cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 gap-6 mb-14"
        >
          {contactDetails.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-7
                shadow-sm border border-slate-100
                text-center group
                hover:shadow-xl hover:-translate-y-1
                transition-all duration-300"
            >
              <div
                className="w-16 h-16 mx-auto mb-5
                flex items-center justify-center
                rounded-2xl bg-orange-50
                text-orange-500 text-2xl
                group-hover:bg-orange-500
                group-hover:text-white
                transition-colors duration-300"
              >
                <FontAwesomeIcon icon={item.icon} />
              </div>

              <h3
                className="text-lg font-bold
                text-slate-800 mb-2"
              >
                {item.title}
              </h3>

              {item.link ? (
                <a
                  href={item.link}
                  className="text-orange-600 font-semibold
                    hover:text-orange-700 break-words"
                >
                  {item.detail}
                </a>
              ) : (
                <p className="text-orange-600 font-semibold">{item.detail}</p>
              )}

              <p className="text-sm text-slate-500 mt-3">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Contact Form and Information */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3
          gap-8 items-stretch"
        >
          {/* Contact Form */}
          <div
            className="lg:col-span-2 bg-white
            rounded-2xl shadow-lg
            border border-slate-100 p-6
            sm:p-8 lg:p-10"
          >
            <div className="mb-8">
              <span
                className="text-orange-600
                text-sm font-bold tracking-widest uppercase"
              >
                Send an Enquiry
              </span>

              <h2
                className="text-2xl md:text-3xl
                font-bold text-slate-800 mt-2"
              >
                Send Me a Message
              </h2>

              <p className="text-slate-500 mt-3">
                Fill in the form below and I will get back to you as soon as
                possible.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Name and Email */}
              <div
                className="grid grid-cols-1
                md:grid-cols-2 gap-6 mb-6"
              >
                <div>
                  <label
                    className="block text-sm
                    font-semibold text-slate-700 mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-3
                      rounded-xl border border-slate-200
                      bg-slate-50
                      focus:bg-white
                      focus:border-orange-500
                      focus:ring-2 focus:ring-orange-100
                      outline-none transition duration-300"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm
                    font-semibold text-slate-700 mb-2"
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full px-4 py-3
                      rounded-xl border border-slate-200
                      bg-slate-50
                      focus:bg-white
                      focus:border-orange-500
                      focus:ring-2 focus:ring-orange-100
                      outline-none transition duration-300"
                  />
                </div>
              </div>

              {/* Subject and Phone */}
              <div
                className="grid grid-cols-1
                md:grid-cols-2 gap-6 mb-6"
              >
                <div>
                  <label
                    className="block text-sm
                    font-semibold text-slate-700 mb-2"
                  >
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this about?"
                    required
                    className="w-full px-4 py-3
                      rounded-xl border border-slate-200
                      bg-slate-50
                      focus:bg-white
                      focus:border-orange-500
                      focus:ring-2 focus:ring-orange-100
                      outline-none transition duration-300"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm
                    font-semibold text-slate-700 mb-2"
                  >
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    required
                    className="w-full px-4 py-3
                      rounded-xl border border-slate-200
                      bg-slate-50
                      focus:bg-white
                      focus:border-orange-500
                      focus:ring-2 focus:ring-orange-100
                      outline-none transition duration-300"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label
                  className="block text-sm
                  font-semibold text-slate-700 mb-2"
                >
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  required
                  maxLength={maxLength}
                  rows={6}
                  className="w-full px-4 py-3
                    rounded-xl border border-slate-200
                    bg-slate-50
                    focus:bg-white
                    focus:border-orange-500
                    focus:ring-2 focus:ring-orange-100
                    outline-none transition duration-300
                    resize-y"
                />

                <div className="flex justify-end mt-2">
                  <span
                    className={`text-xs ${
                      message.length >= maxLength
                        ? "text-red-500"
                        : "text-slate-500"
                    }`}
                  >
                    {maxLength - message.length} characters remaining
                  </span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  className="bg-red-50 text-red-600
                  border border-red-100 rounded-xl
                  p-4 mb-5 text-sm"
                >
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div
                  className="bg-green-50 text-green-700
                  border border-green-100 rounded-xl
                  p-4 mb-5 text-sm"
                >
                  {success}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center
                  justify-center gap-3
                  w-full sm:w-auto
                  px-8 py-3.5
                  bg-orange-500 hover:bg-orange-600
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  text-white font-semibold
                  rounded-xl shadow-md
                  hover:shadow-lg
                  transition-all duration-300"
              >
                <FontAwesomeIcon icon={faPaperPlane} />

                {submitting ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Message Information Panel */}
          <div
            className="bg-gradient-to-br
            from-orange-500 to-orange-700
            rounded-2xl p-7 sm:p-9
            text-white shadow-lg
            flex flex-col justify-between"
          >
            <div>
              <div
                className="w-16 h-16
                bg-white/20 rounded-2xl
                flex items-center justify-center
                text-3xl mb-7"
              >
                <FontAwesomeIcon icon={faMessage} />
              </div>

              <h2
                className="text-3xl
                font-bold mb-5"
              >
                Let&apos;s Talk!
              </h2>

              <p
                className="text-orange-50
                leading-relaxed mb-8"
              >
                I am always excited to connect with new people, discuss
                innovative ideas and explore opportunities.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <FontAwesomeIcon icon={faClock} className="mt-1 text-xl" />

                  <div>
                    <h3 className="font-bold mb-1">Working Hours</h3>

                    <p className="text-orange-100 text-sm">Monday – Friday</p>

                    <p className="text-orange-100 text-sm">7:00 AM – 5:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <FontAwesomeIcon icon={faEnvelope} className="mt-1 text-xl" />

                  <div>
                    <h3 className="font-bold mb-1">Email Me</h3>

                    <a
                      href="mailto:frankkashere@gmail.com"
                      className="text-orange-100
                        text-sm break-all
                        hover:text-white underline"
                    >
                      frankkashere@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="border-t border-white/30
              mt-10 pt-6"
            >
              <p
                className="text-orange-50
                text-sm leading-relaxed"
              >
                Your enquiries, feedback and suggestions are highly valued. I
                look forward to hearing from you!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactMe;

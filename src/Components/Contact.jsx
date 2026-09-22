import { useState } from "react";
import axios from "axios";

import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

import { SiGmail } from "react-icons/si";

function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Copy contact details
  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);

    setCopiedField(fieldName);

    setTimeout(() => {
      setCopiedField(null);
    }, 2500);
  };

  // Submit Contact Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await axios.post(
        "https://portpholio-backend-six.vercel.app/api/contact",
        formData
      );

      setSuccess(response.data.message);

      // Clear form after successful submission
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const contactChannels = [
    {
      id: "email",
      icon: <FaEnvelope className="text-cyan-400 text-xl" />,
      title: "Email",
      value: "ck660405@gmail.com",
      actionText: "Send Mail",
      href: "mailto:ck660405@gmail.com",
      copyValue: "ck660405@gmail.com",
    },
    {
      id: "phone",
      icon: <FaPhoneAlt className="text-emerald-400 text-xl" />,
      title: "Phone",
      value: "+91 8960759313",
      actionText: "Call",
      href: "tel:+918960759313",
      copyValue: "+918960759313",
    },
    {
      id: "linkedin",
      icon: <FaLinkedin className="text-blue-400 text-xl" />,
      title: "LinkedIn",
      value: "chandan-ram-246935359",
      actionText: "Connect",
      href: "https://www.linkedin.com/in/chandan-ram-246935359",
      copyValue: "https://www.linkedin.com/in/chandan-ram-246935359",
    },
    {
      id: "github",
      icon: <FaGithub className="text-white text-xl" />,
      title: "GitHub",
      value: "chandanram2003",
      actionText: "Follow",
      href: "https://github.com/chandanram2003",
      copyValue: "https://github.com/chandanram2003",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 relative bg-[#090d16] text-slate-100"
    >
      {/* Background ambient glow */}
      <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full">
            Start A Conversation
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            Get In <span className="text-gradient">Touch</span>
          </h2>

          <p className="mt-3 text-slate-400 text-base">
            I'm actively seeking internships, full-time developer roles, and
            freelance collaborations. Feel free to send a message or connect
            directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">

          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-5 space-y-4">

            <h3 className="text-lg font-bold text-white mb-4">
              Direct Channels
            </h3>

            <div className="space-y-3">

              {/* Contact Channels */}
              {contactChannels.map((channel) => (
                <div
                  key={channel.id}
                  className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between group hover:border-cyan-500/30 transition-all"
                >

                  <div className="flex items-center gap-3.5 min-w-0">

                    <div className="w-11 h-11 rounded-xl bg-slate-800/90 border border-white/5 flex items-center justify-center flex-shrink-0">
                      {channel.icon}
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-medium text-slate-400">
                        {channel.title}
                      </p>

                      <a
                        href={channel.href}
                        target={
                          channel.href.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          channel.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-sm font-semibold text-slate-200 hover:text-cyan-400 truncate block transition-colors"
                      >
                        {channel.value}
                      </a>

                    </div>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() =>
                      handleCopy(channel.copyValue, channel.id)
                    }
                    className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition cursor-pointer flex-shrink-0 ml-2"
                    title={`Copy ${channel.title}`}
                    aria-label={`Copy ${channel.title}`}
                  >
                    {copiedField === channel.id ? (
                      <FaCheck className="text-emerald-400 text-xs" />
                    ) : (
                      <FaCopy className="text-xs" />
                    )}
                  </button>

                </div>
              ))}

              {/* Location Card */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-3.5">

                <div className="w-11 h-11 rounded-xl bg-slate-800/90 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-rose-400 text-xl" />
                </div>

                <div>

                  <p className="text-xs font-medium text-slate-400">
                    Location
                  </p>

                  <p className="text-sm font-semibold text-slate-200">
                    Greater Noida, Uttar Pradesh, India
                  </p>

                </div>

              </div>

            </div>

            {/* Quick Gmail Button */}
            <div className="pt-2">

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=ck660405@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-sm font-semibold bg-red-500/15 text-red-300 hover:bg-red-500/25 border border-red-500/30 transition-all"
              >
                <SiGmail className="text-base text-red-400" />
                Open Directly in Gmail
              </a>

            </div>

          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="lg:col-span-7">

            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl">

              <h3 className="text-xl font-bold text-white mb-2">
                Send a Message
              </h3>

              <p className="text-xs text-slate-400 mb-6">
                Fill out the form below and your message will be sent directly
                to my email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">

                  {/* Name */}
                  <div>

                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
                    />

                  </div>

                  {/* Email */}
                  <div>

                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
                    />

                  </div>

                </div>

                {/* Subject */}
                <div>

                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>

                  <input
                    type="text"
                    required
                    placeholder="Project Inquiry / Job Opportunity"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
                  />

                </div>

                {/* Message */}
                <div>

                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message
                  </label>

                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your project, internship offer, or questions..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition resize-none"
                  ></textarea>

                </div>

                {/* Success Message */}
                {success && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <p className="text-sm text-emerald-400">
                      {success}
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30">
                    <p className="text-sm text-red-400">
                      {error}
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  <FaPaperPlane className="text-xs" />

                  {loading ? "Sending..." : "Send Message"}

                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
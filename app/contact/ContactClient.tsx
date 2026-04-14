"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["123 Excellence Avenue, Sector 14,", "New Delhi – 110001, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91 99999 99999", "+91 88888 88888"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@achievers.in", "admissions@achievers.in"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Mon–Sat: 8 AM – 8 PM", "Sun: 10 AM – 4 PM"],
  },
];

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div
          className="absolute right-0 top-0 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "#F5B700", transform: "translate(40%, -40%)" }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-5"
              style={{
                background: "rgba(245,183,0,0.12)",
                color: "#F5B700",
                border: "1px solid rgba(245,183,0,0.25)",
              }}
            >
              Get In Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold font-playfair text-white mb-4">
              Contact <span style={{ color: "#F5B700" }}>Achievers</span>
            </h1>
            <p className="text-lg" style={{ color: "rgba(255,255,255,0.7)" }}>
              Have questions about admissions, courses, or the upcoming test? We&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 space-y-6"
            >
              <SectionHeading
                label="Reach Us"
                title="We're Here For You"
                centered={false}
              />
              {contactInfo.map(({ icon: Icon, title, lines }) => (
                <div
                  key={title}
                  className="flex gap-4 p-5 rounded-2xl"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(10,31,68,0.06)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#0A1F44" }} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider mb-1 text-gray-400">
                      {title}
                    </p>
                    {lines.map((line) => (
                      <p key={line} className="text-sm font-medium" style={{ color: "#0A1F44" }}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div
                className="rounded-2xl overflow-hidden h-52 flex items-center justify-center relative"
                style={{ background: "#e8edf5" }}
              >
                <MapPin className="w-12 h-12 opacity-20" style={{ color: "#0A1F44" }} />
                <p className="absolute bottom-4 text-xs text-gray-400">
                  Interactive map coming soon
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div
                className="bg-white rounded-3xl p-8 shadow-sm"
                style={{ border: "1px solid #e2e8f0" }}
              >
                {submitted ? (
                  <div className="text-center py-12">
                    <div
                      className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4"
                      style={{ background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)" }}
                    >
                      <Send className="w-8 h-8" style={{ color: "#0A1F44" }} />
                    </div>
                    <h3 className="text-2xl font-bold font-playfair mb-2" style={{ color: "#0A1F44" }}>
                      Message Sent!
                    </h3>
                    <p className="text-gray-500">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold font-playfair mb-6" style={{ color: "#0A1F44" }}>
                      Send Us a Message
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#0A1F44" }}>
                            Full Name *
                          </label>
                          <input
                            required
                            type="text"
                            placeholder="Arjun Sharma"
                            className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                            style={{ borderColor: "#e2e8f0", color: "#0A1F44" }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#0A1F44" }}>
                            Email *
                          </label>
                          <input
                            required
                            type="email"
                            placeholder="arjun@email.com"
                            className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                            style={{ borderColor: "#e2e8f0", color: "#0A1F44" }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5" style={{ color: "#0A1F44" }}>
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 99999 99999"
                          className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                          style={{ borderColor: "#e2e8f0", color: "#0A1F44" }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5" style={{ color: "#0A1F44" }}>
                          Subject
                        </label>
                        <select
                          className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                          style={{ borderColor: "#e2e8f0", color: "#0A1F44" }}
                        >
                          <option>Admission Enquiry</option>
                          <option>Scholarship Test</option>
                          <option>Course Details</option>
                          <option>Fee Structure</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5" style={{ color: "#0A1F44" }}>
                          Message *
                        </label>
                        <textarea
                          required
                          rows={5}
                          placeholder="Tell us how we can help you..."
                          className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all resize-none"
                          style={{ borderColor: "#e2e8f0", color: "#0A1F44" }}
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-base transition-all hover:scale-[1.02] disabled:opacity-70"
                        style={{
                          background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)",
                          color: "#ffffff",
                        }}
                      >
                        {loading ? (
                          <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                        ) : (
                          <><Send className="w-5 h-5" /> Send Message</>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

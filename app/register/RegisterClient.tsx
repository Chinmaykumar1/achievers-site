"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  BookOpen,
  Trophy,
  Users,
  CheckCircle2,
} from "lucide-react";
import RegistrationForm from "@/components/RegistrationForm";

const testDetails = [
  { icon: CalendarDays, label: "Date", value: "3rd May 2026 (Saturday)" },
  { icon: Clock, label: "Time", value: "10:00 AM – 12:00 PM" },
  { icon: BookOpen, label: "Duration", value: "2 Hours" },
  { icon: MapPin, label: "Mode", value: "Offline (Achievers Centre, New Delhi)" },
  { icon: Users, label: "Eligibility", value: "Classes 9–12 & Droppers" },
];

const scholarships = [
  { rank: "Rank 1", benefit: "100% Scholarship", color: "#F5B700" },
  { rank: "Rank 2–5", benefit: "75% Scholarship", color: "#CC9500" },
  { rank: "Rank 6–10", benefit: "50% Scholarship", color: "#996F00" },
  { rank: "Rank 11–30", benefit: "25% Scholarship", color: "#664A00" },
];

export default function RegisterClient() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div
          className="absolute right-0 top-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "#F5B700", transform: "translate(30%, -30%)" }}
        />
        <div
          className="absolute left-0 bottom-0 w-64 h-64 rounded-full blur-3xl pointer-events-none"
          style={{ background: "#F5B700", opacity: 0.05, transform: "translate(-30%, 30%)" }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-5"
              style={{
                background: "rgba(245,183,0,0.15)",
                color: "#F5B700",
                border: "1px solid rgba(245,183,0,0.35)",
              }}
            >
              ⭐ Free Registration Open
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-white mb-4 leading-tight">
              Achievers{" "}
              <span style={{ color: "#F5B700" }}>Scholarship</span>
              <br />& Entrance Test
            </h1>
            <p className="text-xl font-semibold mb-3" style={{ color: "#F5B700" }}>
              3rd May 2026
            </p>
            <p className="text-base max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Attempt our entrance test and unlock scholarships up to 100%.
              Secure your seat in the Super 30 batch and begin your journey to the top.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Test Info sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Test Details Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl overflow-hidden shadow-sm"
                style={{ border: "1px solid #e2e8f0" }}
              >
                <div
                  className="px-6 py-5"
                  style={{
                    background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)",
                  }}
                >
                  <h3 className="text-white font-bold font-playfair text-lg">
                    Test Details
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  {testDetails.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(245,183,0,0.1)" }}
                      >
                        <Icon className="w-4 h-4" style={{ color: "#F5B700" }} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">{label}</p>
                        <p className="text-sm font-semibold" style={{ color: "#0A1F44" }}>
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Scholarships */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-3xl overflow-hidden shadow-sm"
                style={{ border: "1px solid #e2e8f0" }}
              >
                <div
                  className="px-6 py-5"
                  style={{
                    background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5" style={{ color: "#0A1F44" }} />
                    <h3 className="font-bold font-playfair text-lg" style={{ color: "#0A1F44" }}>
                      Scholarship Structure
                    </h3>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  {scholarships.map((s) => (
                    <div
                      key={s.rank}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                    >
                      <span className="text-sm font-semibold" style={{ color: "#0A1F44" }}>
                        {s.rank}
                      </span>
                      <span
                        className="text-sm font-bold px-3 py-1 rounded-full"
                        style={{
                          background: `${s.color}15`,
                          color: s.color,
                        }}
                      >
                        {s.benefit}
                      </span>
                    </div>
                  ))}
                  <p className="text-xs text-gray-400 mt-3 text-center">
                    * Scholarships applied to annual course fee
                  </p>
                </div>
              </motion.div>

              {/* What to expect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-3xl p-6 shadow-sm"
                style={{ border: "1px solid #e2e8f0" }}
              >
                <h3 className="font-bold font-playfair text-lg mb-4" style={{ color: "#0A1F44" }}>
                  What to Expect
                </h3>
                <ul className="space-y-2">
                  {[
                    "MCQ-based test (PCM / PCB)",
                    "Class 9–10 foundation level",
                    "Results declared same day",
                    "Counselling session post-result",
                    "No negative marking",
                    "Free for all applicants",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#F5B700" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Registration Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-2"
            >
              <div
                className="bg-white rounded-3xl p-8 shadow-sm"
                style={{ border: "1px solid #e2e8f0" }}
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold font-playfair mb-1" style={{ color: "#0A1F44" }}>
                    Register Now
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Fill in your details below. Registration is completely free.
                  </p>
                </div>

                <RegistrationForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom reassurance strip */}
      <section
        className="py-12"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-2xl font-bold font-playfair text-white mb-2">
            See you on <span style={{ color: "#F5B700" }}>3rd May 2026!</span>
          </p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
            Complete details — venue, syllabus & hall ticket — will be shared on
            your registered email 7 days before the test.
          </p>
        </div>
      </section>
    </>
  );
}

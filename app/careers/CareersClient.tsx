"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, IndianRupee, Briefcase, Send, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const openings = [
  {
    id: 1,
    title: "Physics Faculty (IIT-JEE)",
    type: "Full-Time",
    location: "New Delhi (On-site)",
    experience: "3+ years coaching experience",
    salary: "₹60,000–₹1,20,000/month",
    description:
      "We're looking for an exceptional Physics educator who can teach JEE Main & Advanced level Physics with conceptual depth and exam-focused clarity. IIT/NIT background preferred.",
    requirements: [
      "B.Tech/M.Tech from IIT/NIT/top university",
      "Minimum 3 years JEE coaching experience",
      "Strong track record of student selections",
      "Excellent communication and mentorship skills",
      "Willingness to align with our Super 30 philosophy",
    ],
  },
  {
    id: 2,
    title: "Chemistry Faculty (NEET/JEE)",
    type: "Full-Time",
    location: "New Delhi (On-site)",
    experience: "3+ years coaching experience",
    salary: "₹55,000–₹1,00,000/month",
    description:
      "Seeking a passionate Chemistry teacher for our NEET and JEE batches. You should have deep NCERT knowledge and the ability to make Organic Chemistry actually enjoyable.",
    requirements: [
      "M.Sc Chemistry or B.Tech with Chemistry specialisation",
      "3+ years coaching NEET/JEE Chemistry",
      "Inorganic + Organic + Physical Chemistry proficiency",
      "Patience and student-first mindset",
    ],
  },
  {
    id: 3,
    title: "Biology Faculty (NEET)",
    type: "Full-Time",
    location: "New Delhi (On-site)",
    experience: "2+ years NEET coaching",
    salary: "₹50,000–₹90,000/month",
    description:
      "Join our NEET team as a Biology specialist. You'll be responsible for NCERT Biology from cover to cover, with special attention to Genetics, Ecology, and Human Physiology.",
    requirements: [
      "M.Sc/M.B.B.S or equivalent Biology background",
      "2+ years NEET Biology coaching",
      "NCERT mastery and exam pattern awareness",
      "Organised, structured teaching approach",
    ],
  },
  {
    id: 4,
    title: "Academic Counsellor",
    type: "Full-Time",
    location: "New Delhi (On-site)",
    experience: "2+ years counselling/education",
    salary: "₹30,000–₹55,000/month",
    description:
      "The Counsellor will be the bridge between students, parents, and the institute. You'll handle admissions, track student progress, and ensure every family feels heard and informed.",
    requirements: [
      "Graduate in any discipline (Psychology preferred)",
      "Excellent interpersonal and communication skills",
      "Experience in an education setting",
      "Empathetic, organised, and process-driven",
    ],
  },
];

const perks = [
  "Work directly with IITian & Army Officer founders",
  "Super 30 batch model — small classes, real impact",
  "Competitive salary + performance bonus",
  "Continuous learning & development support",
  "5-day work week (Sundays always off)",
  "Make a real difference to 30 students at a time",
];

function JobCard({ job }: { job: (typeof openings)[0] }) {
  const [expanded, setExpanded] = useState(false);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  async function handleApply() {
    setApplying(true);
    await new Promise((r) => setTimeout(r, 1200));
    setApplying(false);
    setApplied(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm"
      style={{ border: "1px solid #e2e8f0" }}
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(10,31,68,0.06)" }}
            >
              <Briefcase className="w-6 h-6" style={{ color: "#0A1F44" }} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-playfair" style={{ color: "#0A1F44" }}>
                {job.title}
              </h3>
              <div className="flex flex-wrap gap-3 mt-2">
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" /> {job.location}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" /> {job.type}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <IndianRupee className="w-3 h-3" /> {job.salary}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-4 py-2 rounded-xl text-sm font-medium border transition-all"
              style={{ borderColor: "#0A1F44", color: "#0A1F44" }}
            >
              {expanded ? (
                <span className="flex items-center gap-1"><ChevronUp className="w-4 h-4" /> Less</span>
              ) : (
                <span className="flex items-center gap-1"><ChevronDown className="w-4 h-4" /> Details</span>
              )}
            </button>
            {applied ? (
              <span
                className="px-4 py-2 rounded-xl text-sm font-bold"
                style={{ background: "rgba(245,183,0,0.15)", color: "#996F00" }}
              >
                Applied ✓
              </span>
            ) : (
              <button
                onClick={handleApply}
                disabled={applying}
                className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 disabled:opacity-70"
                style={{
                  background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                  color: "#0A1F44",
                }}
              >
                {applying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                Apply
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Expanded */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 pb-6"
          style={{ borderTop: "1px solid #f0f0f0" }}
        >
          <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-4">{job.description}</p>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#0A1F44" }}>
              Requirements
            </p>
            <ul className="space-y-1.5">
              {job.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 text-xs font-bold" style={{ background: "rgba(245,183,0,0.15)", color: "#F5B700" }}>
                    ✓
                  </span>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function CareersClient() {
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
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span
              className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ background: "rgba(245,183,0,0.12)", color: "#F5B700", border: "1px solid rgba(245,183,0,0.25)" }}
            >
              We&apos;re Hiring
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold font-playfair text-white mb-4">
              Join Our <span style={{ color: "#F5B700" }}>Mission</span>
            </h1>
            <p className="text-lg" style={{ color: "rgba(255,255,255,0.75)" }}>
              We&apos;re looking for passionate educators and mentors who believe
              that every student deserves the best — not just the wealthy ones.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Achievers"
            title="Why Teach Here?"
            subtitle="Teaching at Achievers isn't just a job — it's a calling. Here's what makes us different for educators too."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {perks.map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-3 p-4 rounded-2xl"
                style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
              >
                <span
                  className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{ background: "rgba(245,183,0,0.2)", color: "#F5B700" }}
                >
                  ✓
                </span>
                <p className="text-sm font-medium" style={{ color: "#0A1F44" }}>{perk}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20" style={{ background: "#f8fafc" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Open Positions"
            title="Current Openings"
            subtitle="Click 'Details' to expand and 'Apply' to express interest. Our team will reach out within 48 hours."
          />
          <div className="space-y-5">
            {openings.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Generic Apply */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <SectionHeading
            label="Don't see a fit?"
            title="Send Us Your CV Anyway"
            subtitle="We are always looking for exceptional people. If you believe in what we do, reach out."
          />
          <a
            href="mailto:careers@achievers.in"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)",
              color: "#ffffff",
            }}
          >
            <Send className="w-5 h-5" /> Email careers@achievers.in
          </a>
        </div>
      </section>
    </>
  );
}

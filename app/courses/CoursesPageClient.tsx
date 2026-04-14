"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Atom,
  FlaskConical,
  BookOpen,
  GraduationCap,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTABanner from "@/components/CTABanner";

const courses = [
  {
    id: "jee",
    icon: <Atom className="w-10 h-10" />,
    badge: "Most Popular",
    title: "IIT-JEE Preparation",
    tagline: "From concept to IIT in 30 seats.",
    description:
      "Our IIT-JEE program is designed from the ground up by our IIT Delhi alumnus founder. With rigorous daily sessions, weekly tests, and monthly assessments, students develop the depth and speed required to crack JEE Main & Advanced.",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    duration: "1 Year (Class 12) / 2 Years (Class 11–12)",
    batchSize: "30 students max",
    schedule: "Mon–Sat | 6 AM–9 PM (flexible slots)",
    feeStructure: "₹1,20,000/year (scholarships up to 100%)",
    highlights: [
      "Daily 3-hour concept sessions",
      "Chapter-wise DPPs (Daily Practice Problems)",
      "Monthly full-length mock tests",
      "Personalised doubt-clearing sessions",
      "Study material developed by IIT alumni",
      "Performance analytics dashboard",
    ],
  },
  {
    id: "neet",
    icon: <FlaskConical className="w-10 h-10" />,
    badge: "High Demand",
    title: "NEET Preparation",
    tagline: "Biology, Physics, Chemistry — mastered.",
    description:
      "Our NEET program follows an NCERT-first approach with advanced concept layering. Taught by experienced medical coaching veterans, this course ensures students build both conceptual clarity and exam-oriented accuracy.",
    subjects: ["Biology", "Physics", "Chemistry"],
    duration: "1 Year (Class 12) / 2 Years (Class 11–12)",
    batchSize: "30 students max",
    schedule: "Mon–Sat | 6 AM–9 PM (flexible slots)",
    feeStructure: "₹1,10,000/year (scholarships available)",
    highlights: [
      "NCERT deep-dive for Biology",
      "10,000+ MCQ bank with solutions",
      "NTA pattern mock tests every fortnight",
      "Weekly biology revision sessions",
      "Dedicated Chemistry lab concepts",
      "All India Test Series access",
    ],
  },
  {
    id: "cuet",
    icon: <BookOpen className="w-10 h-10" />,
    badge: "New Intake",
    title: "CUET Preparation",
    tagline: "Your gateway to top central universities.",
    description:
      "CUET is the new standard for central university admissions, and Achievers' CUET program is built around domain mastery, language preparation, and general aptitude — all aligned with NTA's pattern.",
    subjects: ["Domain Subjects", "Language (English/Hindi)", "General Test"],
    duration: "6 Months / 1 Year",
    batchSize: "30 students max",
    schedule: "Mon–Sat | Flexible batches",
    feeStructure: "₹60,000/year (merit scholarships)",
    highlights: [
      "Domain-specific module coverage",
      "Language skills intensive",
      "Section-wise mock tests",
      "Current affairs for General Test",
      "NTA-pattern full mocks",
      "University selection counselling",
    ],
  },
  {
    id: "foundation",
    icon: <GraduationCap className="w-10 h-10" />,
    badge: "Build Your Base",
    title: "Foundation 9–12",
    tagline: "Strong roots. Towering results.",
    description:
      "The Foundation program for Classes 9–12 builds the conceptual bedrock that every JEE/NEET aspirant needs. Boards excellence + competitive exam readiness in one streamlined program.",
    subjects: ["Science (PCB/PCM)", "Mathematics", "English & SST"],
    duration: "Yearly (per class)",
    batchSize: "30 students max",
    schedule: "Mon–Sat | School-friendly slots",
    feeStructure: "₹70,000/year (sibling discounts available)",
    highlights: [
      "Board curriculum + competitive prep",
      "NTSE / Olympiad coaching included",
      "Weekly concept revision tests",
      "Parent progress reports",
      "Summer intensive workshops",
      "Study skill development sessions",
    ],
  },
];

export default function CoursesPageClient() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "#F5B700", transform: "translate(30%, -30%)" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
              Our Programs
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-white mb-4">
              Courses at{" "}
              <span style={{ color: "#F5B700" }}>Achievers</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Four flagship programs, each capped at 30 students, each delivered
              with the rigour of an IIT engineer and the discipline of an Army officer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                id={course.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl overflow-hidden shadow-sm"
                style={{ border: "1px solid #e2e8f0" }}
              >
                {/* Header */}
                <div
                  className="px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                  style={{
                    background: i % 2 === 0
                      ? "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)"
                      : "linear-gradient(135deg, #1A4070 0%, #0A1F44 100%)",
                  }}
                >
                  <div
                    className="w-20 h-20 rounded-2xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: "rgba(245,183,0,0.15)", color: "#F5B700" }}
                  >
                    {course.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-2xl sm:text-3xl font-bold font-playfair text-white">
                        {course.title}
                      </h2>
                      <span
                        className="px-3 py-0.5 rounded-full text-xs font-bold"
                        style={{
                          background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                          color: "#0A1F44",
                        }}
                      >
                        {course.badge}
                      </span>
                    </div>
                    <p className="text-sm font-medium" style={{ color: "rgba(245,183,0,0.9)" }}>
                      {course.tagline}
                    </p>
                  </div>
                  <Link
                    href="/register"
                    className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                      color: "#0A1F44",
                    }}
                  >
                    Enroll Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Body */}
                <div className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Description + Highlights */}
                    <div className="lg:col-span-2">
                      <p className="text-gray-600 leading-relaxed mb-6">{course.description}</p>

                      {/* Subjects */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {course.subjects.map((s) => (
                          <span
                            key={s}
                            className="px-3 py-1 rounded-full text-sm font-medium"
                            style={{
                              background: "rgba(245,183,0,0.1)",
                              color: "#996F00",
                              border: "1px solid rgba(245,183,0,0.25)",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <h4 className="font-bold mb-4" style={{ color: "#0A1F44" }}>
                        Program Highlights
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {course.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle2
                              className="w-4 h-4 flex-shrink-0"
                              style={{ color: "#F5B700" }}
                            />
                            {h}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Meta card */}
                    <div
                      className="rounded-2xl p-6 space-y-4"
                      style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                    >
                      <h4 className="font-bold text-sm uppercase tracking-wider" style={{ color: "#0A1F44" }}>
                        Course Details
                      </h4>
                      {[
                        { icon: Clock, label: "Duration", value: course.duration },
                        { icon: Users, label: "Batch Size", value: course.batchSize },
                        {
                          icon: CheckCircle2,
                          label: "Schedule",
                          value: course.schedule,
                        },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-start gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: "rgba(10,31,68,0.06)" }}
                          >
                            <Icon className="w-4 h-4" style={{ color: "#0A1F44" }} />
                          </div>
                          <div>
                            <p className="text-xs text-gray-400 font-medium">{label}</p>
                            <p className="text-sm font-semibold" style={{ color: "#0A1F44" }}>
                              {value}
                            </p>
                          </div>
                        </div>
                      ))}

                      <div
                        className="mt-4 p-4 rounded-xl"
                        style={{
                          background: "rgba(245,183,0,0.08)",
                          border: "1px solid rgba(245,183,0,0.2)",
                        }}
                      >
                        <p className="text-xs text-gray-400 font-medium mb-1">Fee Structure</p>
                        <p className="text-sm font-bold" style={{ color: "#0A1F44" }}>
                          {course.feeStructure}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <CTABanner />
      </section>
    </>
  );
}

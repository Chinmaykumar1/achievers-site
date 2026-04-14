"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Atom,
  FlaskConical,
  BookOpen,
  GraduationCap,
  Users,
  Medal,
  Target,
  HeartHandshake,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import StatsStrip from "@/components/StatsStrip";
import SectionHeading from "@/components/SectionHeading";
import CourseCard from "@/components/CourseCard";
import FeatureCard from "@/components/FeatureCard";
import FounderCard from "@/components/FounderCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTABanner from "@/components/CTABanner";
import SuperThirtyGrid from "@/components/SuperThirtyGrid";

const courses = [
  {
    icon: <Atom className="w-7 h-7" />,
    title: "IIT-JEE",
    description:
      "Rigorous preparation for JEE Main & Advanced with expert faculty, daily tests, and personalised doubt sessions.",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    duration: "1–2 Years",
    href: "/courses#jee",
  },
  {
    icon: <FlaskConical className="w-7 h-7" />,
    title: "NEET",
    description:
      "Comprehensive NEET preparation covering Biology, Physics, and Chemistry with NCERT-focused strategy.",
    subjects: ["Biology", "Physics", "Chemistry"],
    duration: "1–2 Years",
    href: "/courses#neet",
  },
  {
    icon: <BookOpen className="w-7 h-7" />,
    title: "CUET",
    description:
      "Strategic CUET coaching for top central university admissions with domain + language preparation.",
    subjects: ["Domain Subjects", "Language", "General Test"],
    duration: "6–12 Months",
    href: "/courses#cuet",
  },
  {
    icon: <GraduationCap className="w-7 h-7" />,
    title: "Foundation 9–12",
    description:
      "Strong conceptual foundation for Classes 9–12 Boards with competitive exam readiness built in.",
    subjects: ["Science", "Mathematics", "English"],
    duration: "Yearly",
    href: "/courses#foundation",
  },
];

const features = [
  {
    icon: <Users className="w-7 h-7" />,
    title: "Super 30 Batches",
    description:
      "Only 30 students per batch — ensuring every student gets the attention, guidance, and mentorship they deserve.",
  },
  {
    icon: <Medal className="w-7 h-7" />,
    title: "Expert Founders",
    description:
      "Led by an IIT Engineer and an Indian Army Officer — intellect and discipline fused into one academy.",
  },
  {
    icon: <Target className="w-7 h-7" />,
    title: "Discipline-Driven",
    description:
      "Military-grade discipline meets academic excellence. Structured schedules, consistent habits, peak performance.",
  },
  {
    icon: <HeartHandshake className="w-7 h-7" />,
    title: "Personal Mentorship",
    description:
      "Each student gets a dedicated mentor to track progress, solve doubts, and guide them every step of the way.",
  },
];

const founders = [
  {
    name: "Dr. Vikram Singh",
    title: "IIT Delhi — B.Tech (Electrical Engineering)",
    role: "Academic Head",
    bio: "A passionate educator with a decade of teaching experience, Vikram cracked IIT-JEE in his first attempt and went on to mentor hundreds of students. His teaching philosophy: 'Understand the concept, not just the formula.'",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop&q=80",
    credentials: ["IIT Delhi Alumni", "10+ Years Teaching", "500+ Selections"],
  },
  {
    name: "Col. Arjun Mehta (Retd.)",
    title: "Indian Army — Ex-Colonel, NDA Alumni",
    role: "Discipline & Mentorship Head",
    bio: "A decorated Army officer who believes that the battlefield and the exam hall demand the same qualities — focus, discipline, and mental fortitude. Arjun brings military precision to academic preparation.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=700&fit=crop&q=80",
    credentials: ["NDA Alumni", "Army Veteran", "Leadership Coach"],
  },
];

const testimonials = [
  {
    name: "Priya Anand",
    exam: "IIT-JEE 2025",
    rank: "AIR 847",
    quote:
      "Achievers gave me the structure I needed. The Super 30 batch meant my teachers actually knew my name and weaknesses. The discipline here is unmatched.",
    avatar: "P",
  },
  {
    name: "Rahul Verma",
    exam: "NEET 2025",
    rank: "Score: 680/720",
    quote:
      "The combination of an IITian and an Army officer as founders tells you everything. My concepts are crystal clear and my schedule has never been more disciplined.",
    avatar: "R",
  },
  {
    name: "Sneha Kapoor",
    exam: "CUET 2025",
    rank: "99.2 Percentile",
    quote:
      "I joined Achievers with 6 months to go. The personalised mentorship and concise study plan helped me score better than I ever imagined.",
    avatar: "S",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=1600&h=900&fit=crop&q=85"
            alt="Students studying"
            fill
            priority
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(10,31,68,0.93) 0%, rgba(26,64,112,0.88) 50%, rgba(10,31,68,0.95) 100%)",
            }}
          />
        </div>

        <div
          className="absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "#F5B700" }}
        />
        <div
          className="absolute bottom-20 left-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
          style={{ background: "#F5B700", opacity: 0.08 }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: "rgba(245,183,0,0.15)",
              border: "1px solid rgba(245,183,0,0.35)",
              color: "#F5B700",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#F5B700" }}
            />
            Applications Open — 3rd May 2026 Test
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold font-playfair text-white leading-tight mb-4"
          >
            Where{" "}
            <span style={{ color: "#F5B700" }}>Discipline</span>
            <br />
            Meets{" "}
            <span style={{ color: "#F5B700" }}>Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            An elite coaching institute for IIT-JEE, NEET, CUET & Classes 9–12.
            Founded by an IITian and an Army Officer — built on intellect,
            discipline, and unwavering focus.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:scale-105 group"
              style={{
                background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                color: "#0A1F44",
              }}
            >
              Register for Free Test
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-base border-2 text-white transition-all duration-200 hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.3)" }}
            >
              Explore Courses
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ChevronDown className="w-6 h-6" style={{ color: "rgba(255,255,255,0.4)" }} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <StatsStrip />

      {/* ─── WHY ACHIEVERS ─── */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Choose Us"
            title="Why Achievers?"
            subtitle="We didn't build just another coaching institute. We built an elite academy where every element — from batch size to mindset — is engineered for your success."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── COURSES ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Programs"
            title="Courses We Offer"
            subtitle="From Class 9 foundation to IIT-JEE Advanced — we cover every stage of your academic journey with expert faculty and structured curriculum."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, i) => (
              <CourseCard key={course.title} {...course} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-semibold text-sm border-2 transition-all hover:scale-105"
              style={{ borderColor: "#0A1F44", color: "#0A1F44" }}
            >
              View All Course Details <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SUPER 30 ─── */}
      <section
        id="super30"
        className="py-24"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span
                className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
                style={{
                  background: "rgba(245,183,0,0.12)",
                  color: "#F5B700",
                  border: "1px solid rgba(245,183,0,0.25)",
                }}
              >
                Our Signature Program
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold font-playfair text-white mb-5">
                The <span style={{ color: "#F5B700" }}>Super 30</span> Batch
              </h2>
              <p className="text-lg leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.7)" }}>
                Inspired by the legendary Super 30 concept — each batch at
                Achievers has{" "}
                <strong className="text-white">exactly 30 students.</strong> No
                more, ever.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Each student gets a seat, not just a roll number",
                  "Daily doubt sessions — no question left unanswered",
                  "Personalised progress tracking every week",
                  "Direct access to founder-mentors",
                  "Peer learning with 29 equally driven classmates",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm"
                    style={{ color: "rgba(255,255,255,0.75)" }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 text-xs font-bold"
                      style={{ background: "rgba(245,183,0,0.2)", color: "#F5B700" }}
                    >
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                  color: "#0A1F44",
                }}
              >
                Secure Your Seat
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div
                className="rounded-3xl p-8"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <p className="text-white font-semibold">Batch Visualization</p>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ background: "rgba(245,183,0,0.2)", color: "#F5B700" }}
                  >
                    30 / 30 Seats
                  </span>
                </div>
                <SuperThirtyGrid />
                <p className="text-xs mt-4 text-center" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Gold = Filled seats (example). Enroll early!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FOUNDERS ─── */}
      <section className="py-24" style={{ background: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="The Minds Behind Achievers"
            title="Meet Our Founders"
            subtitle="Two extraordinary journeys — one from the IITs, one from the Indian Army — converged to create an institute that is unlike anything else."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, i) => (
              <FounderCard key={founder.name} {...founder} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section
        id="testimonials"
        className="py-24"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Student Success Stories"
            title="What Our Students Say"
            subtitle="Don't take our word for it — hear from students who transformed their futures at Achievers."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-16 bg-white">
        <CTABanner />
      </section>
    </>
  );
}

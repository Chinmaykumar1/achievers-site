"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import { Target, Shield, Heart, Lightbulb } from "lucide-react";

const timeline = [
  {
    year: "2019",
    title: "The Idea Is Born",
    description:
      "Vikram Singh, fresh from his IIT Delhi tenure, and Arjun Mehta, retiring from the Indian Army, meet at a common friend's gathering. Both share a frustration: India's best students are let down by overcrowded coaching centres.",
  },
  {
    year: "2020",
    title: "The Blueprint",
    description:
      "Together they draft the Achievers model: never more than 30 students per batch, founder-taught classes, and military-grade schedules. The vision: elite education accessible to meritorious students regardless of background.",
  },
  {
    year: "2021",
    title: "First Batch — 30 Students",
    description:
      "Achievers opens its doors with the first Super 30 IIT-JEE batch. 23 of 30 students qualify for JEE Advanced. Word spreads organically — no ads needed.",
  },
  {
    year: "2023",
    title: "Expansion to NEET & CUET",
    description:
      "Buoyed by demand, Achievers launches NEET and CUET programs. The same Super 30 model, new faculties, same discipline. First NEET batch produces 28 qualifiers.",
  },
  {
    year: "2025",
    title: "Foundation Program Launched",
    description:
      "Achievers expands to Class 9–12 foundation, building competitive readiness alongside board excellence. 4 courses, 1 philosophy: every student matters.",
  },
  {
    year: "2026",
    title: "Today",
    description:
      "Applications are open for the 2026–27 session. Join us at the Scholarship & Entrance Test on 3rd May 2026 and take the first step toward your future.",
  },
];

const values = [
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Discipline",
    description:
      "Borrowed from the Army — consistency, punctuality, and structured routine as the foundation of academic success.",
  },
  {
    icon: <Target className="w-7 h-7" />,
    title: "Excellence",
    description:
      "Not just passing — topping. We calibrate our teaching to help students achieve their absolute best.",
  },
  {
    icon: <Lightbulb className="w-7 h-7" />,
    title: "Focus",
    description:
      "No distractions. No shortcuts. Every session, every test, every conversation is laser-focused on your goal.",
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Mentorship",
    description:
      "We know your name, your weakness, your potential. Not a student ID — a person with a dream we're committed to.",
  },
];

export default function OurStoryClient() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div
          className="absolute right-0 top-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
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
              Our Journey
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-white mb-5">
              A Story of <span style={{ color: "#F5B700" }}>Purpose</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
              How an IIT engineer&apos;s passion for teaching and an Army officer&apos;s
              love for discipline united to build India&apos;s most focused coaching
              institute.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founding Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionHeading
                label="The Vision"
                title="Why We Built Achievers"
                centered={false}
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  India produces millions of JEE/NEET aspirants every year. The
                  best coaching centres — the ones that actually work — are
                  overcrowded, impersonal, and built for volume, not individuals.
                </p>
                <p>
                  Vikram Singh knew this from the inside. He&apos;d cracked JEE on
                  discipline alone, and then spent years watching students with
                  equal potential fail — not from lack of ability, but from lack
                  of personal attention and structured mentorship.
                </p>
                <p>
                  Arjun Mehta had spent 25 years in the Indian Army watching
                  ordinary people achieve extraordinary things through discipline,
                  structure, and the right leadership. He knew the same formula
                  would work in academics.
                </p>
                <p>
                  Together, they created <strong className="text-navy-800" style={{ color: "#0A1F44" }}>Achievers</strong> —
                  an elite academy where the batch never exceeds 30, the founders
                  still teach, and every student is treated as a future topper.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden h-96"
            >
              <Image
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop&q=80"
                alt="Students in classroom"
                fill
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 60%, rgba(10,31,68,0.7) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p
                  className="text-white font-bold text-lg font-playfair"
                >
                  &ldquo;Every student deserves a seat at the table.&rdquo;
                </p>
                <p className="text-white/70 text-sm mt-1">— Dr. Vikram Singh, Co-Founder</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders Deep Dive */}
      <section
        id="founders"
        className="py-24"
        style={{ background: "#f8fafc" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="The Founders"
            title="Two Journeys, One Mission"
            subtitle="Intellect from the IITs. Discipline from the Army. This is what Achievers is built on."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Founder 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm"
              style={{ border: "1px solid #e2e8f0" }}
            >
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop&q=80"
                  alt="Dr. Vikram Singh"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(10,31,68,0.9) 100%)" }}
                />
                <div className="absolute bottom-4 left-6">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                      color: "#0A1F44",
                    }}
                  >
                    Academic Head
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold font-playfair mb-1" style={{ color: "#0A1F44" }}>
                  Dr. Vikram Singh
                </h3>
                <p className="text-sm font-medium mb-4" style={{ color: "#F5B700" }}>
                  IIT Delhi — B.Tech Electrical Engineering
                </p>
                <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
                  <p>
                    Vikram cracked IIT-JEE with AIR 312 and went on to pursue his
                    passion for education over a lucrative engineering career. He
                    has personally mentored 500+ IIT/NIT selections over 12 years.
                  </p>
                  <p>
                    His teaching style is conceptual-first: &ldquo;If you understand the
                    WHY, the HOW becomes effortless.&rdquo; Students call his Physics
                    sessions &ldquo;legendary.&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Founder 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm"
              style={{ border: "1px solid #e2e8f0" }}
            >
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=500&fit=crop&q=80"
                  alt="Col. Arjun Mehta"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(10,31,68,0.9) 100%)" }}
                />
                <div className="absolute bottom-4 left-6">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                      color: "#0A1F44",
                    }}
                  >
                    Discipline & Mentorship Head
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold font-playfair mb-1" style={{ color: "#0A1F44" }}>
                  Col. Arjun Mehta (Retd.)
                </h3>
                <p className="text-sm font-medium mb-4" style={{ color: "#F5B700" }}>
                  Indian Army — Ex-Colonel, NDA Alumni
                </p>
                <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
                  <p>
                    25 years in the Indian Army taught Arjun one irrefutable truth:
                    ordinary people achieve extraordinary things when they are
                    disciplined, supported, and led with integrity.
                  </p>
                  <p>
                    He applies military principles — early rise, daily review,
                    physical wellness, mental resilience — to academic preparation.
                    His students report 40% improvement in study consistency within
                    the first month.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Our Journey"
            title="From Vision to Reality"
            subtitle="A timeline of how Achievers grew from an idea to an elite institution."
          />

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-8 top-0 bottom-0 w-0.5 hidden sm:block"
              style={{ background: "linear-gradient(to bottom, #F5B700, rgba(245,183,0,0.1))" }}
            />

            <div className="space-y-8">
              {timeline.map((event, i) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-6 sm:gap-8"
                >
                  {/* Year dot */}
                  <div className="flex-shrink-0 w-16 flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center z-10"
                      style={{
                        background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                      }}
                    >
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <p
                      className="text-xs font-bold mt-2 text-center"
                      style={{ color: "#F5B700" }}
                    >
                      {event.year}
                    </p>
                  </div>

                  {/* Content */}
                  <div
                    className="flex-1 rounded-2xl p-6 mb-4"
                    style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                  >
                    <h3 className="font-bold text-lg mb-2 font-playfair" style={{ color: "#0A1F44" }}>
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        id="values"
        className="py-24"
        style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Stand For"
            title="Our Core Values"
            subtitle="These four values are not posters on a wall — they are the operating system of Achievers."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl p-6 text-center"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)" }}
                >
                  <div style={{ color: "#0A1F44" }}>{value.icon}</div>
                </div>
                <h3 className="text-xl font-bold font-playfair text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <CTABanner />
      </section>
    </>
  );
}

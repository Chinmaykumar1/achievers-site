"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  date?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function CTABanner({
  title = "Register for Our Scholarship & Entrance Test",
  subtitle = "Limited seats available. Secure your spot and unlock scholarships up to 100%.",
  date = "3rd May 2026",
  ctaLabel = "Register Now — Free",
  ctaHref = "/register",
}: CTABannerProps) {
  return (
    <section className="py-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto rounded-3xl overflow-hidden relative"
        style={{
          background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 60%, #0A1F44 100%)",
        }}
      >
        {/* Gold border accent */}
        <div
          className="absolute inset-0 rounded-3xl"
          style={{ border: "1px solid rgba(245,183,0,0.25)" }}
        />

        {/* Background glow */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "#F5B700", transform: "translate(30%, -30%)" }}
        />

        <div className="relative px-8 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row items-center gap-8">
          {/* Date Badge */}
          <div
            className="flex-shrink-0 flex flex-col items-center justify-center w-28 h-28 rounded-2xl"
            style={{
              background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
            }}
          >
            <CalendarDays className="w-7 h-7 mb-1" style={{ color: "#0A1F44" }} />
            <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "#0A1F44" }}>
              Test Date
            </span>
            <span className="text-sm font-bold" style={{ color: "#0A1F44" }}>
              {date}
            </span>
          </div>

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold font-playfair text-white mb-2">
              {title}
            </h3>
            <p className="text-white/70 text-base">{subtitle}</p>
          </div>

          {/* CTA */}
          <Link
            href={ctaHref}
            className="flex-shrink-0 flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:scale-105 group"
            style={{
              background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
              color: "#0A1F44",
            }}
          >
            {ctaLabel}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

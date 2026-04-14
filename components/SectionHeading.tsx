"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${centered ? "text-center" : ""}`}
    >
      {label && (
        <span
          className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-3"
          style={{
            background: "rgba(245,183,0,0.12)",
            color: "#F5B700",
            border: "1px solid rgba(245,183,0,0.25)",
          }}
        >
          {label}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair leading-tight"
        style={{ color: light ? "#ffffff" : "#0A1F44" }}
      >
        {title}
      </h2>
      {/* Animated underline */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: centered ? "80px" : "60px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`h-1 rounded-full mt-4 ${centered ? "mx-auto" : ""}`}
        style={{ background: "linear-gradient(90deg, #F5B700, #CC9500)" }}
      />
      {subtitle && (
        <p
          className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed"
          style={{
            color: light ? "rgba(255,255,255,0.75)" : "#6b7280",
            margin: centered ? "1rem auto 0" : "1rem 0 0",
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

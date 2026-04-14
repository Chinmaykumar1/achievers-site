"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface CourseCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  subjects: string[];
  duration: string;
  batchSize?: string;
  href?: string;
  index?: number;
}

export default function CourseCard({
  icon,
  title,
  description,
  subjects,
  duration,
  batchSize = "30 Students",
  href = "/courses",
  index = 0,
}: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl p-6 shadow-sm border cursor-pointer overflow-hidden"
      style={{ border: "1px solid #e2e8f0" }}
    >
      {/* Hover bg */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(10,31,68,0.03) 0%, rgba(245,183,0,0.05) 100%)",
        }}
      />

      {/* Gold top border on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl"
        style={{ background: "linear-gradient(90deg, #F5B700, #CC9500)" }}
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
        style={{ background: "rgba(10,31,68,0.06)" }}
      >
        <div style={{ color: "#0A1F44" }}>{icon}</div>
      </div>

      <h3 className="text-xl font-bold font-playfair mb-2" style={{ color: "#0A1F44" }}>
        {title}
      </h3>
      <p className="text-sm text-gray-500 mb-4 leading-relaxed">{description}</p>

      {/* Subjects */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {subjects.map((subject) => (
          <span
            key={subject}
            className="px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(245,183,0,0.1)",
              color: "#996F00",
              border: "1px solid rgba(245,183,0,0.25)",
            }}
          >
            {subject}
          </span>
        ))}
      </div>

      {/* Meta */}
      <div className="flex items-center justify-between text-xs text-gray-400 mb-5">
        <span>{duration}</span>
        <span
          className="font-semibold"
          style={{ color: "#F5B700" }}
        >
          ⚡ {batchSize}
        </span>
      </div>

      <Link
        href={href}
        className="flex items-center gap-2 text-sm font-semibold group/link"
        style={{ color: "#0A1F44" }}
      >
        Learn More
        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </motion.div>
  );
}

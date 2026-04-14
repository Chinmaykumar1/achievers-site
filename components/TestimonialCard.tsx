"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  exam: string;
  rank?: string;
  quote: string;
  avatar?: string;
  stars?: number;
  index?: number;
}

export default function TestimonialCard({
  name,
  exam,
  rank,
  quote,
  stars = 5,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative bg-white rounded-2xl p-7 shadow-sm h-full flex flex-col"
      style={{ border: "1px solid #e2e8f0" }}
    >
      {/* Quote icon */}
      <Quote
        className="w-10 h-10 mb-4 opacity-15"
        style={{ color: "#F5B700" }}
      />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: stars }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#F5B700" }} />
        ))}
      </div>

      <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">&ldquo;{quote}&rdquo;</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 text-white font-bold flex items-center justify-center text-lg"
          style={{ background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)" }}
        >
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: "#0A1F44" }}>
            {name}
          </p>
          <p className="text-xs text-gray-400">
            {exam}{rank ? ` • ${rank}` : ""}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

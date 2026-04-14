"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";

const TOTAL = 30;

export default function SuperThirtyGrid() {
  return (
    <div className="grid grid-cols-6 sm:grid-cols-10 gap-2.5">
      {Array.from({ length: TOTAL }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: i * 0.04 }}
          whileHover={{ scale: 1.15 }}
          className="aspect-square rounded-xl flex items-center justify-center relative overflow-hidden group"
          style={{
            background:
              i < 10
                ? "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)"
                : "rgba(255,255,255,0.08)",
            border:
              i < 10
                ? "none"
                : "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <User
            className="w-4 h-4 sm:w-5 sm:h-5"
            style={{ color: i < 10 ? "#0A1F44" : "rgba(255,255,255,0.4)" }}
          />
          {/* Tooltip */}
          <div
            className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{
              background: "#F5B700",
              color: "#0A1F44",
            }}
          >
            Seat {i + 1}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

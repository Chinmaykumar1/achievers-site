"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Link2 } from "lucide-react";

interface FounderCardProps {
  name: string;
  title: string;
  role: string;
  bio: string;
  image: string;
  credentials: string[];
  index?: number;
}

export default function FounderCard({
  name,
  title,
  role,
  bio,
  image,
  credentials,
  index = 0,
}: FounderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-lg"
      style={{ border: "1px solid #e2e8f0" }}
    >
      {/* Image Section */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 50%, rgba(10,31,68,0.85) 100%)",
          }}
        />
        {/* Role badge */}
        <div className="absolute bottom-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
            style={{
              background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
              color: "#0A1F44",
            }}
          >
            {role}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-2xl font-bold font-playfair" style={{ color: "#0A1F44" }}>
              {name}
            </h3>
            <p className="text-sm font-medium" style={{ color: "#F5B700" }}>
              {title}
            </p>
          </div>
          <a
            href="#"
            aria-label={`${name} LinkedIn`}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "rgba(10,31,68,0.08)" }}
          >
            <Link2 className="w-5 h-5" style={{ color: "#0A1F44" }} />
          </a>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed mb-5">{bio}</p>

        {/* Credentials */}
        <div className="flex flex-wrap gap-2">
          {credentials.map((cred) => (
            <span
              key={cred}
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                background: "rgba(10,31,68,0.06)",
                color: "#0A1F44",
                border: "1px solid rgba(10,31,68,0.12)",
              }}
            >
              {cred}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

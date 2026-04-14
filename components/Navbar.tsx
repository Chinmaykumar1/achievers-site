"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/our-story", label: "Our Story" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-navy-800 shadow-lg shadow-navy-900/30"
            : "bg-transparent"
        }`}
        style={{ backgroundColor: scrolled ? "#0A1F44" : "transparent" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center shadow-gold">
                <GraduationCap className="w-5 h-5 text-navy-800" style={{ color: "#0A1F44" }} />
              </div>
              <div>
                <span
                  className="text-xl font-bold font-playfair"
                  style={{ color: "#ffffff" }}
                >
                  Achievers
                </span>
                <p className="text-xs leading-none" style={{ color: "#F5B700" }}>
                  Where Discipline Meets Excellence
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 relative group ${
                    pathname === link.href
                      ? "text-gold"
                      : "text-white/80 hover:text-white"
                  }`}
                  style={{
                    color:
                      pathname === link.href
                        ? "#F5B700"
                        : undefined,
                  }}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-200 ${
                      pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    style={{ backgroundColor: "#F5B700" }}
                  />
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/register"
                className="px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-gold"
                style={{
                  background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                  color: "#0A1F44",
                }}
              >
                Register for Test
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 overflow-hidden"
            style={{ backgroundColor: "#0A1F44" }}
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-medium py-2 border-b transition-colors ${
                    pathname === link.href ? "text-gold border-gold/30" : "text-white/80 border-white/10"
                  }`}
                  style={{
                    color: pathname === link.href ? "#F5B700" : undefined,
                    borderColor: pathname === link.href ? "rgba(245,183,0,0.3)" : undefined,
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/register"
                className="mt-2 px-5 py-3 rounded-xl font-semibold text-center transition-all"
                style={{
                  background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)",
                  color: "#0A1F44",
                }}
              >
                Register for Test
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

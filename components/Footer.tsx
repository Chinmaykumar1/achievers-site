import Link from "next/link";
import { GraduationCap, Phone, Mail, MapPin, Globe, Share2, Video, Link2 } from "lucide-react";

const footerLinks = {
  about: [
    { label: "Our Story", href: "/our-story" },
    { label: "Our Founders", href: "/our-story#founders" },
    { label: "Mission & Values", href: "/our-story#values" },
    { label: "Careers", href: "/careers" },
  ],
  courses: [
    { label: "IIT-JEE Preparation", href: "/courses#jee" },
    { label: "NEET Preparation", href: "/courses#neet" },
    { label: "CUET Preparation", href: "/courses#cuet" },
    { label: "Foundation 9–12", href: "/courses#foundation" },
  ],
  quickLinks: [
    { label: "Register for Test", href: "/register" },
    { label: "Super 30 Batches", href: "/#super30" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0A1F44" }} className="text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
                <GraduationCap className="w-5 h-5" style={{ color: "#0A1F44" }} />
              </div>
              <span className="text-xl font-bold font-playfair text-white">
                Achievers
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              An elite coaching institute founded by an IITian and an Army
              Officer. Super 30 batches — only 30 students for personalized
              excellence.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Globe, href: "#", label: "Facebook" },
                { icon: Share2, href: "#", label: "Instagram" },
                { icon: Link2, href: "#", label: "Twitter" },
                { icon: Video, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(245,183,0,0.15)",
                    border: "1px solid rgba(245,183,0,0.2)",
                  }}
                >
                  <Icon className="w-4 h-4 text-gold" style={{ color: "#F5B700" }} />
                </a>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider" style={{ color: "#F5B700" }}>
              About
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "#F5B700" }}>
              Courses
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.courses.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "#F5B700" }}>
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#F5B700" }} />
                <span className="text-white/60 text-sm">
                  123 Excellence Avenue, Sector 14,<br />
                  New Delhi – 110001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#F5B700" }} />
                <a href="tel:+919999999999" className="text-white/60 text-sm hover:text-gold transition-colors">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "#F5B700" }} />
                <a href="mailto:info@achievers.in" className="text-white/60 text-sm hover:text-gold transition-colors">
                  info@achievers.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Achievers Institute. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Built with discipline & purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}

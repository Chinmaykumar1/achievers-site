"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, CalendarDays, Mail, Hash } from "lucide-react";
import confetti from "canvas-confetti";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  registrationId: string;
  name: string;
  email: string;
}

export default function SuccessModal({
  open,
  onClose,
  registrationId,
  name,
  email,
}: SuccessModalProps) {
  const fired = useRef(false);

  useEffect(() => {
    if (open && !fired.current) {
      fired.current = true;
      // Burst confetti
      const count = 200;
      const defaults = { origin: { y: 0.7 } };
      const fire = (particleRatio: number, opts: confetti.Options) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      };
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
        colors: ["#F5B700", "#0A1F44", "#ffffff", "#CC9500"],
      });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }
    if (!open) fired.current = false;
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
            style={{ background: "rgba(10,31,68,0.7)", backdropFilter: "blur(6px)" }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative bg-white rounded-3xl overflow-hidden w-full max-w-md shadow-2xl"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10"
              style={{ background: "rgba(10,31,68,0.06)" }}
              aria-label="Close"
            >
              <X className="w-4 h-4" style={{ color: "#0A1F44" }} />
            </button>

            {/* Top banner */}
            <div
              className="relative px-8 pt-12 pb-8 text-center"
              style={{
                background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)",
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4"
                style={{ background: "linear-gradient(135deg, #F5B700 0%, #CC9500 100%)" }}
              >
                <CheckCircle2 className="w-10 h-10" style={{ color: "#0A1F44" }} />
              </motion.div>
              <h2 className="text-2xl font-bold font-playfair text-white mb-1">
                You&apos;re Registered! 🎉
              </h2>
              <p className="text-white/70 text-sm">
                Welcome aboard, {name}!
              </p>
            </div>

            {/* Content */}
            <div className="px-8 py-7">
              {/* Registration ID */}
              <div
                className="flex items-center gap-3 p-4 rounded-2xl mb-4"
                style={{ background: "rgba(245,183,0,0.08)", border: "1px solid rgba(245,183,0,0.2)" }}
              >
                <Hash className="w-5 h-5" style={{ color: "#F5B700" }} />
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                    Registration ID
                  </p>
                  <p className="font-bold text-lg font-playfair" style={{ color: "#0A1F44" }}>
                    {registrationId}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <CalendarDays className="w-4 h-4 flex-shrink-0" style={{ color: "#0A1F44" }} />
                  <span>
                    <strong>Test Date:</strong> 3rd May 2026 — See you there!
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "#0A1F44" }} />
                  <span>
                    Details will be sent to <strong>{email}</strong>
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 text-center mb-5">
                Keep your Registration ID safe. You will need it on the day of the test.
              </p>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-2xl font-bold text-base transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)",
                  color: "#ffffff",
                }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

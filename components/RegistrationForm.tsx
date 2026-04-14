"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import SuccessModal from "./SuccessModal";

const schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  dob: z.string().min(1, "Date of birth is required"),
  currentClass: z.string().min(1, "Please select your current class"),
  schoolName: z.string().min(2, "School name is required"),
  city: z.string().min(2, "City is required"),
  courseInterested: z.string().min(1, "Please select a course"),
  parentName: z.string().min(2, "Parent's name is required"),
  parentPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"),
  heardAbout: z.string().optional(),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white";

const labelClass = "block text-sm font-semibold mb-1.5 text-navy-800";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1 text-xs text-red-500 font-medium"
    >
      {message}
    </motion.p>
  );
}

export default function RegistrationForm() {
  const [success, setSuccess] = useState(false);
  const [regId, setRegId] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const email = watch("email") || "";
  const name = watch("fullName") || "";

  async function onSubmit(data: FormData) {
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setRegId(json.registrationId);
        setSuccess(true);
      }
    } catch {
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass} style={{ color: "#0A1F44" }}>
              Full Name <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <input
              {...register("fullName")}
              placeholder="Arjun Sharma"
              className={inputClass}
              style={{ borderColor: errors.fullName ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
            />
            <FieldError message={errors.fullName?.message} />
          </div>
          <div>
            <label className={labelClass} style={{ color: "#0A1F44" }}>
              Email Address <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="arjun@email.com"
              className={inputClass}
              style={{ borderColor: errors.email ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
            />
            <FieldError message={errors.email?.message} />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass} style={{ color: "#0A1F44" }}>
              Phone Number <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <input
              {...register("phone")}
              type="tel"
              placeholder="9999999999"
              maxLength={10}
              className={inputClass}
              style={{ borderColor: errors.phone ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
            />
            <FieldError message={errors.phone?.message} />
          </div>
          <div>
            <label className={labelClass} style={{ color: "#0A1F44" }}>
              Date of Birth <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <input
              {...register("dob")}
              type="date"
              className={inputClass}
              style={{ borderColor: errors.dob ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
            />
            <FieldError message={errors.dob?.message} />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass} style={{ color: "#0A1F44" }}>
              Current Class <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <select
              {...register("currentClass")}
              className={inputClass}
              style={{ borderColor: errors.currentClass ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
            >
              <option value="">Select Class</option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
              <option value="11">Class 11</option>
              <option value="12">Class 12</option>
              <option value="dropper">Dropper</option>
            </select>
            <FieldError message={errors.currentClass?.message} />
          </div>
          <div>
            <label className={labelClass} style={{ color: "#0A1F44" }}>
              Course Interested In <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <select
              {...register("courseInterested")}
              className={inputClass}
              style={{ borderColor: errors.courseInterested ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
            >
              <option value="">Select Course</option>
              <option value="iit-jee">IIT-JEE</option>
              <option value="neet">NEET</option>
              <option value="cuet">CUET</option>
              <option value="foundation">Foundation 9–10</option>
            </select>
            <FieldError message={errors.courseInterested?.message} />
          </div>
        </div>

        {/* Row 4 */}
        <div>
          <label className={labelClass} style={{ color: "#0A1F44" }}>
            School Name <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <input
            {...register("schoolName")}
            placeholder="Delhi Public School"
            className={inputClass}
            style={{ borderColor: errors.schoolName ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
          />
          <FieldError message={errors.schoolName?.message} />
        </div>

        {/* Row 5 */}
        <div>
          <label className={labelClass} style={{ color: "#0A1F44" }}>
            City <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <input
            {...register("city")}
            placeholder="New Delhi"
            className={inputClass}
            style={{ borderColor: errors.city ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
          />
          <FieldError message={errors.city?.message} />
        </div>

        {/* Row 6 — Parent details */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "rgba(10,31,68,0.03)", border: "1px solid rgba(10,31,68,0.08)" }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#0A1F44" }}>
            Parent / Guardian Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass} style={{ color: "#0A1F44" }}>
                Parent&apos;s Name <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                {...register("parentName")}
                placeholder="Rajesh Sharma"
                className={inputClass}
                style={{ borderColor: errors.parentName ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
              />
              <FieldError message={errors.parentName?.message} />
            </div>
            <div>
              <label className={labelClass} style={{ color: "#0A1F44" }}>
                Parent&apos;s Phone <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                {...register("parentPhone")}
                type="tel"
                placeholder="9888888888"
                maxLength={10}
                className={inputClass}
                style={{ borderColor: errors.parentPhone ? "#ef4444" : "#e2e8f0", color: "#0A1F44" }}
              />
              <FieldError message={errors.parentPhone?.message} />
            </div>
          </div>
        </div>

        {/* Heard about */}
        <div>
          <label className={labelClass} style={{ color: "#0A1F44" }}>
            How did you hear about us?{" "}
            <span className="font-normal text-gray-400">(Optional)</span>
          </label>
          <select
            {...register("heardAbout")}
            className={inputClass}
            style={{ borderColor: "#e2e8f0", color: "#0A1F44" }}
          >
            <option value="">Select an option</option>
            <option value="social-media">Social Media</option>
            <option value="friend">Friend / Family</option>
            <option value="school">School / Teacher</option>
            <option value="newspaper">Newspaper / Pamphlet</option>
            <option value="online-search">Online Search</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3">
          <input
            {...register("terms")}
            type="checkbox"
            id="terms"
            className="mt-0.5 w-5 h-5 rounded cursor-pointer accent-navy-800"
          />
          <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer leading-relaxed">
            I agree to the{" "}
            <a href="#" className="underline font-medium" style={{ color: "#0A1F44" }}>
              terms and conditions
            </a>{" "}
            and consent to being contacted by Achievers Institute.{" "}
            <span style={{ color: "#ef4444" }}>*</span>
          </label>
        </div>
        {errors.terms && <FieldError message={errors.terms.message} />}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #0A1F44 0%, #1A4070 100%)",
            color: "#ffffff",
          }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Registration"
          )}
        </button>

        <p className="text-center text-xs text-gray-400">
          Your information is safe with us. No spam, ever.
        </p>
      </form>

      <SuccessModal
        open={success}
        onClose={() => setSuccess(false)}
        registrationId={regId}
        name={name}
        email={email}
      />
    </>
  );
}

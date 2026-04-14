import type { Metadata } from "next";
import RegisterClient from "./RegisterClient";

export const metadata: Metadata = {
  title: "Register for Scholarship Test",
  description:
    "Register for the Achievers Scholarship & Entrance Test on 3rd May 2026. Free registration — scholarships up to 100% available.",
};

export default function RegisterPage() {
  return <RegisterClient />;
}

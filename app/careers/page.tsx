import type { Metadata } from "next";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the Achievers mission. Open positions for Physics, Chemistry, Biology faculty and more.",
};

export default function CareersPage() {
  return <CareersClient />;
}

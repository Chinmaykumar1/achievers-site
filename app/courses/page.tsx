import type { Metadata } from "next";
import CoursesPageClient from "./CoursesPageClient";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore Achievers Institute's flagship courses: IIT-JEE, NEET, CUET, and Foundation 9–12. Super 30 batches with personalised attention.",
};

export default function CoursesPage() {
  return <CoursesPageClient />;
}

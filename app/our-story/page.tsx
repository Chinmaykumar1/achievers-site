import type { Metadata } from "next";
import OurStoryClient from "./OurStoryClient";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The founding story of Achievers — how an IIT engineer and an Army officer came together to build an elite coaching institute.",
};

export default function OurStoryPage() {
  return <OurStoryClient />;
}

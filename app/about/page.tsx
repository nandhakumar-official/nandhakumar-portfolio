import type { Metadata } from "next";
import AboutDetailPage from "@/components/portfolio/AboutDetailPage";

export const metadata: Metadata = {
  title: "About — Nandhakumar Chinnasami",
  description:
    "Full background of Nandhakumar Chinnasami: work experience at Siddha AI, full-stack internship at SAN Technovation, B.E. CSE education, and languages.",
};

export default function AboutRoutePage() {
  return <AboutDetailPage />;
}

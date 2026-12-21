import type { Metadata } from "next";
import HomePage from "@/drafts/v7/dream/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Growing Dreams Association" },
  description:
    "A non-profit association running theatre and music education, performances and community programmes.",
};

export default function DreamHomeEnPage() {
  return <HomePage locale="en" />;
}

import type { Metadata } from "next";
import BusinessDetailPage from "@/drafts/v7/components/BusinessDetailPage";

export const metadata: Metadata = {
  title: "Mireyun International Patent & Law Firm — Mireyun Group",
  description: "Prior art search, filing and drafting, grade-based patent portfolio management, examination trends, and dedicated service for universities.",
};

export default function V7IpEnPage() {
  return <BusinessDetailPage slug="ip" locale="en" />;
}

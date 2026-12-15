import type { Metadata } from "next";
import HomePage from "@/drafts/v7/ip/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Mireyun International Patent & Law Firm" },
  description: "Patent filings designed for licensing and commercialization — prior art search, drafting, prosecution and portfolio management.",
};

export default function IpHomeEnPage() {
  return <HomePage locale="en" />;
}

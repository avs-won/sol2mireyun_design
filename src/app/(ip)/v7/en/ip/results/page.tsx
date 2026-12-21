import type { Metadata } from "next";
import ResultsPage from "@/drafts/v7/ip/pages/ResultsPage";

export const metadata: Metadata = {
  title: { absolute: "Track record | Mireyun Patent & Law" },
  description: "IP consulting, technology design and patent map projects.",
};

export default function IpResultsEnPage() {
  return <ResultsPage locale="en" />;
}

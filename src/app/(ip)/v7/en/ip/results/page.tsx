import type { Metadata } from "next";
import ResultsPage from "@/drafts/v7/ip/pages/ResultsPage";

export const metadata: Metadata = {
  title: { absolute: "Track Record | Mireyun Patent & Law" },
  description: "IP consulting, tech design and patent map projects by category and field.",
};

export default function IpResultsEnPage() {
  return <ResultsPage locale="en" />;
}

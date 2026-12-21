import type { Metadata } from "next";
import ResultsPage from "@/drafts/v7/biz/pages/ResultsPage";

export const metadata: Metadata = {
  title: { absolute: "Track record | SOL2 MIREYUN" },
  description: "IP consulting, commercialization and patent research projects.",
};

export default function BizResultsEnPage() {
  return <ResultsPage locale="en" />;
}

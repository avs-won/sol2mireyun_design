import type { Metadata } from "next";
import TechnologyPage from "@/drafts/v7/biz/pages/TechnologyPage";

export const metadata: Metadata = {
  title: { absolute: "Technology transfer | SOL2 MIREYUN" },
  description: "Brokerage, technology marketing, technology briefs, commercialization strategy and university programs.",
};

export default function BizTechnologyEnPage() {
  return <TechnologyPage locale="en" />;
}

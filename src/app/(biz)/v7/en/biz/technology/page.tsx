import type { Metadata } from "next";
import TechnologyPage from "@/drafts/v7/biz/pages/TechnologyPage";

export const metadata: Metadata = {
  title: { absolute: "Commercialization | SOL2 MIREYUN" },
  description: "Finding buyers, technology briefs, routes to market and university programs.",
};

export default function BizTechnologyEnPage() {
  return <TechnologyPage locale="en" />;
}

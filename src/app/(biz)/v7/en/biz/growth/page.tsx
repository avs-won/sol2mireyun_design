import type { Metadata } from "next";
import GrowthPage from "@/drafts/v7/biz/pages/GrowthPage";

export const metadata: Metadata = {
  title: { absolute: "Corporate growth | SOL2 MIREYUN" },
  description: "Certifications, R&D units, research institute companies and tax relief.",
};

export default function BizGrowthEnPage() {
  return <GrowthPage locale="en" />;
}

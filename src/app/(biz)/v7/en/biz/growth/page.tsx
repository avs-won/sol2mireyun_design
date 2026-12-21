import type { Metadata } from "next";
import GrowthPage from "@/drafts/v7/biz/pages/GrowthPage";

export const metadata: Metadata = {
  title: { absolute: "Certification & R&D centers | SOL2 MIREYUN" },
  description: "Venture, Inno-Biz and Main-Biz certification, corporate R&D centers and research spin-offs.",
};

export default function BizGrowthEnPage() {
  return <GrowthPage locale="en" />;
}

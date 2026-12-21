import type { Metadata } from "next";
import HomePage from "@/drafts/v7/biz/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "SOL2 MIREYUN Co., Ltd. | IP finance, commercialization and growth" },
  description: "Technology into value, value into growth. IP finance, technology commercialization and corporate growth.",
};

export default function BizHomeEnPage() {
  return <HomePage locale="en" />;
}

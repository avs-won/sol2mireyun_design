import type { Metadata } from "next";
import HomePage from "@/drafts/v7/biz/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "SOL2 MIREYUN Co., Ltd. | IP finance, technology transfer, certification" },
  description: "A commercialization consultancy for funding, technology transfer and certification.",
};

export default function BizHomeEnPage() {
  return <HomePage locale="en" />;
}

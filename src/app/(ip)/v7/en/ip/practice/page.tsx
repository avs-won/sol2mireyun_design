import type { Metadata } from "next";
import PracticePage from "@/drafts/v7/ip/pages/PracticePage";

export const metadata: Metadata = {
  title: { absolute: "Practice areas | Mireyun Patent & Law" },
  description: "Patents, trademarks and designs, international filing, trials and disputes, prior art and portfolio management.",
};

export default function IpPracticeEnPage() {
  return <PracticePage locale="en" />;
}

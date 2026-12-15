import type { Metadata } from "next";
import PracticePage from "@/drafts/v7/ip/pages/PracticePage";

export const metadata: Metadata = {
  title: { absolute: "Practice | Mireyun Patent & Law" },
  description: "Prior art and patent maps, filing and drafting, portfolio grades, prosecution and disputes, universities.",
};

export default function IpPracticeEnPage() {
  return <PracticePage locale="en" />;
}

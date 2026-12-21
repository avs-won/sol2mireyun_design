import type { Metadata } from "next";
import HomePage from "@/drafts/v7/ip/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Mireyun International Patent & Law Firm" },
  description: "Patent, trademark and design filing, prosecution, trials and prior art search.",
};

export default function IpHomeEnPage() {
  return <HomePage locale="en" />;
}

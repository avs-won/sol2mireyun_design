import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/ip/pages/AboutPage";

export const metadata: Metadata = {
  title: { absolute: "About | Mireyun Patent & Law" },
  description: "Overview, managing attorney, team, designations and location.",
};

export default function IpAboutEnPage() {
  return <AboutPage locale="en" />;
}

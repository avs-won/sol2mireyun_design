import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/biz/pages/AboutPage";

export const metadata: Metadata = {
  title: { absolute: "Company | SOL2 MIREYUN" },
  description: "CEO message, company overview, affiliates, partners and location.",
};

export default function BizAboutEnPage() {
  return <AboutPage locale="en" />;
}

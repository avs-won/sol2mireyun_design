import type { Metadata } from "next";
import BusinessPortalStub from "@/drafts/v6/components/BusinessPortalStub";

export const metadata: Metadata = {
  title: "Mireyun International Patent & Law Firm — Brand Portal",
  description: "Dedicated brand site portal for Mireyun International Patent & Law Firm.",
};

export default function V6IpEnPage() {
  return <BusinessPortalStub slug="ip" locale="en" />;
}

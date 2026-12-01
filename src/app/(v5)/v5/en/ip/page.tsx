import type { Metadata } from "next";
import AffiliatePage from "@/drafts/v5/components/AffiliatePage";

export const metadata: Metadata = {
  title: "Mireyun International Patent & Law Firm — SOL2 MIREYUN GROUP",
};

export default function V5IpEnPage() {
  return <AffiliatePage slug="ip" locale="en" />;
}

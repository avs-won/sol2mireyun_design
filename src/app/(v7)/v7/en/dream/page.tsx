import type { Metadata } from "next";
import BusinessPortalStub from "@/drafts/v7/components/BusinessPortalStub";

export const metadata: Metadata = {
  title: "Growing Dreams Association — Brand Portal",
  description: "Dedicated brand site portal for Growing Dreams Association.",
};

export default function V7DreamEnPage() {
  return <BusinessPortalStub slug="dream" locale="en" />;
}

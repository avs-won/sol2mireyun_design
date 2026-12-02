import type { Metadata } from "next";
import BusinessPortalStub from "@/drafts/v6/components/BusinessPortalStub";

export const metadata: Metadata = {
  title: "Growing Dreams Association — Brand Portal",
  description: "Dedicated brand site portal for Growing Dreams Association.",
};

export default function V6DreamEnPage() {
  return <BusinessPortalStub slug="dream" locale="en" />;
}

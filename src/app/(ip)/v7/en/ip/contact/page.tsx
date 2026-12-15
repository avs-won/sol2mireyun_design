import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/ip/pages/ContactPage";

export const metadata: Metadata = {
  title: { absolute: "Consultation | Mireyun Patent & Law" },
  description: "Patentability check and consultation request.",
};

export default function IpContactEnPage() {
  return <ContactPage locale="en" />;
}

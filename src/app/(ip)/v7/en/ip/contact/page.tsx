import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/ip/pages/ContactPage";

export const metadata: Metadata = {
  title: { absolute: "Contact | Mireyun Patent & Law" },
  description: "Contact form, process, FAQ and patentability check.",
};

export default function IpContactEnPage() {
  return <ContactPage locale="en" />;
}

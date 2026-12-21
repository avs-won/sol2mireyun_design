import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/biz/pages/ContactPage";

export const metadata: Metadata = {
  title: { absolute: "Check & contact | SOL2 MIREYUN" },
  description: "A six-question company check and consultation request.",
};

export default function BizContactEnPage() {
  return <ContactPage locale="en" />;
}

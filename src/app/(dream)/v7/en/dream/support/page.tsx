import type { Metadata } from "next";
import SupportPage from "@/drafts/v7/dream/pages/SupportPage";

export const metadata: Metadata = {
  title: { absolute: "Get involved | Growing Dreams Association" },
  description: "Donations, programme participation, partnerships and annual donation reports.",
};

export default function DreamSupportEnPage() {
  return <SupportPage locale="en" />;
}

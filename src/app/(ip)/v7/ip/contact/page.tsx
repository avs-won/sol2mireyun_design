import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/ip/pages/ContactPage";

export const metadata: Metadata = {
  title: "특허 상담",
  description: "특허 사전진단과 상담 신청",
};

export default function IpContactKoPage() {
  return <ContactPage locale="ko" />;
}

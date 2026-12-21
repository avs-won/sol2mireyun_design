import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/ip/pages/ContactPage";

export const metadata: Metadata = {
  title: "상담 안내",
  description: "온라인 상담 신청, 상담 절차, 자주 묻는 질문, 특허 사전진단",
};

export default function IpContactKoPage() {
  return <ContactPage locale="ko" />;
}
